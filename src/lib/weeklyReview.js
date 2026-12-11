import { addDays, addWeeks, weekStartOf } from '../engine/capacity.js';

/**
 * Weekly review: the plan for a week is frozen when it is made, then compared
 * with what the factory actually produced that week. Re-planning later never
 * changes a frozen week, so each week is judged on what the planner said at
 * the time.
 */

export const REVIEW_KEY = 'pps_review_weeks';
export const ACTUALS_KEY = 'pps_actual_output';
export const REVIEW_REASONS_KEY = 'pps_review_reasons';

/** The planned production and changeovers of one week, small enough to keep for months. */
export function freezeWeek(plan, weekStart, orders = [], sheetName = '') {
  const end = addDays(weekStart, 6);
  const inWeek = plan.slots.filter((s) => s.date >= weekStart && s.date <= end);
  if (!inWeek.some((s) => s.type === 'production')) return null;
  const production = {};
  for (const s of inWeek) {
    if (s.type !== 'production') continue;
    const k = `${s.date}|${s.machine_id}|${s.sap_code}`;
    production[k] = (production[k] || 0) + s.bags;
  }
  const changeovers = {};
  for (const s of inWeek) {
    if (s.type !== 'changeover' || s.changeover_start === false) continue;
    const k = `${s.date}|${s.machine_id}`;
    changeovers[k] = (changeovers[k] || 0) + 1;
  }
  const planned = new Set(Object.keys(production).map((k) => k.split('|')[2]));
  return {
    weekStart, frozenAt: new Date().toISOString(), planCreatedAt: plan.generatedAt || null, sheetName,
    production, changeovers,
    orders: orders.filter((o) => planned.has(String(o.sap_code))).map((o) => ({
      sap_code: String(o.sap_code), description: o.description, priority: o.priority,
      cover_weeks: o.cover_weeks, stock_cartons: o.stock_cartons, open_orders_cartons: o.open_orders_cartons,
    })),
  };
}

/**
 * Called whenever a plan is saved. A week's plan is the last one made before
 * the week starts, or the first one made during it: weeks that have not
 * started are refreshed, the current week is frozen once and then left alone.
 */
export function autoFreeze(frozen, plan, orders, sheetName, today = weekStartOf()) {
  if (!plan?.slots?.length) return frozen;
  const next = { ...frozen };
  let changed = false;
  for (const week of [today, addWeeks(today, 1)]) {
    if (week === today && next[week]) continue;
    const f = freezeWeek(plan, week, orders, sheetName);
    if (f) { next[week] = { ...f, auto: true }; changed = true; }
  }
  return changed ? next : frozen;
}

const split = (k) => { const [date, machine, sap] = k.split('|'); return { date, machine, sap }; };

/**
 * Plan versus actual for one frozen week. Only days with actual figures are
 * compared, so a week that is still running is judged on the days so far.
 */
export function reviewWeek(frozen, actuals, liveOrders = []) {
  const end = addDays(frozen.weekStart, 6);
  const lastActual = actuals?.lastDate || null;
  const upTo = lastActual && lastActual < end ? lastActual : end;
  const counted = (d) => d >= frozen.weekStart && d <= upTo;

  const bySap = {};
  const byMachine = {};
  const row = (sap) => (bySap[sap] ||= { sap, planned: 0, actual: 0, plannedOn: new Set(), madeOn: new Set() });
  const mrow = (m) => (byMachine[m] ||= { machine: m, planned: 0, actual: 0, plannedSaps: new Set(), madeSaps: new Set(), days: {} });

  for (const [k, bags] of Object.entries(frozen.production)) {
    const { date, machine, sap } = split(k);
    if (!counted(date)) continue;
    const r = row(sap); r.planned += bags; r.plannedOn.add(machine);
    const m = mrow(machine); m.planned += bags; m.plannedSaps.add(sap);
  }
  for (const [k, bags] of Object.entries(actuals?.output || {})) {
    const { date, machine, sap } = split(k);
    if (!counted(date)) continue;
    const r = row(sap); r.actual += bags; r.madeOn.add(machine);
    const m = mrow(machine); m.actual += bags; m.madeSaps.add(sap);
    (m.days[date] ||= new Set()).add(sap);
  }

  // Product switches actually made: every new SAP code on a machine compared with the day before.
  for (const m of Object.values(byMachine)) {
    let prev = new Set();
    let switches = 0;
    for (const date of Object.keys(m.days).sort()) {
      const today = m.days[date];
      switches += [...today].filter((s) => !prev.has(s)).length;
      prev = today;
    }
    const firstDay = Object.keys(m.days).sort()[0];
    m.actualSwitches = Math.max(0, switches - (firstDay ? 1 : 0));
  }
  for (const [k, n] of Object.entries(frozen.changeovers || {})) {
    const [date, machine] = k.split('|');
    if (counted(date)) mrow(machine).plannedChangeovers = (byMachine[machine].plannedChangeovers || 0) + n;
  }
  for (const m of Object.values(byMachine)) { m.plannedChangeovers ||= 0; m.actualSwitches ||= 0; }

  const live = new Map(liveOrders.map((o) => [String(o.sap_code), o]));
  const atPlan = new Map((frozen.orders || []).map((o) => [o.sap_code, o]));
  const rows = Object.values(bySap).map((r) => {
    const pct = r.planned ? r.actual / r.planned : null;
    const otherMachine = r.actual > 0 && r.planned > 0 && [...r.madeOn].some((m) => !r.plannedOn.has(m));
    const status = !r.planned ? 'unplanned'
      : r.actual === 0 ? 'not_made'
      : pct < 0.9 ? 'short'
      : pct > 1.1 ? 'over'
      : 'as_planned';
    const o = live.get(r.sap);
    const hasStock = o?.physical_stock_cartons != null;
    const shortNow = hasStock && ((o.cover_weeks ?? 99) < 1 || (o.open_orders_cartons || 0) > o.physical_stock_cartons);
    return {
      ...r, plannedOn: [...r.plannedOn].sort(), madeOn: [...r.madeOn].sort(), pct, status, otherMachine,
      description: o?.description || atPlan.get(r.sap)?.description || '',
      priorityAtPlan: atPlan.get(r.sap)?.priority ?? null,
      coverNow: hasStock ? o.cover_weeks ?? null : null, shortNow: !!shortNow,
    };
  });
  const order = { not_made: 0, short: 1, unplanned: 2, over: 3, as_planned: 4 };
  rows.sort((a, b) => order[a.status] - order[b.status] || (b.planned + b.actual) - (a.planned + a.actual));

  const planned = rows.reduce((t, r) => t + r.planned, 0);
  const actual = rows.reduce((t, r) => t + r.actual, 0);
  const achieved = rows.reduce((t, r) => t + Math.min(r.planned, r.actual), 0);
  const plannedLines = rows.filter((r) => r.planned > 0);
  const machines = Object.values(byMachine).map((m) => ({
    ...m, plannedSaps: [...m.plannedSaps], madeSaps: [...m.madeSaps], days: undefined,
  })).sort((a, b) => a.machine.localeCompare(b.machine, undefined, { numeric: true }));

  return {
    weekStart: frozen.weekStart, end, upTo, partial: upTo < end, noActuals: !lastActual || lastActual < frozen.weekStart,
    planned, actual, achieved,
    adherence: planned ? achieved / planned : null,
    linesPlanned: plannedLines.length,
    linesAsPlanned: plannedLines.filter((r) => r.status === 'as_planned' || r.status === 'over').length,
    linesUnplanned: rows.filter((r) => r.status === 'unplanned').length,
    plannedChangeovers: machines.reduce((t, m) => t + m.plannedChangeovers, 0),
    actualSwitches: machines.reduce((t, m) => t + m.actualSwitches, 0),
    shortNow: rows.filter((r) => r.shortNow).length,
    rows, machines,
  };
}

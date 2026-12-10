import {
  bagsPerShift, shiftHours, shiftsPerWeek, weekSlots, weekStartOf, addWeeks, addDays, DAY_NAMES,
} from './capacity.js';
import { changeoverFor } from './changeover.js';
import { prioritySignature } from '../lib/priority.js';
import { runOrderSignature } from '../lib/runOrder.js';
import { isDown, downtimeSignature, downtimeLabel, downtimeText, holidayDowntime } from './downtime.js';

/**
 * Fingerprint of everything the plan was built from that the planner can
 * change in the app: priorities, machine lists per SAP code, shift patterns
 * and the weekly run order. When it moves, the plan on screen is out of date.
 */
export function planSignature(orders = [], machines = [], runOrder = null, downtime = []) {
  const compat = [...orders]
    .sort((a, b) => String(a.sap_code).localeCompare(String(b.sap_code)))
    .map((o) => `${o.sap_code}:${(o.compatible_machines || []).join('+')}:${o.primary_machine || ''}:${o.net_bags_required}`)
    .join(';');
  const shifts = machines
    .map((m) => `${m.id}:${m.status}:${m.shifts_mon_thu}/${m.shifts_fri}/${m.shifts_sat ?? 0}/${m.shifts_sun ?? 0}`)
    .join(';');
  let h = 2166136261;
  for (const c of `${prioritySignature(orders)}|${compat}|${shifts}|${runOrderSignature(runOrder)}|${downtimeSignature(downtime)}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h >>> 0).toString(36);
}

/**
 * SKUs that are contractually tied to one machine. Carrefour France always
 * runs on MC-1. If demand exceeds what MC-1 can make, the excess spills onto
 * the SKU's other compatible machines and the plan reports it, rather than
 * silently dropping the bags.
 */
export const PINNED_MACHINES = { 35627: 'MC-1' };

/** Changeover time in shifts on this machine, from the job changing matrix. */
const changeoverShifts = (machine, prev, next) => changeoverFor(prev, next).hours / shiftHours(machine);

/** How much later a job may finish on its first-choice machine before it moves to a freer one. */
const PREFERRED_HEAD_START_WEEKS = 1;

const MAX_HORIZON_WEEKS = 52;

/* ------------------------------------------------------------------ */
/* ranking                                                             */
/* ------------------------------------------------------------------ */

/**
 * Priority number first (1 beats 5). Within a priority, whichever SKU has the
 * fewest weeks of cover goes first — so an urgent-but-well-stocked line does
 * not jump ahead of one that is about to run dry. Biggest job breaks ties.
 */
export function rankOrders(orders) {
  return [...orders].sort((a, b) =>
    (a.priority - b.priority) ||
    (a.cover_weeks - b.cover_weeks) ||
    (b.net_bags_required - a.net_bags_required) ||
    a.sap_code.localeCompare(b.sap_code));
}

/**
 * Machines this order can run on.
 *
 * `compatible_machines` from the SKU master is authoritative — it was built
 * from what the factory actually runs. Print-colour and handle-type mismatches
 * are reported by validateOrders() as data warnings rather than used to filter
 * here, because silently removing a machine makes an order vanish from the plan
 * with no explanation. Nothing should disappear without saying so.
 */
export function eligibleMachines(order, machines) {
  const active = machines.filter((m) => m.status === 'active');
  const compatible = active.filter((m) => (order.compatible_machines || []).includes(m.id));
  if (!compatible.length) return [];

  const pinned = PINNED_MACHINES[order.sap_code];
  if (pinned) {
    const pin = active.find((m) => m.id === pinned);
    if (pin) return [pin, ...compatible.filter((m) => m.id !== pinned)];
  }
  if (order.primary_machine_only && order.primary_machine) {
    const only = compatible.filter((m) => m.id === order.primary_machine);
    if (only.length) return only;
  }
  if (order.primary_machine) {
    const primary = compatible.find((m) => m.id === order.primary_machine);
    if (primary) return [primary, ...compatible.filter((m) => m.id !== order.primary_machine)];
  }
  return compatible;
}

/**
 * Spec conflicts worth showing the planner before the meeting.
 * These do not block scheduling — they flag master data that needs a look.
 */
export function validateOrders(orders, machines) {
  const byId = new Map(machines.map((m) => [m.id, m]));
  const warnings = [];

  for (const order of orders) {
    if (order.net_bags_required <= 0) continue;

    const listed = (order.compatible_machines || []).map((id) => byId.get(id)).filter(Boolean);
    if (!listed.length) {
      warnings.push({ sap_code: order.sap_code, severity: 'error',
        message: `${order.sap_code} has no machines listed in the SKU master, so it cannot be planned.` });
      continue;
    }
    const best = Math.max(...listed.map((m) => m.max_print_colors ?? 1));
    if ((order.print_colors ?? 1) > best) {
      warnings.push({ sap_code: order.sap_code, severity: 'warning',
        message: `${order.sap_code} is specified as ${order.print_colors}-colour but the best listed machine (${listed.find((m) => (m.max_print_colors ?? 1) === best).id}) prints ${best}. Scheduled anyway — confirm the print spec.` });
    }
    if (order.handle_type && listed.every((m) => m.handle_type && m.handle_type !== order.handle_type)) {
      warnings.push({ sap_code: order.sap_code, severity: 'warning',
        message: `${order.sap_code} is a ${order.handle_type} product but its listed machines are ${[...new Set(listed.map((m) => m.handle_type))].join('/')}. Scheduled anyway — confirm the machine list.` });
    }
    if (order.assumed_from) {
      warnings.push({ sap_code: order.sap_code, severity: 'warning',
        message: `${order.sap_code} (${order.description}) is new to the master. Its machines (${listed.map((m) => m.id).join(', ')}) were copied from ${order.assumed_from} — confirm with Habeeb, or change them on the Orders tab.` });
    }
  }
  return warnings;
}

/* ------------------------------------------------------------------ */
/* allocation                                                          */
/* ------------------------------------------------------------------ */

/**
 * Share the order book across machines for a given horizon.
 * Returns null if it does not all fit, so the caller can widen the horizon.
 */
function allocate(ranked, machines, horizonWeeks, queued = {}, capacityOf = null) {
  const perShift = {}, capShifts = {}, usedShifts = {}, blocks = {};
  const rateOf = (m, order) => bagsPerShift(m, order.sap_code);
  for (const m of machines) {
    perShift[m.id] = bagsPerShift(m);
    capShifts[m.id] = capacityOf ? capacityOf(m, horizonWeeks) : shiftsPerWeek(m) * horizonWeeks;
    usedShifts[m.id] = 0;
    blocks[m.id] = [];
    for (const q of queued[m.id] || []) {
      const last = blocks[m.id][blocks[m.id].length - 1];
      const changeover = last ? changeoverShifts(m, last.order, q.order) : 0;
      usedShifts[m.id] += q.bags / rateOf(m, q.order) + changeover;
      blocks[m.id].push({ ...q, queued: true });
    }
  }

  const overflow = [];
  const unplaced = [];

  for (const order of ranked) {
    let remaining = order.net_bags_required;
    if (remaining <= 0) continue;

    const eligible = eligibleMachines(order, machines);
    if (!eligible.length) { unplaced.push({ order, bags: remaining, reason: 'no compatible machine' }); continue; }

    const preferred = eligible[0].id;
    const pinned = !!PINNED_MACHINES[order.sap_code] || !!order.primary_machine_only;
    const tried = new Set();

    while (remaining > 0) {
      // Each piece of work goes to the machine that would finish it soonest.
      // The first-choice machine gets a head start, so work only moves when
      // another machine is clearly freer. Pinned work fills its machine first.
      let best = null;
      for (const machine of eligible) {
        if (tried.has(machine.id)) continue;
        const rate = rateOf(machine, order);
        if (!rate) continue;
        const last = blocks[machine.id][blocks[machine.id].length - 1];
        const changeover = last ? changeoverShifts(machine, last.order, order) : 0;
        const freeShifts = capShifts[machine.id] - usedShifts[machine.id] - changeover;
        if (freeShifts <= 0.01) continue;
        const take = Math.min(remaining, Math.floor(freeShifts * rate));
        if (take <= 0) continue;
        const perWeek = capShifts[machine.id] / horizonWeeks || 1;
        const finish = (usedShifts[machine.id] + changeover + take / rate) / perWeek
          - (machine.id === preferred ? PREFERRED_HEAD_START_WEEKS : 0);
        const score = pinned && machine.id === preferred ? -Infinity : finish;
        if (!best || score < best.score) best = { machine, rate, changeover, take, score };
      }
      if (!best) break;

      const { machine, rate, changeover, take } = best;
      tried.add(machine.id);
      usedShifts[machine.id] += take / rate + changeover;
      blocks[machine.id].push({ order, bags: take });
      remaining -= take;

      if (machine.id !== preferred && PINNED_MACHINES[order.sap_code]) {
        overflow.push({ sap_code: order.sap_code, description: order.description,
          pinned_to: preferred, spilled_to: machine.id, bags: take });
      }
    }
    if (remaining > 0) unplaced.push({ order, bags: remaining, reason: 'capacity' });
  }
  return { blocks, unplaced, overflow, usedShifts, capShifts };
}

/* ------------------------------------------------------------------ */
/* sequencing                                                          */
/* ------------------------------------------------------------------ */

/**
 * Order a machine's work. Jobs from the weekly run order go first, exactly as
 * listed; more of the last listed product follows it so it carries straight on.
 * The rest is ordered to keep changeovers cheap: roll width first (a size
 * change is the longest, 8 hours), then bag width, gusset and cutting length,
 * so most changes in a row are short reprints; then print colours; then urgency.
 */
function sequence(blocks, runningSap = null) {
  const fixed = blocks.filter((b) => b.queued);
  const last = fixed[fixed.length - 1]?.order.sap_code ?? runningSap;
  const rest = blocks.filter((b) => !b.queued).sort((a, b) =>
    ((b.order.sap_code === last) - (a.order.sap_code === last)) ||
    ((a.order.roll_width_mm ?? 0) - (b.order.roll_width_mm ?? 0)) ||
    ((a.order.bag_width_cm ?? 0) - (b.order.bag_width_cm ?? 0)) ||
    ((a.order.bag_gusset_cm ?? 0) - (b.order.bag_gusset_cm ?? 0)) ||
    ((a.order.cutting_length_cm ?? 0) - (b.order.cutting_length_cm ?? 0)) ||
    ((a.order.print_colors ?? 1) - (b.order.print_colors ?? 1)) ||
    (a.order.priority - b.order.priority) ||
    (a.order.cover_weeks - b.order.cover_weeks));
  return [...fixed, ...rest];
}

/* ------------------------------------------------------------------ */
/* weekly run order                                                    */
/* ------------------------------------------------------------------ */

/**
 * Turn the weekly run order into fixed work at the front of each machine.
 * A job with cartons takes exactly that many. A job without ("keep running")
 * takes what is left of that SAP code's forecast, shared by speed between
 * every machine that lists it. Demand the run order does not use goes back
 * into the normal ranking. Jobs that are not on the forecast sheet are sized
 * from the product master and still planned, because the meeting asked for them.
 */
function resolveRunOrder(runOrder, planable, active, skus) {
  const queued = {};
  const warnings = [];
  const extra = new Map();
  const remaining = new Map(planable.map((o) => [o.sap_code, o.net_bags_required]));
  const lists = runOrder?.machines || {};
  const warn = (sap, message) => warnings.push({ severity: 'warning', sap_code: sap, message });

  const byId = new Map(active.map((m) => [m.id, m]));
  const orderBy = new Map(planable.map((o) => [String(o.sap_code), o]));
  const skuBy = new Map(skus.map((s) => [String(s.sap_code), s]));
  const entries = [];

  for (const [machineId, list] of Object.entries(lists)) {
    if (!list?.length) continue;
    if (!byId.has(machineId)) {
      warn('', `${machineId} is not active, so the ${list.length} job${list.length > 1 ? 's' : ''} listed for it on the weekly priorities were not planned.`);
      continue;
    }
    queued[machineId] = [];
    for (const e of list) {
      const sap = String(e.sap_code);
      let order = orderBy.get(sap);
      if (!order) {
        if (!e.cartons) {
          warn(sap, `${sap} is on the ${machineId} run order with no quantity and is not on the forecast sheet, so there is nothing to size it from. Add cartons on the Weekly Priorities tab.`);
          continue;
        }
        const sku = skuBy.get(sap);
        if (!sku && !extra.has(sap)) warn(sap, `${sap} is on the run order but not in the product master. Planned at 250 bags per carton on ${machineId} — add it on the Machines tab.`);
        order = extra.get(sap) || {
          sap_code: sap, description: sku?.description || `SAP ${sap}`,
          bags_per_carton: sku?.bags_per_carton || 250, roll_width_mm: sku?.roll_width_mm,
          print_colors: sku?.print_colors, compatible_machines: sku?.compatible_machines || [],
          handle_type: sku?.handle_type, bag_width_cm: sku?.bag_width_cm, bag_gusset_cm: sku?.bag_gusset_cm,
          cutting_length_cm: sku?.cutting_length_cm,
          priority: 1, cover_weeks: 0, net_bags_required: 0, off_sheet: true,
        };
        extra.set(sap, order);
      }
      const listed = order.compatible_machines || [];
      if (listed.length && !listed.includes(machineId)) {
        warn(sap, `${sap} (${order.description}) is listed to run on ${machineId}, which is not one of its machines (${listed.join(', ')}). Planned there because the weekly priorities say so — check this is intended.`);
      }
      const entry = { machineId, order, bags: e.cartons ? e.cartons * (order.bags_per_carton || 250) : null };
      queued[machineId].push(entry);
      entries.push(entry);
    }
  }

  for (const en of entries) {
    if (en.bags == null) continue;
    if (en.order.off_sheet) en.order.net_bags_required += en.bags;
    else remaining.set(en.order.sap_code, Math.max(0, remaining.get(en.order.sap_code) - en.bags));
  }

  const open = new Map();
  for (const en of entries) if (en.bags == null) (open.get(en.order.sap_code) || open.set(en.order.sap_code, []).get(en.order.sap_code)).push(en);
  for (const [sap, list] of open) {
    const left = remaining.get(sap) || 0;
    const rates = list.map((en) => bagsPerShift(byId.get(en.machineId), sap));
    const total = rates.reduce((a, b) => a + b, 0) || 1;
    let given = 0;
    list.forEach((en, i) => {
      en.bags = i === list.length - 1 ? left - given : Math.round((left * rates[i]) / total);
      given += en.bags;
    });
    remaining.set(sap, 0);
    if (left <= 0) warn(sap, `${sap} is on the run order for ${list.map((en) => en.machineId).join(' and ')} with no quantity, but its forecast is already covered by stock or other listed runs, so nothing was planned for it there.`);
  }

  for (const id of Object.keys(queued)) {
    queued[id] = queued[id].filter((en) => en.bags > 0).map((en) => ({ order: en.order, bags: en.bags }));
  }
  return { queued, remaining, extraOrders: [...extra.values()], warnings };
}

/* ------------------------------------------------------------------ */
/* main entry                                                          */
/* ------------------------------------------------------------------ */

/**
 * Plan the whole order book.
 * Widens the horizon until every bag is placed (or 52 weeks is reached),
 * then lays each machine's sequence onto real day/shift slots.
 */
export function generatePlan(orders, machines, options = {}) {
  const startWeek = options.weekStart || weekStartOf(new Date());
  const planable = orders.filter((o) => o.net_bags_required > 0);
  const active = machines.filter((m) => m.status === 'active');

  const downtime = [...(options.downtime || []), ...holidayDowntime(machines)];
  const taken = options.taken || {};
  const signature = planSignature(orders, machines, options.runOrder, options.downtime || []);

  if (!active.length) throw new Error('No active machines — nothing can be scheduled.');

  // Shifts a machine cannot be given: downtime, and shifts already filled by
  // the part of an earlier plan that is being kept.
  const slotAt = (week, p) => {
    const weekStart = addWeeks(startWeek, week);
    return { week, weekStart, dayIndex: p.dayIndex, shift: p.shift, day: DAY_NAMES[p.dayIndex], date: addDays(weekStart, p.dayIndex) };
  };
  const nb = options.notBefore;
  const blocked = (m, s) => (nb && (s.date < nb.date || (s.date === nb.date && s.shift < nb.shift)))
    || !!taken[m.id]?.has(`${s.date}|${s.shift}`) || !!isDown(downtime, m.id, s.date, s.shift);
  const capacityOf = (m, weeks) => {
    const perWeek = weekSlots(m);
    let n = 0;
    for (let w = 0; w < weeks; w++) for (const p of perWeek) if (!blocked(m, slotAt(w, p))) n++;
    return n;
  };

  const { queued, remaining, extraOrders, warnings: runOrderWarnings } =
    resolveRunOrder(options.runOrder, planable, active, options.skus || []);
  const ranked = rankOrders(planable
    .map((o) => ({ ...o, net_bags_required: remaining.get(o.sap_code) ?? o.net_bags_required }))
    .filter((o) => o.net_bags_required > 0));
  const hasQueue = Object.values(queued).some((l) => l.length);

  if (!ranked.length && !hasQueue) {
    return { slots: [], weeks: 0, startWeek, metrics: emptyMetrics(), unplaced: [], overflow: [],
      orderStatus: [], inputSignature: signature, editCount: 0,
      dataWarnings: [{ severity: 'error', sap_code: '',
        message: 'Nothing was scheduled. Every line has 0 bags to make, so the grid is empty. Reload the sheet — demand has to be in Week 1–9, or in month columns such as October, November and December.' }] };
  }

  // Widen the horizon until the whole book fits.
  let horizon = Math.max(1, options.minWeeks || 9);
  let result = allocate(ranked, active, horizon, queued, capacityOf);
  while (result.unplaced.some((u) => u.reason === 'capacity') && horizon < MAX_HORIZON_WEEKS) {
    horizon += 2;
    result = allocate(ranked, active, horizon, queued, capacityOf);
  }

  // Lay the sequence onto slots.
  const productBy = new Map([...(options.skus || []), ...planable, ...extraOrders].map((p) => [String(p.sap_code), p]));
  const slots = [];
  const scheduledBags = {};
  let changeovers = 0, widthChanges = 0, colourChanges = 0;

  for (const machine of active) {
    const running = options.initialProducts?.[machine.id] || null;
    const seq = sequence(result.blocks[machine.id] || [], running?.sap_code);
    if (!seq.length) continue;

    const perWeek = weekSlots(machine);
    const hoursPer = shiftHours(machine);
    let cursor = 0;                        // running slot index across all weeks
    let previous = running ? (productBy.get(String(running.sap_code)) || running) : null;

    const nextSlot = () => {
      for (;;) {
        const week = Math.floor(cursor / perWeek.length);
        if (week >= MAX_HORIZON_WEEKS + 4) return null;
        const s = slotAt(week, perWeek[cursor % perWeek.length]);
        cursor++;
        if (!blocked(machine, s)) return s;
      }
    };

    // Machine time is spent in hours, so a short changeover and the start of
    // the next job share a shift. Each piece of a shift is its own slot.
    let cur = null, free = 0, part = 0;
    const spend = (hours, emit) => {
      while (hours > 1e-6) {
        if (!cur || free <= 1e-6) { cur = nextSlot(); free = hoursPer; part = 0; if (!cur) return false; }
        const h = Math.min(hours, free);
        emit(cur, h, part++);
        free -= h; hours -= h;
      }
      return true;
    };
    const piece = (prefix, s, p, h) => ({
      id: `${prefix}_${machine.id}_${s.date}_${s.shift}${p ? `_${p}` : ''}`,
      machine_id: machine.id, ...(p ? { part: p } : {}),
      ...(h < hoursPer - 1e-6 ? { hours: Math.round(h * 100) / 100 } : {}), ...s,
    });

    layout: for (const block of seq) {
      const o = block.order;

      const co = changeoverFor(previous, o);
      if (co.hours > 0) {
        let first = true;
        const ok = spend(co.hours, (s, h, p) => {
          slots.push({
            ...piece('CHG', s, p, h), type: 'changeover', sap_code: null,
            description: `${co.label} → ${o.sap_code} (${co.hours}h)`, bags: 0, cartons: 0,
            changeover_kind: co.kind, changeover_hours: co.hours, changeover_start: first,
            width_change: !!co.widthChange, colour_change: !co.widthChange,
          });
          first = false;
        });
        changeovers++;
        if (co.widthChange) widthChanges++; else colourChanges++;
        if (!ok) break layout;
      }

      const perHour = bagsPerShift(machine, o.sap_code) / hoursPer;
      const target = block.bags;
      let made = 0, lastSlot = null;
      const ok = spend(target / perHour, (s, h, p) => {
        const bags = Math.min(target - made, Math.round(h * perHour));
        lastSlot = {
          ...piece('SCH', s, p, h), type: 'production',
          sap_code: o.sap_code, description: o.description,
          priority: o.priority, roll_width_mm: o.roll_width_mm, print_colors: o.print_colors,
          bags, cartons: Math.floor(bags / (o.bags_per_carton || 250)),
          ...(block.queued ? { run_order: true } : {}),
          ...(o.off_sheet ? { manual_sap: true } : {}),
        };
        slots.push(lastSlot);
        made += bags;
      });
      if (ok && lastSlot && made < target) {
        lastSlot.bags += target - made;
        lastSlot.cartons = Math.floor(lastSlot.bags / (o.bags_per_carton || 250));
        made = target;
      }
      scheduledBags[o.sap_code] = (scheduledBags[o.sap_code] || 0) + made;
      previous = o;
      if (!ok) break layout;
    }
  }

  const weeks = slots.reduce((max, s) => Math.max(max, s.week + 1), 0);
  slots.push(...downtimeSlots(active, downtime, weeks, slotAt, taken));

  const orderStatus = rankOrders([...planable, ...extraOrders]).map((o) => {
    const done = Math.round(scheduledBags[o.sap_code] || 0);
    const required = o.net_bags_required;
    return {
      sap_code: o.sap_code, description: o.description, priority: o.priority,
      required, scheduled: done,
      shortfall: Math.max(0, required - done),
      complete: done >= required - 1,
      machines: [...new Set(slots.filter((s) => s.sap_code === o.sap_code).map((s) => s.machine_id))],
    };
  });

  return {
    slots, weeks, startWeek, horizon,
    unplaced: result.unplaced, overflow: result.overflow, orderStatus,
    dataWarnings: [
      ...runOrderWarnings,
      ...validateOrders(planable, active),
      ...(orders.some((o) => o.stock_unknown && o.stock_source !== 'quickbase') ? [{
        severity: 'warning', sap_code: '',
        message: 'This sheet has no finished-goods stock column, so stock on hand was treated as zero and the full forecast was scheduled.',
      }] : []),
    ],
    metrics: buildMetrics(slots, active, weeks, changeovers, widthChanges, colourChanges),
    inputSignature: signature,
    generatedAt: new Date().toISOString(),
    editCount: 0,
  };
}

/** Red "down" slots for every working shift a machine is down within the plan. */
function downtimeSlots(machines, downtime, weeks, slotAt, taken = {}) {
  const out = [];
  if (!downtime.length) return out;
  for (const m of machines) {
    if (!downtime.some((d) => d.machine_id === m.id)) continue;
    for (let w = 0; w < weeks; w++) {
      for (const p of weekSlots(m)) {
        const s = slotAt(w, p);
        if (taken[m.id]?.has(`${s.date}|${s.shift}`)) continue;
        const d = isDown(downtime, m.id, s.date, s.shift);
        if (!d) continue;
        out.push({
          id: `BRK_${m.id}_${s.date}_${s.shift}`, type: 'breakdown', machine_id: m.id,
          sap_code: null, description: downtimeText(d), label: downtimeLabel(d),
          downtime_id: d.id, open_ended: !d.toDate, ...(d.holiday ? { holiday: true } : {}), bags: 0, cartons: 0, ...s,
        });
      }
    }
  }
  return out;
}

/**
 * Re-plan but keep the first `keepWeeks` weeks of the current plan exactly as
 * they are. Bags already scheduled in those weeks count against demand, and
 * each machine carries on from the product it ends on, so a new sheet or a
 * new run order only changes the weeks that have not started.
 */
export function replanKeeping(oldPlan, orders, machines, keepWeeks, options = {}) {
  return replanFrom(oldPlan, orders, machines, addWeeks(oldPlan.startWeek, keepWeeks), 1, options);
}

/**
 * Keep everything before a given date and shift, re-plan everything after.
 * Used for "keep weeks 1–N" and when a machine goes down: its lost work moves
 * to whichever machines can take it soonest.
 */
export function replanFrom(oldPlan, orders, machines, fromDate, fromShift, options = {}) {
  const fromWeek = weekStartOf(`${fromDate}T12:00:00`);
  const offset = Math.round((new Date(`${fromWeek}T12:00:00Z`) - new Date(`${oldPlan.startWeek}T12:00:00Z`)) / (7 * 86400000));
  const isKept = (s) => s.date < fromDate || (s.date === fromDate && s.shift < fromShift);
  const kept = oldPlan.slots.filter((s) => isKept(s) && !(s.type === 'breakdown' && s.downtime_id));
  const taken = {};
  for (const s of kept) if (s.date >= fromWeek) (taken[s.machine_id] ||= new Set()).add(`${s.date}|${s.shift}`);

  const made = {};
  const lastOn = {};
  for (const s of kept) {
    if (s.type === 'production') made[s.sap_code] = (made[s.sap_code] || 0) + s.bags;
    const prev = lastOn[s.machine_id];
    if (!prev || s.date > prev.date || (s.date === prev.date && (s.shift > prev.shift
      || (s.shift === prev.shift && (s.part || 0) > (prev.part || 0))))) lastOn[s.machine_id] = s;
  }
  const initialProducts = {};
  for (const [id, s] of Object.entries(lastOn)) {
    if (s.type === 'production') initialProducts[id] = { sap_code: s.sap_code, roll_width_mm: s.roll_width_mm, print_colors: s.print_colors };
  }

  const remaining = orders.map((o) => ({ ...o, net_bags_required: Math.max(0, o.net_bags_required - (made[o.sap_code] || 0)) }));
  const fresh = generatePlan(remaining, machines, {
    ...options, weekStart: fromWeek, initialProducts, taken, notBefore: { date: fromDate, shift: fromShift },
  });
  // Downtime that starts before the cut-off still blocks the kept part of the grid.
  const keptDown = downtimeSlots(machines.filter((m) => m.status === 'active'), [...(options.downtime || []), ...holidayDowntime(machines)], Math.max(offset + 1, 0),
    (w, p) => {
      const weekStart = addWeeks(oldPlan.startWeek, w);
      return { week: w, weekStart, dayIndex: p.dayIndex, shift: p.shift, day: DAY_NAMES[p.dayIndex], date: addDays(weekStart, p.dayIndex) };
    }).filter((s) => isKept(s) && !kept.some((k) => k.machine_id === s.machine_id && k.date === s.date && k.shift === s.shift));
  const slots = [...kept, ...keptDown, ...fresh.slots.filter((s) => !isKept(s)).map((s) => ({ ...s, week: s.week + offset }))];

  return {
    ...recomputePlan({ ...fresh, slots, startWeek: oldPlan.startWeek, editCount: oldPlan.editCount || 0 }, machines, orders),
    keptWeeks: fromShift === 1 && fromDate === fromWeek ? offset : 0,
    keptUntil: { date: fromDate, shift: fromShift },
    dataWarnings: (fresh.dataWarnings || []).filter((w) => !(kept.length && /^Nothing was scheduled/.test(w.message))),
    inputSignature: planSignature(orders, machines, options.runOrder, options.downtime || []),
  };
}

/**
 * Rebuild everything that is derived from `slots` — headline numbers,
 * utilisation, and the completion table. Called after a manual grid edit so
 * what the planner sees always matches what is actually on the grid.
 */
export function recomputePlan(plan, machines, orders = []) {
  const active = machines.filter((m) => m.status === 'active');
  const slots = plan.slots || [];
  const weeks = slots.reduce((max, s) => Math.max(max, s.week + 1), 0);

  // One changeover can span several slots; count it once, at its first slot.
  const changeoverSlots = slots.filter((s) => s.type === 'changeover' && s.changeover_start !== false);
  const changeovers = changeoverSlots.length;
  const widthChanges = changeoverSlots.filter((s) => s.width_change).length;
  const colourChanges = changeoverSlots.filter((s) => s.colour_change && !s.width_change).length;

  const scheduled = {};
  for (const s of slots) {
    if (s.type !== 'production' || !s.sap_code) continue;
    scheduled[s.sap_code] = (scheduled[s.sap_code] || 0) + s.bags;
  }

  // Live orders win, because a priority override should show up here straight
  // away. Anything only present on the old plan or only on the grid is kept so
  // no line silently disappears from the completion table.
  const lines = new Map();
  for (const row of plan.orderStatus || []) {
    lines.set(row.sap_code, { sap_code: row.sap_code, description: row.description,
      priority: row.priority, required: row.required });
  }
  for (const o of orders) {
    if (o.net_bags_required <= 0 && !scheduled[o.sap_code]) continue;
    lines.set(o.sap_code, { sap_code: o.sap_code, description: o.description,
      priority: o.priority, required: o.net_bags_required });
  }
  for (const sap of Object.keys(scheduled)) {
    if (!lines.has(sap)) {
      const s = slots.find((x) => x.sap_code === sap);
      lines.set(sap, { sap_code: sap, description: s?.description || `SAP ${sap}`,
        priority: s?.priority ?? 3, required: 0 });
    }
  }

  const orderStatus = [...lines.values()].map((line) => {
    const done = Math.round(scheduled[line.sap_code] || 0);
    return {
      ...line, scheduled: done,
      shortfall: Math.max(0, line.required - done),
      complete: done >= line.required - 1,
      machines: [...new Set(slots.filter((s) => s.sap_code === line.sap_code).map((s) => s.machine_id))],
    };
  }).sort((a, b) => (a.priority - b.priority) || (b.required - a.required));

  return {
    ...plan, slots, weeks, orderStatus,
    metrics: buildMetrics(slots, active, weeks, changeovers, widthChanges, colourChanges),
  };
}

function emptyMetrics() {
  return { totalBags: 0, totalCartons: 0, productionShifts: 0, changeoverShifts: 0,
    changeovers: 0, widthChanges: 0, colourChanges: 0, utilisation: [] };
}

/** Shifts a set of slots takes up, counting a part-shift slot by its hours. */
const shiftsUsed = (list, machine) => list.reduce((a, s) => a + (s.hours != null ? s.hours / shiftHours(machine) : 1), 0);

function buildMetrics(slots, machines, weeks, changeovers, widthChanges, colourChanges) {
  const production = slots.filter((s) => s.type === 'production');
  const byId = new Map(machines.map((m) => [m.id, m]));
  const total = (type) => Math.round(slots.filter((s) => s.type === type)
    .reduce((a, s) => a + (s.hours != null ? s.hours / shiftHours(byId.get(s.machine_id)) : 1), 0));
  const utilisation = machines.map((m) => {
    const mine = slots.filter((s) => s.machine_id === m.id);
    const prod = Math.round(shiftsUsed(mine.filter((s) => s.type === 'production'), m) * 10) / 10;
    const chg = Math.round(shiftsUsed(mine.filter((s) => s.type === 'changeover'), m) * 10) / 10;
    const available = shiftsPerWeek(m) * Math.max(weeks, 1);
    return {
      machine_id: m.id, category: m.category,
      productionShifts: prod, changeoverShifts: chg, availableShifts: available,
      bags: mine.reduce((a, s) => a + s.bags, 0),
      percent: available ? Math.round(((prod + chg) / available) * 100) : 0,
    };
  });

  return {
    totalBags: production.reduce((a, s) => a + s.bags, 0),
    totalCartons: production.reduce((a, s) => a + s.cartons, 0),
    productionShifts: total('production'),
    changeoverShifts: total('changeover'),
    breakdownShifts: slots.filter((s) => s.type === 'breakdown' && !s.holiday).length,
    changeovers, widthChanges, colourChanges,
    utilisation,
  };
}

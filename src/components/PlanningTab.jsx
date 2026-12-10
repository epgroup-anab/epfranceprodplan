import React, { useMemo, useState } from 'react';
import { Play, ChevronLeft, ChevronRight, Download, Trash2, BarChart3, AlertTriangle, Info, Pencil, ListOrdered } from 'lucide-react';
import { generatePlan, planSignature, replanKeeping, replanFrom } from '../engine/scheduler.js';
import { newDowntime, downtimeText } from '../engine/downtime.js';
import { applyRangeEdit } from '../engine/planEdit.js';
import { shiftsPerDay, DAY_NAMES, SATURDAY, formatDate, addWeeks, addDays } from '../engine/capacity.js';
import { Card, Button, Stat, Empty, Notice, fmt, PriorityBadge } from './ui.jsx';
import PlanEditDialog from './PlanEditDialog.jsx';
import ManualPlanCompare from './ManualPlanCompare.jsx';
import { downloadCsv } from '../lib/storage.js';
import { customerLogo } from '../lib/brands.js';

/**
 * One colour per SAP code in the plan. Hues are spread by the golden angle so
 * no two products share a colour, and a product keeps its colour every week.
 */
function sapColours(slots) {
  const codes = [...new Set(slots.filter((s) => s.type === 'production').map((s) => String(s.sap_code)))].sort();
  const map = new Map();
  codes.forEach((code, i) => {
    const h = Math.round((i * 137.508) % 360);
    const light = i % 2 ? 88 : 93;
    map.set(code, {
      backgroundColor: `hsl(${h} 75% ${light}%)`,
      borderColor: `hsl(${h} 50% 70%)`,
      color: `hsl(${h} 65% 20%)`,
    });
  });
  return map;
}

export default function PlanningTab({ orders, machines, skus, plan, runOrder, downtime = [], onDowntime, onPlan, onClear }) {
  const [week, setWeek] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [openDay, setOpenDay] = useState(null);

  const [keepWeeks, setKeepWeeks] = useState(0);

  const runPlan = () => {
    setBusy(true); setError(null);
    // Yield a frame so the button paints its busy state before we block.
    setTimeout(() => {
      try {
        const result = plan && keepWeeks > 0
          ? replanKeeping(plan, orders, machines, keepWeeks, { runOrder, skus, downtime })
          : generatePlan(orders, machines, { runOrder, skus, downtime });
        onPlan(result);
        setKeepWeeks(0);
        setWeek(0);
        setOpenDay(null);
      } catch (e) { setError(e.message); }
      setBusy(false);
    }, 20);
  };

  const byMachine = useMemo(() => {
    if (!plan) return {};
    const map = {};
    for (const s of plan.slots) {
      if (s.week !== week) continue;
      ((map[s.machine_id] ||= {})[s.dayIndex] ||= []).push(s);
    }
    for (const days of Object.values(map)) for (const list of Object.values(days)) list.sort((a, b) => a.shift - b.shift);
    return map;
  }, [plan, week]);

  const colours = useMemo(() => sapColours(plan?.slots || []), [plan]);
  const customerOf = useMemo(() => {
    const by = new Map(skus.map((s) => [String(s.sap_code), s.customer]));
    return (sap) => by.get(String(sap)) || null;
  }, [skus]);

  const stale = !!plan && plan.inputSignature !== planSignature(orders, machines, runOrder, downtime);

  const show = (next) => {
    onPlan(next);
    setOpenDay(null);
    setWeek((w) => Math.min(w, Math.max(0, next.weeks - 1)));
  };

  // A breakdown or pause is saved as a record, so every later re-plan avoids
  // that machine too. "Move to other machines" re-plans everything from the
  // shift it went down; otherwise only this machine's grid changes.
  const applyEdit = (edit) => {
    if (edit.action !== 'breakdown') { show(applyRangeEdit(plan, machines, orders, edit)); return; }
    const record = newDowntime({
      machine_id: edit.machine_id, fromDate: edit.fromDate, fromShift: edit.fromShift,
      toDate: edit.openEnded ? null : edit.toDate, toShift: edit.toShift, reason: edit.reason, note: edit.note,
    });
    const list = [...downtime, record];
    let next;
    if (edit.workMode === 'replan') {
      next = replanFrom(plan, orders, machines, edit.fromDate, edit.fromShift, { runOrder, skus, downtime: list });
    } else {
      next = applyRangeEdit(plan, machines, orders, { ...edit, downtime: record, shift_existing: edit.workMode === 'later' });
      if (!stale) next = { ...next, inputSignature: planSignature(orders, machines, runOrder, list) };
    }
    onDowntime(list);
    show(next);
  };

  const changeDowntime = (list, fromDate, fromShift) => {
    const start = fromDate < plan.startWeek ? plan.startWeek : fromDate;
    const next = replanFrom(plan, orders, machines, start, fromDate < plan.startWeek ? 1 : fromShift, { runOrder, skus, downtime: list });
    onDowntime(list);
    show(next);
  };

  const sheetLines = orders.length;
  const coveredByStock = orders.filter((o) => (o.total_bags_required ?? o.net_bags_required) > 0 && o.net_bags_required <= 0).length;
  const nothingToMake = orders.filter((o) => !((o.total_bags_required ?? o.net_bags_required) > 0)).length;

  const exportPlan = () => {
    const rows = [['Week', 'Week Start', 'Date', 'Day', 'Shift', 'Machine', 'Type', 'SAP Code', 'Product', 'Roll Width mm', 'Bags', 'Cartons', 'Set by hand']];
    for (const s of plan.slots) {
      rows.push([s.week + 1, s.weekStart, s.date, s.day, s.shift, s.machine_id,
        s.type, s.sap_code || '', s.description || '', s.roll_width_mm || '', s.bags, s.cartons,
        s.edited ? 'yes' : '']);
    }
    downloadCsv(rows, `production-plan-${plan.startWeek}.csv`);
  };

  if (!orders.length) {
    return <Card><Empty icon={BarChart3} title="Nothing to plan yet">
      Upload the forecast sheet on the Import tab, then come back and press Generate Plan.
    </Empty></Card>;
  }

  const m = plan?.metrics;
  const weekStart = plan ? addWeeks(plan.startWeek, week) : null;

  return (
    <div className="space-y-5">
      <Card
        title="Production Planning"
        subtitle={plan
          ? (plan.weeks > 0
            ? `Week ${week + 1} of ${plan.weeks} — ${formatDate(weekStart)} to ${formatDate(addDays(weekStart, 6))}`
              + (plan.editCount ? ` · ${plan.editCount} manual edit${plan.editCount > 1 ? 's' : ''}` : '')
              + (plan.keptWeeks ? ` · week${plan.keptWeeks > 1 ? `s 1–${plan.keptWeeks}` : ' 1'} kept from the previous plan` : '')
            : 'Nothing was placed on the grid.')
          : `${orders.length} orders ready. Generating plans the entire order book across as many weeks as it takes.`}
        right={
          <div className="flex items-center gap-2">
            {plan && plan.weeks > 0 && (
              <>
                <Button variant="ghost" onClick={() => setWeek((w) => Math.max(0, w - 1))} disabled={week === 0}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-sm text-slate-600 tabular-nums px-1">Week {week + 1}/{plan.weeks}</span>
                <Button variant="ghost" onClick={() => setWeek((w) => Math.min(plan.weeks - 1, w + 1))} disabled={week >= plan.weeks - 1}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <Button variant="ghost" onClick={exportPlan}><Download className="w-4 h-4" />Export</Button>
                <Button variant="danger" onClick={() => { onClear(); setWeek(0); }}><Trash2 className="w-4 h-4" /></Button>
              </>
            )}
            {plan && plan.weeks > 1 && (
              <select value={keepWeeks} onChange={(e) => setKeepWeeks(Number(e.target.value))}
                title="Keep the weeks already running exactly as planned, and re-plan only what comes after"
                className="px-2 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-blue-500">
                <option value={0}>From scratch</option>
                {Array.from({ length: Math.min(4, plan.weeks - 1) }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>Keep week{n > 1 ? `s 1–${n}` : ' 1'} ({formatDate(addDays(addWeeks(plan.startWeek, n), -1)).replace(/ \d{4}$/, '')})</option>
                ))}
              </select>
            )}
            <Button onClick={runPlan} disabled={busy}>
              <Play className="w-4 h-4" />{busy ? 'Planning…' : plan ? 'Re-plan' : 'Generate Plan'}
            </Button>
          </div>
        }
      >
        {error && <div className="px-5 pb-4"><Notice tone="error">{error}</Notice></div>}

        {!plan
          ? <Empty icon={Play} title="Press Generate Plan">
              The planner sorts by priority, then by weeks of cover, pins Carrefour France to MC-1,
              and groups work by roll width so there are as few changeovers as possible.
              The full method is written out on the FAQ tab.
            </Empty>
          : (
            <div className="p-5 pt-0">
              {stale && (
                <div className="mb-4">
                  <Notice tone="warn">
                    {plan.inputSignature
                      ? 'The forecast sheet, stock, priorities, the weekly run order, machine compatibility or shift patterns have changed since this plan was generated. To keep the weeks already running, choose "Keep weeks…" next to Re-plan. '
                      : 'This plan was made by an earlier version of the planner, before weekend shifts.'}
                    Press <strong>Re-plan</strong> to rebuild it, or keep this one and edit it by hand.
                  </Notice>
                </div>
              )}

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-5">
                <Stat label="Weeks needed" value={plan.weeks} hint={`from ${formatDate(plan.startWeek)}`} />
                <Stat label="Bags scheduled" value={fmt(m.totalBags)} hint={`${fmt(m.totalCartons)} cartons`} />
                <Stat label="Production shifts" value={fmt(m.productionShifts)}
                      hint={m.breakdownShifts ? `${m.breakdownShifts} lost to breakdowns and pauses` : undefined}
                      tone={m.breakdownShifts ? 'warn' : 'default'} />
                <Stat label="Changeovers" value={m.changeovers}
                      hint={`${m.widthChanges} roll-width, ${m.colourChanges} print`}
                      tone={m.changeovers > 40 ? 'warn' : 'good'} />
                <Stat label="Lines to make, complete"
                      value={`${plan.orderStatus.filter((o) => o.complete).length}/${plan.orderStatus.length}`}
                      hint={`of ${sheetLines} on the sheet: ${coveredByStock} covered by stock, ${nothingToMake} with nothing to make`}
                      tone={plan.orderStatus.every((o) => o.complete) ? 'good' : 'warn'} />
              </div>

              {downtime.length > 0 && (
                <DowntimeList downtime={downtime} plan={plan}
                  onBack={(d, date, shift) => {
                    if (date < d.fromDate || (date === d.fromDate && shift <= d.fromShift)) throw new Error('That is before the machine went down.');
                    const end = shift > 1 ? { toDate: date, toShift: shift - 1 } : { toDate: addDays(date, -1), toShift: 3 };
                    changeDowntime(downtime.map((x) => (x.id === d.id ? { ...x, ...end } : x)), date, shift);
                  }}
                  onRemove={(d) => changeDowntime(downtime.filter((x) => x.id !== d.id), d.fromDate, d.fromShift)} />
              )}

              <DayGrid machines={machines} byMachine={byMachine} weekStart={weekStart}
                       colours={colours} customerOf={customerOf}
                       onDayClick={(machine, dayIndex) =>
                         setOpenDay({ machine_id: machine.id, date: addDays(weekStart, dayIndex) })} />

              <div className="mt-5 grid lg:grid-cols-2 gap-5">
                <Utilisation metrics={m} />
                <Completion plan={plan} />
              </div>
            </div>
          )}
      </Card>

      {plan && <PlanNotices plan={plan} />}

      {plan && <ManualPlanCompare plan={plan} orders={orders} machines={machines} skus={skus} />}

      {openDay && (
        <PlanEditDialog
          key={`${openDay.machine_id}-${openDay.date}`}
          plan={plan}
          machine={machines.find((m) => m.id === openDay.machine_id)}
          orders={orders}
          skus={skus}
          date={openDay.date}
          onApply={applyEdit}
          onClose={() => setOpenDay(null)}
        />
      )}
    </div>
  );
}

/** A day's shifts in running order, with back-to-back shifts of the same thing merged. */
function summariseDay(slots) {
  const items = [];
  for (const s of slots) {
    const key = s.type === 'production' ? String(s.sap_code) : s.type;
    const last = items[items.length - 1];
    if (last && last.key === key && s.shift === last.lastShift + 1) {
      last.bags += s.bags; last.shifts += 1; last.lastShift = s.shift;
      last.edited ||= !!s.edited; last.width ||= !!s.width_change; last.runOrder ||= !!s.run_order;
      continue;
    }
    items.push({
      key, type: s.type, sap_code: s.sap_code, description: s.description, label: s.label, holiday: !!s.holiday, coHours: s.changeover_start === false ? null : s.changeover_hours,
      bags: s.bags, shifts: 1, edited: !!s.edited, manual: !!s.manual_sap, runOrder: !!s.run_order,
      width: !!s.width_change, firstShift: s.shift, lastShift: s.shift,
    });
  }
  return items;
}

const shiftLabel = (it) => (it.firstShift === it.lastShift ? `S${it.firstShift}` : `S${it.firstShift}–${it.lastShift}`);

function BrandIcon({ customer }) {
  const [failed, setFailed] = useState(false);
  const src = customerLogo(customer);
  if (!src || failed) return null;
  return <img src={src} alt="" title={customer} loading="lazy" onError={() => setFailed(true)}
              className="w-3.5 h-3.5 rounded-sm bg-white flex-shrink-0" />;
}

function DayGrid({ machines, byMachine, weekStart, colours, customerOf, onDayClick }) {
  return (
    <div className="border border-slate-200 rounded-lg overflow-x-auto">
      <table className="w-full text-xs border-collapse table-fixed">
        <thead>
          <tr className="bg-slate-50">
            <th className="sticky-col bg-slate-50 text-left font-medium text-slate-500 px-3 py-2 border-b border-r border-slate-200 w-[6.5rem]">Machine</th>
            {DAY_NAMES.map((d, i) => (
              <th key={d} className={`font-medium px-2 py-2 border-b border-r border-slate-200 min-w-[7.5rem] ${i >= SATURDAY ? 'bg-slate-100 text-slate-600' : 'text-slate-500'}`}>
                {d} <span className="text-slate-400 font-normal">{formatDate(addDays(weekStart, i)).replace(/ \d{4}$/, '')}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {machines.map((machine) => (
            <tr key={machine.id}>
              <td className="sticky-col bg-white px-3 py-2 border-b border-r border-slate-200 align-top">
                <div className="font-semibold text-slate-800">{machine.id}</div>
                <div className="text-[10px] text-slate-400">{machine.category}</div>
              </td>
              {DAY_NAMES.map((_, dayIndex) => {
                const shifts = shiftsPerDay(machine, dayIndex);
                const weekend = dayIndex >= SATURDAY;
                if (!shifts) return (
                  <td key={dayIndex} onClick={() => onDayClick(machine, dayIndex)}
                      className="border-b border-r border-slate-200 bg-slate-100/70 cursor-pointer text-center text-[10px] text-slate-400"
                      title="This machine is not set to run this day — click to see or plan it">
                    off
                  </td>
                );

                const slots = byMachine[machine.id]?.[dayIndex] || [];
                const items = summariseDay(slots);
                const free = shifts - new Set(slots.filter((s) => s.shift <= shifts).map((s) => s.shift)).size;
                const split = items.length > 1;

                return (
                  <td key={dayIndex} onClick={() => onDayClick(machine, dayIndex)}
                      className={`border-b border-r border-slate-200 p-1 align-top cursor-pointer hover:bg-blue-50/40 ${weekend ? 'bg-slate-50/60' : ''}`}>
                    <div className="space-y-1">
                      {items.map((it, i) => (it.type === 'breakdown'
                        ? (
                          <div key={`brk-${i}`}
                               className={`flex items-center justify-center gap-1 rounded border px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide ${it.holiday ? 'border-slate-300 bg-slate-100 text-slate-500' : 'border-red-300 bg-red-50 text-red-700'}`}
                               title={it.holiday ? `${it.description}` : `${it.description}\n${shiftLabel(it)}, ${it.shifts} shift${it.shifts > 1 ? 's' : ''} lost`}>
                            {split && <span className="font-mono font-normal text-red-400 normal-case">{shiftLabel(it)}</span>}
                            {!it.holiday && <AlertTriangle className="w-2.5 h-2.5" />}{it.label || 'Breakdown'}
                          </div>
                        )
                        : it.type === 'changeover'
                        ? (
                          <div key={`chg-${i}`}
                               className="flex items-center justify-center gap-1 rounded border border-dashed border-slate-400 bg-white px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-600"
                               title={`${it.description}\n${shiftLabel(it)} — ${it.shifts} shift${it.shifts > 1 ? 's' : ''}`}>
                            {split && <span className="font-mono font-normal text-slate-400 normal-case">{shiftLabel(it)}</span>}
                            {it.width ? 'Width change' : 'Changeover'}{it.coHours ? ` ${it.coHours}h` : ''}
                            {it.edited && <Pencil className="w-2.5 h-2.5 opacity-60" />}
                          </div>
                        ) : (
                          <div key={`${it.sap_code}-${i}`}
                               style={colours.get(String(it.sap_code))}
                               className="relative rounded border px-1.5 py-1 leading-tight hover:ring-2 hover:ring-blue-400"
                               title={`${it.sap_code} — ${it.description}${customerOf(it.sap_code) ? `\n${customerOf(it.sap_code)}` : ''}\n${fmt(it.bags)} bags, ${shiftLabel(it)}${it.runOrder ? '\nFrom the weekly priorities' : ''}${it.manual ? '\nNot on the forecast sheet' : ''}`}>
                            {it.edited && <Pencil className="w-2.5 h-2.5 absolute top-0.5 right-0.5 opacity-60" />}
                            <div className="flex items-center gap-1">
                              <BrandIcon customer={customerOf(it.sap_code)} />
                              <span className="font-semibold font-mono text-[11px]">{it.sap_code}</span>
                              {it.runOrder && <ListOrdered className="w-2.5 h-2.5 opacity-60" />}
                            </div>
                            <div className="flex justify-between gap-1 text-[10px] opacity-75 tabular-nums">
                              <span>{fmt(it.bags)}</span>
                              <span>{split ? shiftLabel(it) : `${it.shifts}/${shifts}`}</span>
                            </div>
                          </div>
                        )))}
                      {free > 0 && (
                        <div className="text-center text-[10px] text-slate-400">
                          {free === shifts ? 'free — click to plan' : `${free} shift${free > 1 ? 's' : ''} free`}
                        </div>
                      )}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 px-3 py-2 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm border border-blue-200 bg-blue-100" />Customer · SAP code · bags · shifts used — one colour per product</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm border border-dashed border-slate-400 bg-white" />Changeover, in the shift it happens</span>
        <span className="flex items-center gap-1.5 font-mono">S1–S3</span><span className="-ml-4">which shifts, when a day is split</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm border border-red-300 bg-red-50" />Breakdown</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-slate-200" />Machine off that day</span>
        <span className="flex items-center gap-1.5"><ListOrdered className="w-3 h-3" />From the weekly priorities</span>
        <span className="flex items-center gap-1.5"><Pencil className="w-3 h-3" />Edited by hand</span>
        <span className="ml-auto text-slate-400">Click a day to see its shifts, or to plan a job from that day to any end date.</span>
      </div>
    </div>
  );
}

function Utilisation({ metrics }) {
  return (
    <Card title="Machine utilisation" subtitle="Share of available shifts used across the whole plan.">
      <div className="p-5 pt-4 space-y-2.5">
        {metrics.utilisation.map((u) => (
          <div key={u.machine_id} className="flex items-center gap-3">
            <span className="w-20 text-xs font-medium text-slate-700">{u.machine_id}</span>
            <div className="flex-1 h-5 bg-slate-100 rounded overflow-hidden flex">
              <div className={`h-full ${u.percent >= 95 ? 'bg-red-500' : u.percent >= 70 ? 'bg-emerald-500' : 'bg-blue-400'}`}
                   style={{ width: `${Math.min(100, u.percent)}%` }} />
            </div>
            <span className="w-11 text-right text-xs tabular-nums text-slate-600">{u.percent}%</span>
            <span className="w-24 text-right text-xs tabular-nums text-slate-400">{fmt(u.bags)}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Completion({ plan }) {
  const rows = [...plan.orderStatus].sort((a, b) => a.priority - b.priority || b.required - a.required);
  return (
    <Card title="Order completion" subtitle="Every line on the sheet, and where it runs.">
      <div className="max-h-80 overflow-y-auto">
        <table className="w-full text-xs">
          <thead className="bg-slate-50 sticky top-0">
            <tr>
              <th className="text-left font-medium text-slate-500 px-3 py-2">SAP</th>
              <th className="text-left font-medium text-slate-500 px-3 py-2">P</th>
              <th className="text-left font-medium text-slate-500 px-3 py-2">Machines</th>
              <th className="text-right font-medium text-slate-500 px-3 py-2">Scheduled</th>
              <th className="text-right font-medium text-slate-500 px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.sap_code} className="border-b border-slate-100">
                <td className="px-3 py-1.5 font-mono">{o.sap_code}</td>
                <td className="px-3 py-1.5"><PriorityBadge value={o.priority} /></td>
                <td className="px-3 py-1.5 text-slate-500">{o.machines.join(', ') || '—'}</td>
                <td className="px-3 py-1.5 text-right tabular-nums">{fmt(o.scheduled)}</td>
                <td className="px-3 py-1.5 text-right">
                  {o.complete
                    ? <span className="text-emerald-600 font-medium">Complete</span>
                    : <span className="text-amber-600 font-medium">Short {fmt(o.shortfall)}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function PlanNotices({ plan }) {
  const notes = [];

  if (plan.overflow?.length) {
    for (const o of plan.overflow) {
      notes.push({
        tone: 'warn',
        text: <>
          <strong>{o.sap_code} needs more than {o.pinned_to} can make.</strong>{' '}
          {o.pinned_to} is filled to capacity and the remaining {fmt(o.bags)} bags were moved to {o.spilled_to}.
          Keeping all of it on {o.pinned_to} would push the order past the end of the plan.
        </>,
      });
    }
  }
  for (const u of plan.unplaced || []) {
    notes.push({ tone: 'error', text: <><strong>{u.order.sap_code} could not be scheduled</strong> ({u.reason}) — {fmt(u.bags)} bags left over.</> });
  }
  for (const w of plan.dataWarnings || []) {
    notes.push({ tone: w.severity === 'error' ? 'error' : 'warn', text: w.message });
  }

  if (!notes.length) {
    return <Notice tone="good">
      <span className="inline-flex items-center gap-2 font-medium"><Info className="w-4 h-4" />
        Every order on the sheet is fully scheduled with no conflicts.</span>
    </Notice>;
  }

  return (
    <Card title={`${notes.length} thing${notes.length > 1 ? 's' : ''} to be aware of`}
          subtitle="The plan is still valid — these are judgement calls worth raising in the meeting.">
      <div className="p-5 pt-4 space-y-2.5">
        {notes.map((n, i) => (
          <div key={i} className={`flex gap-2.5 text-sm rounded-lg border px-3 py-2.5 ${
            n.tone === 'error' ? 'bg-red-50 border-red-200 text-red-900' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div>{n.text}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/** Machines that are down or paused, with the controls to bring them back. */
function DowntimeList({ downtime, plan, onBack, onRemove }) {
  const today = new Date().toISOString().slice(0, 10);
  const [back, setBack] = useState({});
  const [error, setError] = useState(null);
  const when = (date, shift) => `${formatDate(date)} shift ${shift}`;
  const run = (fn) => { setError(null); try { fn(); } catch (e) { setError(e.message); } };

  return (
    <div className="mb-5 rounded-lg border border-red-200 bg-red-50/40 divide-y divide-red-100">
      <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-red-700">Machines down or paused</div>
      {downtime.map((d) => {
        const b = back[d.id] || { date: d.toDate ? d.toDate : (today > d.fromDate ? today : d.fromDate), shift: 1 };
        const set = (patch) => setBack({ ...back, [d.id]: { ...b, ...patch } });
        const over = d.toDate && d.toDate < plan.startWeek;
        return (
          <div key={d.id} className={`flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2 text-sm ${over ? 'opacity-60' : ''}`}>
            <span className="font-semibold text-slate-800 w-16">{d.machine_id}</span>
            <span className="text-slate-700">{downtimeText(d)}</span>
            <span className="text-slate-500">
              from {when(d.fromDate, d.fromShift)} · {d.toDate ? `until ${when(d.toDate, d.toShift)}` : <strong className="text-red-700">back: not known yet</strong>}
            </span>
            <span className="ml-auto flex items-center gap-1.5">
              <span className="text-xs text-slate-500">Running again from</span>
              <input type="date" value={b.date} min={d.fromDate} onChange={(e) => set({ date: e.target.value })}
                     className="px-2 py-1 text-xs border border-slate-200 rounded bg-white" />
              <select value={b.shift} onChange={(e) => set({ shift: Number(e.target.value) })}
                      className="px-1 py-1 text-xs border border-slate-200 rounded bg-white">
                {[1, 2, 3].map((n) => <option key={n} value={n}>S{n}</option>)}
              </select>
              <Button variant="ghost" className="!px-2 !py-1 text-xs" onClick={() => run(() => onBack(d, b.date, b.shift))}>Set</Button>
              <Button variant="ghost" className="!px-2 !py-1 text-xs" title="Delete this record, e.g. entered by mistake"
                      onClick={() => run(() => onRemove(d))}><Trash2 className="w-3.5 h-3.5" /></Button>
            </span>
          </div>
        );
      })}
      {error && <div className="px-3 py-2 text-sm text-red-700">{error}</div>}
      <div className="px-3 py-1.5 text-[11px] text-slate-500">
        Setting a return date or deleting a record re-plans from that point, so the machine gets work again. Everything before it stays as it is.
      </div>
    </div>
  );
}

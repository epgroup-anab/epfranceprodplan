import React, { useMemo, useRef, useState } from 'react';
import { ClipboardCheck, Upload, Download, Lock, Trash2 } from 'lucide-react';
import { Card, Button, Notice, Stat, TableWrap, Th, Td, Empty, PriorityBadge, inputClass, fmt } from './ui.jsx';
import { load, save, downloadCsv } from '../lib/storage.js';
import { parseActualFile, mergeActuals } from '../lib/actualOutput.js';
import { freezeWeek, reviewWeek, REVIEW_KEY, ACTUALS_KEY, REVIEW_REASONS_KEY } from '../lib/weeklyReview.js';
import { addDays, addWeeks, formatDate } from '../engine/capacity.js';

const STATUS = {
  not_made:   { label: 'Not made',            cls: 'bg-red-50 text-red-700 border-red-200' },
  short:      { label: 'Short',               cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  unplanned:  { label: 'Made, not planned',   cls: 'bg-violet-50 text-violet-700 border-violet-200' },
  over:       { label: 'More than planned',   cls: 'bg-sky-50 text-sky-700 border-sky-200' },
  as_planned: { label: 'As planned',          cls: 'bg-green-50 text-green-700 border-green-200' },
};

const pct = (x) => (x == null ? '—' : `${Math.round(x * 100)}%`);
const weekLabel = (w) => `${formatDate(w)} – ${formatDate(addDays(w, 6))}`;

/**
 * Plan versus actual, one week at a time. Each week's plan is frozen when it
 * is made; the factory's daily production report is uploaded afterwards and
 * every product line is compared, with a reason for each difference.
 */
export default function ReviewTab({ plan, orders, machines, frozen, onFrozen, actuals, onActuals, sheetName }) {
  const weeks = Object.keys(frozen).sort().reverse();
  const latestWithActuals = weeks.find((w) => actuals?.lastDate && w <= actuals.lastDate);
  const [week, setWeek] = useState(null);
  const current = week && frozen[week] ? week : latestWithActuals || weeks[0] || null;
  const [reasons, setReasons] = useState(() => load(REVIEW_REASONS_KEY, {}) || {});
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const input = useRef(null);

  const review = useMemo(() => (current ? reviewWeek(frozen[current], actuals, orders) : null), [current, frozen, actuals, orders]);
  const machineName = (id) => machines.find((m) => m.id === id)?.name || id;

  const planWeeks = plan ? Array.from({ length: plan.weeks }, (_, i) => addWeeks(plan.startWeek, i)) : [];
  const [toFreeze, setToFreeze] = useState('');
  const freezeTarget = toFreeze || planWeeks[0] || '';

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError(null); setBusy(true);
    try {
      const parsed = await parseActualFile(file, machines.map((m) => m.id));
      onActuals(mergeActuals(actuals, parsed));
    } catch (err) { setError(err.message); }
    setBusy(false);
  };

  const freeze = () => {
    const f = freezeWeek(plan, freezeTarget, orders, sheetName);
    if (!f) { setError(`The plan has no production in the week of ${formatDate(freezeTarget)}.`); return; }
    setError(null);
    onFrozen({ ...frozen, [freezeTarget]: f });
    setWeek(freezeTarget);
  };

  const remove = (w) => {
    const next = { ...frozen };
    delete next[w];
    onFrozen(next);
    setWeek(null);
  };

  const reasonKey = (sap) => `${current}|${sap}`;
  const setReason = (sap, text) => {
    const next = { ...reasons, [reasonKey(sap)]: text };
    if (!text) delete next[reasonKey(sap)];
    setReasons(next); save(REVIEW_REASONS_KEY, next);
  };

  const exportCsv = () => downloadCsv([
    ['Week starting', 'Status', 'SAP code', 'Product', 'Priority when planned', 'Planned bags', 'Planned on', 'Made bags', 'Made on',
      'Made vs planned', 'Stock cover now (weeks)', 'Short now', 'Reason'],
    ...review.rows.map((r) => [
      current, STATUS[r.status].label, r.sap, r.description, r.priorityAtPlan ?? '', r.planned, r.plannedOn.join(' '), r.actual,
      r.madeOn.join(' '), r.pct == null ? '' : Math.round(r.pct * 100) + '%', r.coverNow ?? '', r.shortNow ? 'yes' : '', reasons[reasonKey(r.sap)] || '',
    ]),
  ], `plan-vs-actual-${current}.csv`);

  const explained = review ? review.rows.filter((r) => r.status !== 'as_planned' && reasons[reasonKey(r.sap)]).length : 0;
  const toExplain = review ? review.rows.filter((r) => r.status !== 'as_planned').length : 0;

  return (
    <div className="space-y-5">
      <Card
        title="Weekly review — plan vs actual"
        subtitle="Each week's plan is frozen when it is made, then compared with what the factory actually produced. Note a reason for every difference; over a few weeks this measures how accurate the planner is and shows what it is missing."
      >
        <div className="px-5 py-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="text-sm font-medium text-slate-700">1. Actual production</div>
            <p className="text-xs text-slate-500">
              Upload the machine-wise production reporting file (one sheet per machine) or the MC SAP DAILY OUTPUTS sheet.
              A newer upload replaces the days it covers.
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <Button variant="ghost" onClick={() => input.current?.click()} disabled={busy}>
                <Upload className="w-4 h-4" />{busy ? 'Reading…' : actuals ? 'Upload newer report' : 'Upload production report'}
              </Button>
              <input ref={input} type="file" accept=".xlsx,.xls,.xlsm" className="hidden" onChange={onFile} />
              {actuals && (
                <span className="text-xs text-slate-600">
                  Production loaded from <strong>{formatDate(actuals.firstDate)} {actuals.firstDate.slice(0, 4)}</strong> to{' '}
                  <strong>{formatDate(actuals.lastDate)} {actuals.lastDate.slice(0, 4)}</strong>
                  {actuals.files?.length ? ` · last file: ${actuals.files[actuals.files.length - 1].name}` : ''}
                </span>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-medium text-slate-700">2. Frozen plans</div>
            <p className="text-xs text-slate-500">
              The current and next week are frozen automatically each time a plan is made: next week keeps updating until
              it starts, the current week is kept as it was. Freeze again by hand after a deliberate re-plan.
            </p>
            {plan ? (
              <div className="flex items-center gap-2 flex-wrap">
                <select className={`${inputClass} !w-auto`} value={freezeTarget} onChange={(e) => setToFreeze(e.target.value)}>
                  {planWeeks.slice(0, 6).map((w) => <option key={w} value={w}>Week of {weekLabel(w)}{frozen[w] ? ' (frozen)' : ''}</option>)}
                </select>
                <Button variant="ghost" onClick={freeze}><Lock className="w-4 h-4" />{frozen[freezeTarget] ? 'Freeze again from current plan' : 'Freeze this week'}</Button>
              </div>
            ) : <p className="text-xs text-slate-400">Make a plan on the Planning tab first.</p>}
          </div>
        </div>
        {error && <div className="px-5 pb-4"><Notice tone="error">{error}</Notice></div>}
      </Card>

      {!weeks.length ? (
        <Card><Empty icon={ClipboardCheck} title="No frozen weeks yet">Make a plan on the Planning tab; this week and next are frozen for review automatically.</Empty></Card>
      ) : (
        <Card
          title={`Week of ${weekLabel(current)}`}
          subtitle={frozen[current].frozenAt
            ? `Plan frozen ${new Date(frozen[current].frozenAt).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}${frozen[current].sheetName ? ` from ${frozen[current].sheetName}` : ''}${frozen[current].auto ? ' (automatically)' : ''}`
            : undefined}
          right={
            <div className="flex gap-2 items-center">
              <select className={`${inputClass} !w-auto`} value={current} onChange={(e) => setWeek(e.target.value)}>
                {weeks.map((w) => <option key={w} value={w}>Week of {weekLabel(w)}</option>)}
              </select>
              {review?.rows.length > 0 && <Button variant="ghost" className="whitespace-nowrap" onClick={exportCsv}><Download className="w-4 h-4" />Export</Button>}
              <Button variant="ghost" title="Delete this frozen week" onClick={() => remove(current)}><Trash2 className="w-4 h-4" /></Button>
            </div>
          }
        >
          <div className="px-5 py-4 space-y-4">
            {review.noActuals ? (
              <Notice tone="info">
                No production figures for this week yet{actuals ? ` — the report loaded runs to ${formatDate(actuals.lastDate)}` : ''}.
                Upload the production report once the week has run.
              </Notice>
            ) : (
              <>
                {review.partial && (
                  <Notice tone="warn">
                    Production figures run only to {formatDate(review.upTo)}, so the plan is compared up to that day.
                  </Notice>
                )}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                  <Stat label="Plan achieved" value={pct(review.adherence)}
                        hint="planned bags made on the product they were planned for"
                        tone={review.adherence >= 0.85 ? 'good' : 'warn'} />
                  <Stat label="Bags made / planned" value={`${fmt(review.actual / 1000)}k / ${fmt(review.planned / 1000)}k`}
                        hint={`${pct(review.planned ? review.actual / review.planned : null)} of the planned volume`} />
                  <Stat label="Lines made as planned" value={`${review.linesAsPlanned}/${review.linesPlanned}`}
                        hint="at least 90% of the planned bags"
                        tone={review.linesAsPlanned === review.linesPlanned ? 'good' : 'warn'} />
                  <Stat label="Made, not planned" value={review.linesUnplanned}
                        hint="products the factory ran that the plan did not have that week"
                        tone={review.linesUnplanned ? 'warn' : 'good'} />
                  <Stat label="Changeovers" value={`${review.actualSwitches} actual`}
                        hint={`${review.plannedChangeovers} planned · ${review.shortNow} product${review.shortNow === 1 ? '' : 's'} short of stock now`} />
                </div>
                <p className="text-xs text-slate-500">
                  {toExplain ? `${toExplain} line${toExplain > 1 ? 's' : ''} differ from the plan; ${explained} explained so far.` : 'Everything ran as planned.'}
                  {' '}&ldquo;Short now&rdquo; uses today&apos;s live QuickBase stock: under a week of cover, or open orders above the stock in the warehouse.
                </p>
              </>
            )}
          </div>

          {!review.noActuals && (
            <TableWrap>
              <thead className="bg-slate-50">
                <tr>
                  <Th>Status</Th><Th>Product</Th><Th>Priority</Th>
                  <Th className="text-right">Planned</Th><Th className="text-right">Made</Th><Th className="text-right">Made vs plan</Th>
                  <Th className="text-right">Cover now</Th><Th className="w-[26%]">Reason</Th>
                </tr>
              </thead>
              <tbody>
                {review.rows.map((r) => (
                  <tr key={r.sap} className="align-top">
                    <Td><span className={`inline-block whitespace-nowrap rounded border px-1.5 py-0.5 text-[11px] font-medium ${STATUS[r.status].cls}`}>{STATUS[r.status].label}</span></Td>
                    <Td>
                      <div className="font-mono font-semibold text-slate-800">{r.sap}</div>
                      <div className="text-xs text-slate-500">{r.description.slice(0, 40)}</div>
                    </Td>
                    <Td>{r.priorityAtPlan != null ? <PriorityBadge value={r.priorityAtPlan} /> : <span className="text-xs text-slate-400">—</span>}</Td>
                    <Td className="text-right tabular-nums">
                      {r.planned ? fmt(r.planned) : '—'}
                      <div className="text-[11px] text-slate-400">{r.plannedOn.map(machineName).join(', ')}</div>
                    </Td>
                    <Td className="text-right tabular-nums">
                      {r.actual ? fmt(r.actual) : '—'}
                      <div className={`text-[11px] ${r.otherMachine ? 'text-amber-700 font-medium' : 'text-slate-400'}`}>
                        {r.madeOn.map(machineName).join(', ')}{r.otherMachine ? ' (other machine)' : ''}
                      </div>
                    </Td>
                    <Td className="text-right tabular-nums">{r.pct == null ? '—' : pct(r.pct)}</Td>
                    <Td className="text-right tabular-nums">
                      {r.coverNow == null || r.coverNow >= 99 ? '—' : `${r.coverNow} wk`}
                      {r.shortNow && <div className="text-[11px] font-semibold text-red-700">short now</div>}
                    </Td>
                    <Td>
                      {r.status !== 'as_planned' && (
                        <input key={reasonKey(r.sap)} className={`${inputClass} text-xs`} placeholder="e.g. no paper, urgent order, breakdown…"
                          defaultValue={reasons[reasonKey(r.sap)] || ''} onBlur={(e) => setReason(r.sap, e.target.value.trim())} />
                      )}
                    </Td>
                  </tr>
                ))}
              </tbody>
            </TableWrap>
          )}

          {!review.noActuals && review.machines.length > 0 && (
            <div className="px-5 py-4 border-t border-slate-100">
              <div className="text-sm font-medium text-slate-700 mb-2">By machine</div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {review.machines.map((m) => (
                  <div key={m.machine} className="rounded-lg border border-slate-200 px-3 py-2 text-xs">
                    <div className="flex justify-between font-semibold text-slate-800">
                      <span>{machineName(m.machine)}</span>
                      <span className="tabular-nums">{pct(m.planned ? m.actual / m.planned : null)}</span>
                    </div>
                    <div className="text-slate-500 tabular-nums">{fmt(m.actual)} made of {fmt(m.planned)}</div>
                    <div className="text-slate-500">{m.actualSwitches} changeover{m.actualSwitches === 1 ? '' : 's'} · {m.plannedChangeovers} planned</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

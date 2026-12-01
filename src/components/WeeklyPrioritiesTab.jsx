import React, { useMemo, useState } from 'react';
import { ListOrdered, ArrowUp, ArrowDown, X, Plus, Trash2, Mail, BarChart3 } from 'lucide-react';
import { Card, Button, Notice, fmt, inputClass } from './ui.jsx';
import { parsePriorityEmail, runOrderCount } from '../lib/runOrder.js';
import { machineTogglePatch } from '../lib/master.js';

const PLACEHOLDER = `MC-2
Currently running SAP 37585 (SAC PAPIER KRAFT MANDARINE) : 2772 Crt
Followed by SAP 35426 (NATURALIA) : 1416 Crt

MC-5
Currently running SAP 35778 (Burger King) : 4000 cartons
Followed by SAP 33441 (MP LAD home delivery) : 2500 Crt`;

/**
 * The weekly run order from the Tuesday priority meeting. Paste the email,
 * check what was read, adjust by hand, then re-plan.
 */
export default function WeeklyPrioritiesTab({ runOrder, onChange, machines, skus, orders, onSkuChange, onGoPlan }) {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);

  const skuBy = useMemo(() => new Map(skus.map((s) => [String(s.sap_code), s])), [skus]);
  const orderBy = useMemo(() => new Map(orders.map((o) => [String(o.sap_code), o])), [orders]);
  const lists = runOrder?.machines || {};
  const total = runOrderCount(runOrder);

  const commit = (nextMachines) => onChange({ updatedAt: new Date().toISOString(), machines: nextMachines });
  const setList = (id, list) => {
    const next = { ...lists, [id]: list };
    if (!list.length) delete next[id];
    commit(next);
  };

  const readEmail = () => {
    const parsed = parsePriorityEmail(text, machines.map((m) => m.id));
    const count = Object.values(parsed.machines).reduce((n, l) => n + l.length, 0);
    setResult({ count, machineCount: Object.keys(parsed.machines).length, skipped: parsed.skipped });
    if (count) { commit(parsed.machines); setText(''); }
  };

  return (
    <div className="space-y-5">
      <Card
        title="Weekly Priorities"
        subtitle="What each machine runs now and what follows, as agreed in the weekly priority meeting. These jobs go first on their machine, in this order; the rest of the forecast fills the time after."
        right={total > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 whitespace-nowrap">
              {total} job{total > 1 ? 's' : ''} · updated {new Date(runOrder.updatedAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}
            </span>
            <Button variant="danger" onClick={() => { commit({}); setResult(null); }} title="Remove the whole run order">
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        )}
      >
        <div className="p-5 space-y-3">
          <label className="block text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />Paste the priority email</span>
          </label>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={8} placeholder={PLACEHOLDER}
            className={`${inputClass} font-mono text-xs leading-relaxed`} />
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={readEmail} disabled={!text.trim()}>
              <ListOrdered className="w-4 h-4" />{total ? 'Read email and replace the run order' : 'Read email'}
            </Button>
            <span className="text-xs text-slate-400">
              Each machine heading (MC-1, MC NL-2, MC SH-B…) starts a list. Every SAP code under it is queued in the order written, with its cartons if given.
            </span>
          </div>
          {result && (
            <Notice tone={result.count ? 'good' : 'warn'}>
              {result.count
                ? <>Read {result.count} job{result.count > 1 ? 's' : ''} across {result.machineCount} machine{result.machineCount > 1 ? 's' : ''}. Check them below, then re-plan.</>
                : <>No machine headings with SAP codes were found. Each list needs a line naming the machine, such as <strong>MC-2</strong>, above its SAP codes.</>}
              {result.skipped.length > 0 && (
                <div className="mt-1.5 text-xs">Not under any machine, so ignored: {result.skipped.map((s, i) => <code key={i} className="block">{s}</code>)}</div>
              )}
            </Notice>
          )}
        </div>
      </Card>

      <Card title="Run order by machine"
            subtitle="Leave cartons empty to keep running until that product's forecast is met. Edit, reorder or add jobs here."
            right={total > 0 && <Button onClick={onGoPlan}><BarChart3 className="w-4 h-4" />Go to Planning</Button>}>
        <datalist id="run-order-skus">
          {skus.map((s) => <option key={s.sap_code} value={s.sap_code}>{s.description}</option>)}
        </datalist>
        <div className="divide-y divide-slate-100">
          {machines.map((machine) => (
            <MachineList key={machine.id} machine={machine} machines={machines} list={lists[machine.id] || []}
              skuBy={skuBy} orderBy={orderBy} onList={(l) => setList(machine.id, l)} onSkuChange={onSkuChange} />
          ))}
        </div>
      </Card>
    </div>
  );
}

function MachineList({ machine, machines, list, skuBy, orderBy, onList, onSkuChange }) {
  const update = (i, patch) => onList(list.map((e, j) => (j === i ? { ...e, ...patch } : e)));
  const move = (i, d) => {
    const next = [...list];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onList(next);
  };

  return (
    <div className="px-5 py-3 flex gap-4">
      <div className="w-28 flex-shrink-0 pt-1.5">
        <div className="font-semibold text-slate-800 text-sm">{machine.id}</div>
        <div className="text-[11px] text-slate-400">{machine.category}</div>
        {machine.status !== 'active' && <div className="text-[11px] text-red-500">not active</div>}
      </div>
      <div className="flex-1 space-y-1.5">
        {!list.length && <div className="text-xs text-slate-400 pt-2">No run order. The planner fills this machine from the forecast.</div>}
        {list.map((e, i) => {
          const sku = skuBy.get(String(e.sap_code));
          const order = orderBy.get(String(e.sap_code));
          const bpc = sku?.bags_per_carton || order?.bags_per_carton || 250;
          const listed = order?.compatible_machines || sku?.compatible_machines || [];
          const mismatch = sku && listed.length && !listed.includes(machine.id);
          return (
            <div key={i} className="flex flex-wrap items-center gap-2 text-sm">
              <span className={`w-12 text-[11px] font-semibold uppercase tracking-wide ${i === 0 ? 'text-emerald-600' : 'text-slate-400'}`}>
                {i === 0 ? 'Now' : `Then ${i}`}
              </span>
              <input list="run-order-skus" value={e.sap_code} inputMode="numeric"
                onChange={(ev) => update(i, { sap_code: ev.target.value.replace(/\D/g, '').slice(0, 6) })}
                className="w-24 px-2 py-1 font-mono text-sm border border-slate-200 rounded-md focus:outline-none focus:border-blue-500" />
              <span className="w-64 truncate text-slate-600" title={sku?.description}>
                {sku?.description || order?.description || <span className="text-amber-600">Not in the product master</span>}
              </span>
              <input value={e.cartons ?? ''} inputMode="numeric" placeholder="rest of forecast"
                onChange={(ev) => { const v = ev.target.value.replace(/\D/g, ''); update(i, { cartons: v ? Number(v) : null }); }}
                className="w-32 px-2 py-1 text-sm text-right tabular-nums border border-slate-200 rounded-md focus:outline-none focus:border-blue-500" />
              <span className="w-36 whitespace-nowrap text-xs text-slate-400 tabular-nums">
                {e.cartons ? `ctn · ${fmt(e.cartons * bpc)} bags` : 'ctn'}
              </span>
              <div className="flex items-center gap-0.5">
                <IconBtn title="Move up" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp className="w-3.5 h-3.5" /></IconBtn>
                <IconBtn title="Move down" disabled={i === list.length - 1} onClick={() => move(i, 1)}><ArrowDown className="w-3.5 h-3.5" /></IconBtn>
                <IconBtn title="Remove" onClick={() => onList(list.filter((_, j) => j !== i))}><X className="w-3.5 h-3.5" /></IconBtn>
              </div>
              {!order && e.sap_code && (
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600"
                      title="Planned from the cartons given here. Without cartons it cannot be sized.">
                  not on the forecast sheet{!e.cartons && ' — add cartons'}
                </span>
              )}
              {mismatch && (
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800">
                  {machine.id} is not one of its machines ({listed.join(', ')})
                  <button className="ml-1.5 underline font-medium"
                          onClick={() => onSkuChange(e.sap_code, machineTogglePatch(sku, machine.id, machines))}>
                    allow on {machine.id}
                  </button>
                </span>
              )}
              {e.note && <span className="text-[11px] text-slate-400 italic">{e.note}</span>}
            </div>
          );
        })}
        <button onClick={() => onList([...list, { sap_code: '', cartons: null, note: '' }])}
                className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 pt-0.5">
          <Plus className="w-3.5 h-3.5" />Add job
        </button>
      </div>
    </div>
  );
}

const IconBtn = ({ children, ...rest }) => (
  <button className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent" {...rest}>
    {children}
  </button>
);

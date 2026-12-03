import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ClipboardList, ArrowUpDown, RotateCcw, ChevronDown, Pencil, Download } from 'lucide-react';
import { Card, Empty, TableWrap, Th, Td, Button, Notice, fmt } from './ui.jsx';
import { downloadCsv } from '../lib/storage.js';
import { PRIORITY_LEVELS, priorityMeta } from '../lib/priority.js';
import { machineTogglePatch } from '../lib/master.js';

const coverTone = (c) =>
  c < 1 ? 'text-red-600 font-semibold'
  : c < 2 ? 'text-amber-600 font-medium'
  : 'text-slate-600';

export default function OrdersTab({ orders, sourceName, machines, skus, basis, onBasis, changes, onPriority, onResetPriorities, onSkuChange }) {
  const editedSkus = useMemo(
    () => new Set(skus.filter((s) => s.edited).map((s) => String(s.sap_code))),
    [skus],
  );
  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState('all');
  const [sort, setSort] = useState({ key: 'priority', dir: 1 });

  const rows = useMemo(() => {
    let list = orders;
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((o) => o.sap_code.includes(q) || o.description.toLowerCase().includes(q));
    }
    if (priority !== 'all') list = list.filter((o) => o.priority === Number(priority));

    return [...list].sort((a, b) => {
      const { key, dir } = sort;
      const av = a[key], bv = b[key];
      if (typeof av === 'string') return dir * av.localeCompare(bv);
      return dir * ((av ?? 0) - (bv ?? 0));
    });
  }, [orders, query, priority, sort]);

  const toggle = (key) => setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }));
  const SortTh = ({ k, children, className }) => (
    <Th className={`cursor-pointer select-none hover:text-slate-800 ${className || ''}`} onClick={() => toggle(k)}>
      <span className="inline-flex items-center gap-1">{children}<ArrowUpDown className="w-3 h-3 opacity-40" /></span>
    </Th>
  );

  if (!orders.length) {
    return <Card><Empty icon={ClipboardList} title="No orders yet">
      Upload the forecast sheet on the Import tab and the extracted orders appear here.
    </Empty></Card>;
  }

  const totalBags = orders.reduce((a, o) => a + o.total_bags_required, 0);
  const netBags = orders.reduce((a, o) => a + o.net_bags_required, 0);
  const critical = orders.filter((o) => o.cover_weeks < 1).length;
  const overridden = orders.filter((o) => o.priority_source === 'manual');
  const hasMonths = orders.some((o) => o.month_count);
  const openOver = orders.filter((o) => o.open_orders_exceed_sheet);

  return (
    <div className="space-y-5">
    <Card
      title={`Orders — ${orders.length} lines`}
      subtitle={`${sourceName ? `From ${sourceName}. ` : ''}${fmt(totalBags)} bags demanded, ${fmt(netBags)} still to make after stock on hand.${critical ? ` ${critical} below one week of cover.` : ''}`}
      right={
        <div className="flex items-center gap-2">
          {overridden.length > 0 && (
            <Button variant="ghost" onClick={onResetPriorities} title="Put every priority back to the sheet's value, or the automatic one when the sheet has none">
              <RotateCcw className="w-4 h-4" />Reset {overridden.length}
            </Button>
          )}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-2.5 top-2.5 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="SAP code or name"
              className="pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-lg w-56 focus:outline-none focus:border-blue-500" />
          </div>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}
            className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-blue-500">
            <option value="all">All priorities</option>
            {[1, 2, 3, 4, 5].map((p) => <option key={p} value={p}>Priority {p}</option>)}
          </select>
        </div>
      }
    >
      {hasMonths && (
        <div className="px-5 pt-4 flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-slate-600">Plan demand from</span>
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
            {[['sheet', 'The sheet\u2019s months'], ['estimate', 'Tool estimate']].map(([id, label]) => (
              <button key={id} onClick={() => onBasis(id)}
                className={`px-3 py-1 text-xs font-medium rounded-md ${basis === id ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-800'}`}>
                {label}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-slate-400 max-w-2xl">
            Tool estimate per month = average of the sheet&rsquo;s Monthly Forecast and what actually shipped over the last 3 months (live from QuickBase),
            never below the open customer orders in QuickBase. MTO lines keep the sheet&rsquo;s months. Re-plan after switching.
          </span>
        </div>
      )}

      {openOver.length > 0 && (
        <div className="px-5 pt-3">
          <Notice tone="warn">
            Open customer orders not yet shipped (QuickBase: open sales orders plus open deliveries) are more than the whole
            forecast for {openOver.length} line{openOver.length > 1 ? 's' : ''}:{' '}
            {openOver.map((o) => `${o.sap_code} (${fmt(o.open_orders_cartons)} ctn on order vs ${fmt(o.sheet_monthly_cartons * o.month_count)} ctn forecast)`).join(', ')}.
            Either the forecast is too low, or those orders are already covered by stock.
            {basis === 'sheet' ? ' Switch to Tool estimate to plan at least the open orders, or update the sheet.' : ' The tool estimate plans at least the open orders.'}
          </Notice>
        </div>
      )}

      {overridden.length > 0 && (
        <div className="px-5 pt-4">
          <Notice tone="info">
            {overridden.length} priorit{overridden.length === 1 ? 'y has' : 'ies have'} been changed by hand
            ({overridden.map((o) => o.sap_code).join(', ')}). Go to the Planning tab and press Re-plan
            for the schedule to follow the new order.
          </Notice>
        </div>
      )}

      <TableWrap>
        <thead className="bg-slate-50">
          <tr>
            <SortTh k="sap_code">SAP</SortTh>
            <SortTh k="priority">Priority</SortTh>
            <Th>Product</Th>
            <Th>Machines</Th>
            <SortTh k="roll_width_mm" className="text-right">Width</SortTh>
            {hasMonths ? (
              <>
                <SortTh k="sheet_monthly_cartons" className={`text-right ${basis === 'sheet' ? 'text-slate-900' : ''}`}>Sheet /mo</SortTh>
                <SortTh k="last_3_months_monthly_cartons" className="text-right">Shipped /mo</SortTh>
                <SortTh k="estimate_monthly_cartons" className={`text-right ${basis === 'estimate' ? 'text-slate-900' : ''}`}>Estimate /mo</SortTh>
                <SortTh k="open_orders_cartons" className="text-right">Open orders</SortTh>
              </>
            ) : <SortTh k="monthly_requirement_cartons" className="text-right">Monthly</SortTh>}
            <SortTh k="stock_cartons" className="text-right">Stock</SortTh>
            <SortTh k="cover_weeks" className="text-right">Cover</SortTh>
            <SortTh k="total_bags_required" className="text-right">Bags needed</SortTh>
            <SortTh k="net_bags_required" className="text-right">To make</SortTh>
          </tr>
        </thead>
        <tbody>
          {rows.map((o) => (
            <tr key={o.sap_code} className="hover:bg-slate-50">
              <Td className="font-mono text-xs">{o.sap_code}</Td>
              <Td>
                <PriorityCell order={o} onChange={(p) => onPriority(o.sap_code, p)} />
              </Td>
              <Td className="max-w-[22rem] truncate" title={o.description}>{o.description}</Td>
              <Td className="text-xs">
                <MachinesCell order={o} machines={machines} edited={editedSkus.has(String(o.sap_code))}
                  onChange={(machineId) => onSkuChange(o.sap_code, machineTogglePatch(o, machineId, machines))}
                  onReset={() => onSkuChange(o.sap_code, null)} />
              </Td>
              <Td className="text-right tabular-nums">{o.roll_width_mm ? `${o.roll_width_mm}mm` : '—'}</Td>
              {hasMonths ? (
                <>
                  <Td className={`text-right tabular-nums ${basis === 'sheet' ? 'font-medium' : 'text-slate-400'}`}>{fmt(o.sheet_monthly_cartons)}</Td>
                  <Td className="text-right tabular-nums text-slate-500" title="Average per month actually shipped over the last 3 months (QuickBase 3MTotQty ÷ 3)">
                    {o.last_3_months_monthly_cartons == null ? '—' : fmt(o.last_3_months_monthly_cartons)}
                  </Td>
                  <Td className={`text-right tabular-nums ${basis === 'estimate' ? 'font-medium' : 'text-slate-400'}`}
                      title={o.forecast_mto ? 'Make to order — planned from the sheet\u2019s months' : `Forecast ${o.forecast_monthly_cartons ?? '—'}, shipped ${o.last_3_months_monthly_cartons ?? o.sheet_past3_avg_cartons ?? '—'} per month`}>
                    {o.forecast_mto ? <span className="text-[10px] text-slate-400">MTO</span> : o.estimate_monthly_cartons == null ? '—' : fmt(o.estimate_monthly_cartons)}
                  </Td>
                  <Td className={`text-right tabular-nums ${o.open_orders_exceed_sheet ? 'text-red-600 font-semibold' : 'text-slate-500'}`}
                      title="Open sales orders plus open deliveries, live from QuickBase">
                    {o.open_orders_cartons == null ? '—' : fmt(o.open_orders_cartons)}
                  </Td>
                </>
              ) : <Td className="text-right tabular-nums">{fmt(o.monthly_requirement_cartons)}</Td>}
              <Td className="text-right tabular-nums" title={o.stock_source === 'quickbase' ? 'Free stock in cartons, live from QuickBase Plant 9000' : o.stock_unknown ? 'Not found in QuickBase — treated as zero' : 'From the sheet'}>
                {fmt(o.stock_cartons)}
                {o.stock_source === 'quickbase' && <span className="ml-1 text-[9px] font-semibold text-emerald-600 align-middle">QB</span>}
              </Td>
              <Td className={`text-right tabular-nums ${coverTone(o.cover_weeks)}`}>
                {o.cover_weeks >= 99 ? '—' : `${o.cover_weeks}w`}
              </Td>
              <Td className="text-right tabular-nums">{fmt(o.total_bags_required)}</Td>
              <Td className="text-right tabular-nums font-medium">{fmt(o.net_bags_required)}</Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      {!rows.length && <p className="text-center text-sm text-slate-500 py-8">Nothing matches that filter.</p>}
    </Card>
    {changes && <ForecastChanges changes={changes} />}
    </div>
  );
}

/** What moved since the previous sheet, ready to send to the commercial team. */
function ForecastChanges({ changes }) {
  const { rows, previousName, previousAt, totalBefore, totalAfter } = changes;
  const label = { new: 'New line', dropped: 'Dropped', up: 'Up', down: 'Down' };
  const tone = { new: 'text-blue-700 bg-blue-50', dropped: 'text-slate-600 bg-slate-100', up: 'text-amber-800 bg-amber-50', down: 'text-red-700 bg-red-50' };
  const exportRows = () => downloadCsv([
    ['SAP Code', 'Product', 'Change', 'Previous cartons / month', 'New cartons / month', 'Change %'],
    ...rows.map((r) => [r.sap_code, r.description, label[r.change], r.before ?? '', r.after ?? '', r.pct ?? '']),
  ], 'forecast-changes.csv');

  return (
    <Card
      title={`Forecast changes since the last sheet — ${rows.length} line${rows.length === 1 ? '' : 's'}`}
      subtitle={`Compared with ${previousName || 'the previous sheet'}, loaded ${new Date(previousAt).toLocaleDateString('en-GB', { dateStyle: 'medium' })}. Per month, so sheets covering different months still compare. Total ${fmt(totalBefore)} → ${fmt(totalAfter)} cartons a month. Shown: new and dropped lines, and changes of at least 25% and 100 cartons a month.`}
      right={rows.length > 0 && <Button variant="ghost" onClick={exportRows}><Download className="w-4 h-4" />Export</Button>}
    >
      {rows.length ? (
        <TableWrap>
          <thead className="bg-slate-50">
            <tr><Th>SAP</Th><Th>Product</Th><Th>Change</Th><Th className="text-right">Before /mo</Th><Th className="text-right">Now /mo</Th><Th className="text-right">%</Th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.sap_code}>
                <Td className="font-mono text-xs">{r.sap_code}</Td>
                <Td className="max-w-[24rem] truncate">{r.description}</Td>
                <Td><span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded ${tone[r.change]}`}>{label[r.change]}</span></Td>
                <Td className="text-right tabular-nums">{r.before == null ? '—' : fmt(r.before)}</Td>
                <Td className="text-right tabular-nums">{r.after == null ? '—' : fmt(r.after)}</Td>
                <Td className="text-right tabular-nums">{r.pct == null ? '' : `${r.pct > 0 ? '+' : ''}${r.pct}%`}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      ) : <p className="px-5 py-6 text-sm text-slate-500">No big changes — every line is within 25% or 100 cartons a month of the previous sheet.</p>}
    </Card>
  );
}

/**
 * Priority straight from the sheet, unless someone knows better. Changing it
 * here is what re-orders the queue on the next plan, so it stays visible in the
 * table rather than hidden behind a dialog.
 */
function PriorityCell({ order, onChange }) {
  const manual = order.priority_source === 'manual';
  const meta = priorityMeta(order.priority);
  return (
    <div className="flex items-center gap-1.5">
      <div className="relative inline-flex">
        <select
          value={order.priority}
          onChange={(e) => onChange(Number(e.target.value))}
          title={`${meta.value} — ${meta.name}: ${meta.blurb}\nChange this to move the order up or down the queue.`}
          className={`appearance-none cursor-pointer rounded pl-2 pr-6 py-0.5 text-xs font-semibold border-0 focus:outline-none focus:ring-2 focus:ring-blue-400 ${meta.badge}`}
        >
          {PRIORITY_LEVELS.map((p) => (
            <option key={p.value} value={p.value} className="bg-white text-slate-800">{p.value} {p.name}</option>
          ))}
        </select>
        <ChevronDown className="w-3 h-3 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-70" />
      </div>
      {manual && (
        <span className="text-[10px] font-medium text-blue-600"
              title={order.priority_from_sheet ? `The sheet said ${order.priority_original}. Changed by hand.` : 'Set by hand. Reset to go back to the automatic priority.'}>
          edited
        </span>
      )}
      {order.priority_source === 'auto' && (
        <span className="text-[10px] text-slate-400 cursor-help" title={`Set automatically: ${order.priority_reason}`}>auto</span>
      )}
    </div>
  );
}

/**
 * The machines an SAP code may run on, editable in place. Ticking a machine
 * here is the same edit as on the Machines tab — saved in this browser and
 * used by the next plan.
 */
function MachinesCell({ order, machines, edited, onChange, onReset }) {
  const [open, setOpen] = useState(null);
  const button = useRef(null);
  const panel = useRef(null);
  const list = order.compatible_machines || [];

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => {
      if (!panel.current?.contains(e.target) && !button.current?.contains(e.target)) setOpen(null);
    };
    const shut = () => setOpen(null);
    document.addEventListener('mousedown', close);
    window.addEventListener('scroll', shut, true);
    return () => { document.removeEventListener('mousedown', close); window.removeEventListener('scroll', shut, true); };
  }, [open]);

  const toggleOpen = () => {
    if (open) return setOpen(null);
    const r = button.current.getBoundingClientRect();
    const below = window.innerHeight - r.bottom > 180;
    setOpen({ left: Math.min(r.left, window.innerWidth - 300), top: below ? r.bottom + 4 : undefined, bottom: below ? undefined : window.innerHeight - r.top + 4 });
  };

  return (
    <>
      <button ref={button} onClick={toggleOpen}
        title="Change which machines can run this SAP code"
        className="group inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 -mx-1.5 text-left hover:bg-blue-50">
        {list.length
          ? <span className="text-slate-500 group-hover:text-slate-800">{list.join(', ')}</span>
          : <span className="text-red-600 font-medium">none — add a machine</span>}
        {edited && <span className="text-[10px] font-medium text-blue-600">edited</span>}
        <Pencil className="w-3 h-3 text-slate-300 group-hover:text-blue-600" />
      </button>
      {open && (
        <div ref={panel} style={{ position: 'fixed', left: open.left, top: open.top, bottom: open.bottom }}
             className="z-40 w-[18rem] rounded-lg border border-slate-200 bg-white shadow-lg p-3">
          <div className="text-xs font-medium text-slate-700">Machines for {order.sap_code}</div>
          <div className="text-[11px] text-slate-400 mb-2">Click to allow or remove. Re-plan to apply.</div>
          <div className="flex flex-wrap gap-1">
            {machines.map((m) => {
              const on = list.includes(m.id);
              return (
                <button key={m.id} onClick={() => onChange(m.id)}
                  className={`px-1.5 py-0.5 rounded border text-[11px] font-medium ${on
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white border-slate-200 text-slate-400 hover:border-slate-400 hover:text-slate-700'}`}>
                  {m.id}
                </button>
              );
            })}
          </div>
          {edited && (
            <button onClick={() => { onReset(); setOpen(null); }}
              className="mt-2 inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-red-600">
              <RotateCcw className="w-3 h-3" />Put back the built-in machines
            </button>
          )}
        </div>
      )}
    </>
  );
}

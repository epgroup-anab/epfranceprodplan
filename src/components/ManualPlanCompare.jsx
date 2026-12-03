import React, { useMemo, useRef, useState } from 'react';
import { GitCompare, Upload, Download, X } from 'lucide-react';
import { Card, Button, Notice, TableWrap, Th, Td, inputClass } from './ui.jsx';
import { load, save, clear, downloadCsv } from '../lib/storage.js';
import { parseManualPlanFile, compareWithManual } from '../lib/manualPlan.js';
import { formatDate } from '../engine/capacity.js';

const reasonKey = (r) => `${r.week}|${r.machine}|${r.appOnly.join(',')}|${r.manualOnly.join(',')}`;

/**
 * Upload the factory's weekly planning workbook and list every machine-week
 * where it differs from the app's plan, with a reason for each. The reasons
 * are what teach the planner the rules that are not written down yet.
 */
export default function ManualPlanCompare({ plan, orders, machines, skus }) {
  const [manual, setManual] = useState(() => load('pps_manual_plan', null));
  const [reasons, setReasons] = useState(() => load('pps_discrepancy_reasons', {}));
  const [error, setError] = useState(null);
  const input = useRef(null);

  const result = useMemo(() => compareWithManual(plan, manual, orders), [plan, manual, orders]);
  const names = useMemo(() => {
    const by = new Map(skus.map((s) => [String(s.sap_code), s.description]));
    for (const o of orders) by.set(String(o.sap_code), o.description);
    return by;
  }, [skus, orders]);
  const name = (sap) => names.get(sap) || '';
  const machineName = (id) => machines.find((m) => m.id === id)?.name || id;

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError(null);
    try {
      const parsed = await parseManualPlanFile(file, machines.map((m) => m.id));
      setManual(parsed); save('pps_manual_plan', parsed);
    } catch (err) { setError(err.message); }
  };

  const setReason = (key, text) => {
    const next = { ...reasons, [key]: text };
    if (!text) delete next[key];
    setReasons(next); save('pps_discrepancy_reasons', next);
  };

  const exportRows = () => downloadCsv([
    ['Week starting', 'Machine', 'In the app plan only', 'In the factory plan only', 'Not on the forecast sheet', 'Reason'],
    ...result.rows.map((r) => [
      r.week, machineName(r.machine),
      r.appOnly.map((c) => `${c} ${name(c)}`).join('; '),
      r.manualOnly.map((c) => `${c} ${name(c)}`).join('; '),
      r.notOnSheet.join('; '),
      reasons[reasonKey(r)] || '',
    ]),
  ], 'plan-differences.csv');

  const codes = (list, tone, notOnSheet = []) => list.length ? (
    <div className="space-y-0.5">
      {list.map((c) => (
        <div key={c} className="text-xs">
          <span className={`font-mono font-semibold ${tone}`}>{c}</span>{' '}
          <span className="text-slate-500">{name(c).slice(0, 34)}</span>
          {notOnSheet.includes(c) && <span className="ml-1 text-[10px] font-semibold px-1 rounded bg-red-50 text-red-700">not on the forecast</span>}
        </div>
      ))}
    </div>
  ) : <span className="text-xs text-slate-400">—</span>;

  const explained = result ? result.rows.filter((r) => reasons[reasonKey(r)]).length : 0;

  return (
    <Card
      title="Compare with the factory's plan"
      subtitle="Upload the weekly planning workbook (machines down the side, one column per day). Every machine-week where the two plans run different products is listed, so the reason can be noted and the planner improved. Weeks the factory has not planned yet are skipped."
      right={
        <div className="flex gap-2">
          {manual && <Button variant="ghost" className="whitespace-nowrap" onClick={() => { setManual(null); clear('pps_manual_plan'); }}><X className="w-4 h-4" />Remove</Button>}
          {result?.rows.length > 0 && <Button variant="ghost" className="whitespace-nowrap" onClick={exportRows}><Download className="w-4 h-4" />Export with reasons</Button>}
          <Button variant="ghost" className="whitespace-nowrap" onClick={() => input.current?.click()}><Upload className="w-4 h-4" />{manual ? 'Upload newer' : 'Upload plan'}</Button>
          <input ref={input} type="file" accept=".xlsx,.xls,.xlsm" className="hidden" onChange={onFile} />
        </div>
      }
    >
      <div className="px-5 py-4 space-y-3">
        {error && <Notice tone="error">{error}</Notice>}
        {!manual && !error && <p className="text-sm text-slate-500 flex items-center gap-2"><GitCompare className="w-4 h-4" />No factory plan uploaded yet.</p>}
        {manual && result && (
          <>
            <p className="text-sm text-slate-700">
              <strong>{manual.name}</strong> — on <strong>{result.percent}%</strong> of the {result.compared} machine-days both plans cover, they run at least one of the same products.{' '}
              {result.rows.length ? `${result.rows.length} machine-week${result.rows.length > 1 ? 's' : ''} differ; ${explained} explained so far.` : 'No differences.'}
            </p>
            {!result.compared && <Notice tone="warn">The factory plan has no days inside this plan's weeks ({formatDate(plan.startWeek)} onwards). Upload a more recent one.</Notice>}
          </>
        )}
      </div>
      {result?.rows.length > 0 && (
        <TableWrap>
          <thead className="bg-slate-50">
            <tr><Th>Week of</Th><Th>Machine</Th><Th>App plan only</Th><Th>Factory plan only</Th><Th className="w-[30%]">Reason</Th></tr>
          </thead>
          <tbody>
            {result.rows.map((r) => {
              const key = reasonKey(r);
              return (
                <tr key={key} className="align-top">
                  <Td className="whitespace-nowrap">{formatDate(r.week)}</Td>
                  <Td className="whitespace-nowrap font-medium">{machineName(r.machine)}</Td>
                  <Td>{codes(r.appOnly, 'text-blue-700')}</Td>
                  <Td>{codes(r.manualOnly, 'text-amber-800', r.notOnSheet)}</Td>
                  <Td>
                    <input className={`${inputClass} text-xs`} placeholder="e.g. no paper, customer pick-up, machine quality…"
                      defaultValue={reasons[key] || ''} onBlur={(e) => setReason(key, e.target.value.trim())} />
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </TableWrap>
      )}
    </Card>
  );
}

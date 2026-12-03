import * as XLSX from 'xlsx';
import { machineFromText } from './runOrder.js';
import { addDays, weekStartOf } from '../engine/capacity.js';

/**
 * The factory's own weekly planning workbook ("MACHINE WISE WEEKLY PLANNING"):
 * one row per machine, one column per day, each cell naming the SAP code(s)
 * that run that day. Read into { machines: { 'MC-2': { '2026-12-01': ['37382'] } } }.
 */

const toIso = (v) => {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  if (typeof v === 'number' && v > 40000 && v < 60000) {
    return new Date(Date.UTC(1899, 11, 30) + v * 86400000).toISOString().slice(0, 10);
  }
  return null;
};

export function parseManualPlanGrid(grid, machineIds = []) {
  const known = new Set(machineIds);
  let dateRow = -1;
  for (let r = 0; r < Math.min(grid.length, 15); r++) {
    if ((grid[r] || []).filter((v) => toIso(v)).length >= 5) { dateRow = r; break; }
  }
  if (dateRow === -1) throw new Error('No row of dates found. Expected the weekly planning sheet: machines down the side, one column per day.');
  const dates = (grid[dateRow] || []).map(toIso);

  const machines = {};
  for (let r = dateRow + 1; r < grid.length; r++) {
    const row = grid[r] || [];
    const labelCell = row.slice(0, 4).find((v) => typeof v === 'string' && machineFromText(v));
    const id = labelCell ? machineFromText(labelCell) : null;
    if (!id || (known.size && !known.has(id))) continue;
    const days = machines[id] ||= {};
    row.forEach((cell, c) => {
      const date = dates[c];
      if (!date) return;
      const codes = [...new Set([...String(cell ?? '').matchAll(/\b(3\d{4})\b/g)].map((m) => m[1]))];
      if (codes.length) days[date] = codes;
    });
  }
  if (!Object.keys(machines).length) throw new Error('No machine rows found (MC GM-1, MC NL-2, MC SH-B…).');
  const all = Object.values(machines).flatMap((d) => Object.keys(d)).sort();
  return { machines, firstDate: all[0], lastDate: all[all.length - 1] };
}

export async function parseManualPlanFile(file, machineIds) {
  const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' });
  const grid = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: '' });
  return { ...parseManualPlanGrid(grid, machineIds), name: file.name, loadedAt: new Date().toISOString() };
}

/**
 * Where the app's plan and the factory's plan disagree, machine by machine and
 * week by week. Only weeks the factory has actually planned for a machine are
 * compared — a blank week there means "not planned yet", not "idle".
 */
export function compareWithManual(plan, manual, orders = []) {
  if (!plan || !manual) return null;
  const onSheet = new Set(orders.map((o) => String(o.sap_code)));
  const appDays = {};
  for (const s of plan.slots) {
    if (s.type !== 'production') continue;
    const day = ((appDays[s.machine_id] ||= {})[s.date] ||= new Set());
    day.add(String(s.sap_code));
  }
  const planEnd = addDays(plan.startWeek, Math.max(plan.weeks, 1) * 7 - 1);

  let agree = 0, compared = 0;
  const rows = [];
  for (const [machine, days] of Object.entries(manual.machines)) {
    const weeks = {};
    for (const [date, codes] of Object.entries(days)) {
      if (date < plan.startWeek || date > planEnd) continue;
      const app = appDays[machine]?.[date] || new Set();
      compared++;
      if (codes.some((c) => app.has(c))) agree++;
      const wk = (weeks[weekStartOf(`${date}T12:00:00`)] ||= { manual: new Set(), app: new Set() });
      codes.forEach((c) => wk.manual.add(c));
    }
    for (const [week, wk] of Object.entries(weeks)) {
      for (let i = 0; i < 7; i++) (appDays[machine]?.[addDays(week, i)] || []).forEach((c) => wk.app.add(c));
      const appOnly = [...wk.app].filter((c) => !wk.manual.has(c));
      const manualOnly = [...wk.manual].filter((c) => !wk.app.has(c));
      if (appOnly.length || manualOnly.length) {
        rows.push({ machine, week, appOnly, manualOnly, notOnSheet: manualOnly.filter((c) => !onSheet.has(c)) });
      }
    }
  }
  rows.sort((a, b) => a.week.localeCompare(b.week) || a.machine.localeCompare(b.machine, undefined, { numeric: true }));
  return { agree, compared, percent: compared ? Math.round((agree / compared) * 100) : 0, rows };
}

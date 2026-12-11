import * as XLSX from 'xlsx';
import { machineFromText } from './runOrder.js';

/**
 * What the factory actually produced, per day, machine and SAP code, read from
 * either of the files the factory keeps:
 *   - the machine-wise production reporting master file: one sheet per
 *     machine, one row per day and product, "TOTAL PRODCUTIONS THIS DAY- PCS"
 *   - the "MC SAP DAILY OUTPUTS" pivot: SAP code and machine down the side,
 *     one column per day
 * Both become { 'YYYY-MM-DD|MC-2|37382': bags }.
 */

const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

export const outputKey = (date, machine, sap) => `${date}|${machine}|${sap}`;

function toIso(v) {
  if (v instanceof Date && !Number.isNaN(v.getTime())) {
    return new Date(Date.UTC(v.getFullYear(), v.getMonth(), v.getDate())).toISOString().slice(0, 10);
  }
  if (typeof v === 'number' && v > 40000 && v < 60000) {
    return new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 86400000).toISOString().slice(0, 10);
  }
  const m = String(v ?? '').trim().match(/^(\d{1,2})[-/ ]([A-Za-z]{3})[A-Za-z]*[-/ ](\d{4})$/);
  if (m && MONTHS[m[2].toLowerCase()] != null) {
    return new Date(Date.UTC(Number(m[3]), MONTHS[m[2].toLowerCase()], Number(m[1]))).toISOString().slice(0, 10);
  }
  return null;
}

const toNumber = (v) => {
  if (typeof v === 'number') return v;
  const n = Number(String(v ?? '').replace(/[\s,\u202f]/g, ''));
  return Number.isFinite(n) ? n : 0;
};

const sapOf = (v) => String(v ?? '').match(/\b(3\d{4})\b/)?.[1] || null;

const header = (v) => String(v ?? '').replace(/\s+/g, ' ').trim().toUpperCase();

/** One sheet per machine: DATE, PRODUCT SAP CODE, …, TOTAL PRODCUTIONS THIS DAY- PCS. */
function readMachineSheet(grid, machine, out) {
  for (let r = 0; r < Math.min(grid.length, 10); r++) {
    const row = (grid[r] || []).map(header);
    const dateCol = row.findIndex((h) => h === 'DATE');
    const sapCol = row.findIndex((h) => h.includes('SAP CODE'));
    const totalCol = row.findIndex((h) => h.includes('TOTAL') && h.includes('DAY') && h.includes('PCS'));
    if (dateCol === -1 || sapCol === -1 || totalCol === -1) continue;
    let n = 0;
    for (const line of grid.slice(r + 1)) {
      const date = toIso(line[dateCol]);
      const sap = sapOf(line[sapCol]);
      const bags = toNumber(line[totalCol]);
      if (!date || !sap || bags <= 0) continue;
      const k = outputKey(date, machine, sap);
      out[k] = (out[k] || 0) + bags;
      n++;
    }
    return n;
  }
  return 0;
}

/** Pivot: SAP code and machine down the side, a row of dates across the top. */
function readPivot(grid, out) {
  let headRow = -1;
  for (let r = 0; r < Math.min(grid.length, 15); r++) {
    const row = (grid[r] || []).map(header);
    if (row.some((h) => h.includes('SAP')) && row.some((h) => h.includes('MACHINE'))) { headRow = r; break; }
  }
  if (headRow === -1) return 0;
  const head = grid[headRow].map(header);
  const sapCol = head.findIndex((h) => h.includes('SAP'));
  const machineCol = head.findIndex((h) => h.includes('MACHINE'));
  const dates = grid[headRow].map(toIso);
  let sap = null;
  let n = 0;
  for (const line of grid.slice(headRow + 1)) {
    if (/total/i.test(String(line[sapCol] ?? ''))) continue;
    sap = sapOf(line[sapCol]) || (String(line[sapCol] ?? '').trim() ? null : sap);
    const machine = machineFromText(line[machineCol] ?? '');
    if (!sap || !machine) continue;
    line.forEach((cell, c) => {
      const bags = toNumber(cell);
      if (!dates[c] || bags <= 0) return;
      const k = outputKey(dates[c], machine, sap);
      out[k] = (out[k] || 0) + bags;
      n++;
    });
  }
  return n;
}

export function parseActualWorkbook(wb, machineIds = []) {
  const known = new Set(machineIds);
  const out = {};
  let rows = 0;
  for (const name of wb.SheetNames) {
    const grid = XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1, raw: true, defval: '' });
    const machine = machineFromText(name);
    if (machine && (!known.size || known.has(machine))) rows += readMachineSheet(grid, machine, out);
    else rows += readPivot(grid, out);
  }
  if (!rows) {
    throw new Error('No daily production found. Expected the machine-wise production reporting file (one sheet per machine) or the MC SAP DAILY OUTPUTS sheet.');
  }
  const dates = Object.keys(out).map((k) => k.slice(0, 10)).sort();
  return { output: out, firstDate: dates[0], lastDate: dates[dates.length - 1] };
}

export async function parseActualFile(file, machineIds) {
  const wb = XLSX.read(await file.arrayBuffer(), { type: 'array', cellDates: true });
  return { ...parseActualWorkbook(wb, machineIds), name: file.name, loadedAt: new Date().toISOString() };
}

/** Newer uploads replace whole days they cover, so a corrected report wins. */
export function mergeActuals(previous, incoming) {
  const days = new Set(Object.keys(incoming.output).map((k) => k.slice(0, 10)));
  const output = {};
  for (const [k, v] of Object.entries(previous?.output || {})) if (!days.has(k.slice(0, 10))) output[k] = v;
  Object.assign(output, incoming.output);
  const dates = Object.keys(output).map((k) => k.slice(0, 10)).sort();
  return {
    output, firstDate: dates[0], lastDate: dates[dates.length - 1],
    files: [...(previous?.files || []), { name: incoming.name, loadedAt: incoming.loadedAt, firstDate: incoming.firstDate, lastDate: incoming.lastDate }].slice(-10),
  };
}

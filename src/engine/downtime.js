/**
 * Machine downtime: breakdowns and pauses entered by the planner. Each record
 * blocks a machine from a date and shift, either to a known end or, when
 * nobody knows yet, indefinitely. Every plan respects them, so a re-plan never
 * puts work back on a machine that is down.
 *
 * { id, machine_id, fromDate, fromShift, toDate: iso | null, toShift, reason, note, createdAt }
 */

import { PUBLIC_HOLIDAYS } from '../data/holidays.js';

export const DOWNTIME_REASONS = [
  'Breakdown', 'Planned maintenance', 'No paper or material', 'No operators', 'Quality problem', 'Other',
];

const before = (d1, s1, d2, s2) => d1 < d2 || (d1 === d2 && s1 < s2);

export function isDown(downtime, machineId, date, shift) {
  for (const d of downtime || []) {
    if (d.machine_id !== machineId) continue;
    if (before(date, shift, d.fromDate, d.fromShift || 1)) continue;
    if (d.toDate && before(d.toDate, d.toShift || 3, date, shift)) continue;
    return d;
  }
  return null;
}

export const downtimeLabel = (d) => (d.holiday ? 'Holiday' : d.reason === 'Breakdown' || !d.reason ? 'Breakdown' : 'Paused');

export function holidayDowntime(machines) {
  return machines.flatMap((m) => PUBLIC_HOLIDAYS.map((h) => ({
    id: `HOL_${m.id}_${h.date}`, machine_id: m.id, fromDate: h.date, fromShift: 1,
    toDate: h.date, toShift: 3, reason: h.name, note: 'factory closed', holiday: true,
  })));
}

export const downtimeText = (d) => [d.reason || 'Breakdown', d.note].filter(Boolean).join(' — ');

export function downtimeSignature(downtime) {
  return (downtime || [])
    .map((d) => `${d.machine_id}@${d.fromDate}.${d.fromShift}-${d.toDate || 'open'}.${d.toShift}`)
    .sort().join(',');
}

export function newDowntime({ machine_id, fromDate, fromShift, toDate, toShift, reason, note }) {
  return {
    id: `DT_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    machine_id, fromDate, fromShift: fromShift || 1,
    toDate: toDate || null, toShift: toDate ? (toShift || 3) : null,
    reason: reason || 'Breakdown', note: (note || '').trim(),
    createdAt: new Date().toISOString(),
  };
}

/**
 * The weekly run order: what each machine is running now and what follows,
 * as agreed in the Tuesday priority meeting and sent round by email.
 *
 * Shape: { updatedAt, machines: { 'MC-2': [{ sap_code, cartons, note }] } }
 * The first entry on a machine is the job it is running now. `cartons: null`
 * means "keep running until the forecast demand is met".
 */

export const emptyRunOrder = () => ({ updatedAt: null, machines: {} });

/** "MC-1", "MC GM-4", "MC NL-2", "MC SH-B", "Machine 3", "NL1" → machine id. */
export function machineFromText(text) {
  const t = String(text).toUpperCase().replace(/[\u2010-\u2015]/g, '-');
  let m = t.match(/\b(?:SH|MC)\s*-?\s*([BC])\b/);
  if (m) return `MC-SH-${m[1]}`;
  m = t.match(/\b(?:NL|NEW\s*LONG)\s*-?\s*([12])\b/);
  if (m) return `MC-NL${m[1]}`;
  m = t.match(/\b(?:MC|MACHINE)\s*-?\s*(?:GM\s*-?\s*)?([1-6])\b/);
  if (m) return `MC-${m[1]}`;
  return null;
}

const SAP_RE = /\b(3\d{4})\b/g;
const QTY_RE = /(\d{1,3}(?:[ ,.\u202f]\d{3})+|\d+)\s*(?:crts?|ctns?|cartons?|cartoons?|cs|boxes|box)\b/i;

/**
 * Read the free-text priority email. A line naming a machine starts that
 * machine's list; every SAP code after it is queued in the order written.
 * Lines that mention an SAP code before any machine are returned as skipped.
 */
export function parsePriorityEmail(text, machineIds = []) {
  const known = new Set(machineIds);
  const machines = {};
  const skipped = [];
  let current = null;

  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.replace(/^[\s•\-*·o]+/, '').trim();
    if (!line) continue;

    const codes = [...line.matchAll(SAP_RE)].map((m) => m[1]);
    // A heading is a short line ("MC-2", "MC NL-1 :"), or the words before the
    // first SAP code ("MC-5: currently running SAP 35778"). A machine named in
    // the middle of a sentence is not a heading.
    const lead = codes.length ? line.slice(0, line.search(SAP_RE)) : (line.length <= 24 ? line : '');
    const header = machineFromText(lead);
    if (header && (!known.size || known.has(header))) {
      current = header;
      machines[current] ||= [];
    } else if (!codes.length && /^(MC|NL|SH|MACHINE)\b/i.test(lead)) {
      // A heading we cannot place: stop filing jobs under the previous machine.
      current = null;
      skipped.push(line);
    }
    if (!codes.length) continue;
    if (!current) { skipped.push(line); continue; }

    const qty = line.match(QTY_RE);
    const cartons = qty ? parseInt(qty[1].replace(/[^\d]/g, ''), 10) : null;
    const until = /until|exhaust|epuis/i.test(line);
    for (const sap of codes) {
      if (machines[current].some((e) => e.sap_code === sap)) continue;
      machines[current].push({
        sap_code: sap,
        cartons: codes.length === 1 ? cartons : null,
        note: until ? line.slice(line.search(/until|exhaust|epuis/i)).replace(/[.\s]+$/, '') : '',
      });
    }
  }

  for (const id of Object.keys(machines)) if (!machines[id].length) delete machines[id];
  return { machines, skipped };
}

export function runOrderSignature(runOrder) {
  const m = runOrder?.machines || {};
  return Object.keys(m).sort()
    .map((id) => `${id}=${m[id].map((e) => `${e.sap_code}x${e.cartons ?? ''}`).join(',')}`)
    .join(';');
}

export const runOrderCount = (runOrder) =>
  Object.values(runOrder?.machines || {}).reduce((n, list) => n + list.length, 0);

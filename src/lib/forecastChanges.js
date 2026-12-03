/**
 * What moved between two forecast sheets: lines added, lines dropped, and
 * lines whose monthly figure changed by a lot. Compared per month, so a
 * Nov–Dec sheet and a Dec–Feb sheet can still be set side by side.
 */

const monthly = (o) => o.sheet_monthly_cartons ?? o.monthly_requirement_cartons ?? 0;

/** The bits of a sheet worth keeping once it has been replaced. */
export function snapshotSheet(orders, name) {
  return {
    name,
    loadedAt: new Date().toISOString(),
    lines: orders.map((o) => ({ sap_code: String(o.sap_code), description: o.description, monthly: monthly(o) })),
  };
}

/** A change counts when it is at least 25% and at least 100 cartons a month. */
export function compareSheets(previous, orders, { minPct = 25, minCartons = 100 } = {}) {
  if (!previous?.lines?.length) return null;
  const before = new Map(previous.lines.map((l) => [l.sap_code, l]));
  const now = new Map(orders.map((o) => [String(o.sap_code), o]));
  const rows = [];

  for (const [sap, o] of now) {
    const was = before.get(sap);
    const after = monthly(o);
    if (!was) {
      if (after > 0) rows.push({ sap_code: sap, description: o.description, before: null, after, change: 'new' });
      continue;
    }
    const diff = after - was.monthly;
    const pct = was.monthly > 0 ? Math.round((diff / was.monthly) * 100) : (after > 0 ? 100 : 0);
    if (Math.abs(diff) >= minCartons && Math.abs(pct) >= minPct) {
      rows.push({ sap_code: sap, description: o.description, before: was.monthly, after, pct, change: diff > 0 ? 'up' : 'down' });
    }
  }
  for (const [sap, was] of before) {
    if (!now.has(sap) && was.monthly > 0) rows.push({ sap_code: sap, description: was.description, before: was.monthly, after: null, change: 'dropped' });
  }

  const order = { new: 0, dropped: 1, up: 2, down: 3 };
  rows.sort((a, b) => (order[a.change] - order[b.change]) || (Math.abs(b.pct ?? 0) - Math.abs(a.pct ?? 0)));
  const total = (list) => list.reduce((a, l) => a + (l.monthly ?? monthly(l)), 0);
  return {
    previousName: previous.name, previousAt: previous.loadedAt, rows,
    totalBefore: total(previous.lines), totalAfter: total(orders),
  };
}

/**
 * The built-in SKU and machine lists, plus whatever the planner has changed on
 * the Machines tab. Edits live in this browser and always win over the
 * built-in values, so a machine added to an SAP code here is what the next
 * plan uses.
 */
import { SKUS } from '../data/skus.js';
import { MACHINES } from '../data/machines.js';
import { load, save } from './storage.js';

const SKU_KEY = 'pps_sku_overrides';
// v2: machines moved to two 12-hour shifts from the roster, so shift edits made
// under the old three-shift setup no longer apply.
const MACHINE_KEY = 'pps_machine_overrides_v2';

export const MACHINE_EDITABLE = ['shifts_mon_thu', 'shifts_fri', 'shifts_sat', 'shifts_sun'];

export const loadSkuOverrides = () => load(SKU_KEY, {}) || {};
export const loadMachineOverrides = () => load(MACHINE_KEY, {}) || {};

export function saveSkuOverrides(overrides) { return save(SKU_KEY, overrides); }
export function saveMachineOverrides(overrides) { return save(MACHINE_KEY, overrides); }

/** Built-in SKUs with edits applied, plus any SAP codes added by hand. */
export function mergeSkus(overrides = loadSkuOverrides()) {
  const merged = SKUS.map((s) => {
    const o = overrides[String(s.sap_code)];
    return o ? { ...s, ...o, sap_code: String(s.sap_code), edited: true } : s;
  });
  const builtIn = new Set(SKUS.map((s) => String(s.sap_code)));
  for (const [sap, o] of Object.entries(overrides)) {
    if (builtIn.has(sap)) continue;
    merged.push({
      customer: '', roll_width_mm: null, gsm: null, bags_per_carton: 250, print_colors: 1,
      handle_type: 'FLAT', paper_sap_code: null, carton_sap_code: null,
      primary_machine: null, primary_machine_only: false, compatible_machines: [],
      monthly_requirement_cartons: 0, weekly_usage_cartons: 0,
      ...o, sap_code: sap, added: true, edited: true,
    });
  }
  return merged.sort((a, b) => String(a.sap_code).localeCompare(String(b.sap_code)));
}

export function findSku(sap, skus = mergeSkus()) {
  return skus.find((s) => String(s.sap_code) === String(sap)) || null;
}

export function mergeMachines(overrides = loadMachineOverrides()) {
  return MACHINES.map((m) => (overrides[m.id] ? { ...m, ...overrides[m.id], edited: true } : m));
}

/**
 * The change to save when a machine is ticked or unticked for an SAP code.
 * Machine order follows the plant list; a removed first choice falls to the
 * next machine; a product locked to one machine is unlocked once it has more.
 * `sku` can be an order row for a code that is not in the master yet.
 */
export function machineTogglePatch(sku, machineId, machines) {
  const list = sku.compatible_machines || [];
  const next = list.includes(machineId) ? list.filter((id) => id !== machineId) : [...list, machineId];
  const patch = { compatible_machines: machines.map((m) => m.id).filter((id) => next.includes(id)) };
  if (!next.includes(sku.primary_machine)) patch.primary_machine = next[0] ?? null;
  if (next.length > 1 && sku.primary_machine_only) patch.primary_machine_only = false;
  if (sku.in_master === false) {
    Object.assign(patch, {
      description: sku.description,
      roll_width_mm: sku.roll_width_mm ?? null,
      bags_per_carton: sku.bags_per_carton ?? 250,
    });
  }
  return patch;
}

/** Push the current master onto orders already loaded from a sheet. */
export function applyMasterToOrders(orders, skus = mergeSkus()) {
  const by = new Map(skus.map((s) => [String(s.sap_code), s]));
  return orders.map((o) => {
    const m = by.get(String(o.sap_code));
    if (!m) return { ...o, compatible_machines: [], primary_machine: null, primary_machine_only: false, in_master: false };
    return {
      ...o,
      compatible_machines: m.compatible_machines || [],
      primary_machine: m.primary_machine ?? null,
      primary_machine_only: !!m.primary_machine_only,
      handle_type: m.handle_type ?? o.handle_type,
      print_colors: m.print_colors ?? o.print_colors,
      roll_width_mm: m.roll_width_mm || o.roll_width_mm || null,
      bag_width_cm: m.bag_width_cm ?? null,
      bag_gusset_cm: m.bag_gusset_cm ?? null,
      bag_height_cm: m.bag_height_cm ?? null,
      cutting_length_cm: m.cutting_length_cm ?? null,
      assumed_from: m.edited ? null : (m.assumed_from || null),
      in_master: true,
    };
  });
}

/**
 * The tool's own monthly demand, in cartons: the average of the sheet's
 * Monthly Forecast and the last three months actually shipped (QuickBase,
 * else the sheet's PAST 3 MTH AVG). Make-to-order lines have no estimate —
 * they keep the sheet's months, which hold the known orders.
 */
export function demandEstimate(order, material) {
  if (order.forecast_mto || !order.month_count) return null;
  const history = material?.last_3_months_qty > 0 ? material.last_3_months_qty / 3 : order.sheet_past3_avg_cartons;
  const signals = [order.forecast_monthly_cartons, history].filter((v) => v > 0);
  if (!signals.length) return null;
  return Math.round(signals.reduce((a, b) => a + b, 0) / signals.length);
}

/**
 * Bring live QuickBase data onto the order lines: warehouse stock (when the
 * sheet has none), open orders and last-three-months shipments. With
 * basis = 'estimate', demand comes from demandEstimate() instead of the
 * sheet's months, and never below the confirmed open orders.
 */
export function applyStockToOrders(orders, materials, basis = 'sheet') {
  const bySap = new Map((materials || []).map((m) => [String(m.sap_code), m]));
  // McDonald's and a few others are held in packs (PAC), which the forecast counts the same way as cartons.
  const countable = (m) => m && /^(KAR|CAR|CTN|PAC)$/i.test(m.unit || 'KAR');

  const lines = orders.map((o) => {
    const m = bySap.get(String(o.sap_code));
    const bpc = o.bags_per_carton || 250;
    const live = countable(m)
      ? { open_orders_cartons: m.open_orders, last_3_months_monthly_cartons: Math.round(m.last_3_months_qty / 3) }
      : { open_orders_cartons: null, last_3_months_monthly_cartons: null };

    const estimate = demandEstimate(o, countable(m) ? m : null);
    let demand = {};
    if (o.sheet_bags_required != null) {
      const useEstimate = basis === 'estimate' && estimate != null;
      const base = useEstimate ? estimate * o.month_count * bpc : o.sheet_bags_required;
      const total = basis === 'estimate' ? Math.max(base, (live.open_orders_cartons || 0) * bpc) : base;
      const weekly = total > 0 ? Math.round(total / o.horizon_weeks) : 0;
      demand = {
        total_bags_required: total,
        weekly_bags: weekly,
        week_bags: Array.from({ length: o.horizon_weeks }, () => weekly),
        monthly_requirement_cartons: Math.round(total / bpc / o.month_count),
        demand_source: total > base ? 'open orders' : useEstimate ? 'estimate' : 'sheet',
      };
    }
    const next = {
      ...o, ...live, ...demand, estimate_monthly_cartons: estimate,
      open_orders_exceed_sheet: o.sheet_bags_required != null && (live.open_orders_cartons || 0) * bpc > o.sheet_bags_required,
    };

    // The forecast already includes the confirmed orders, so it is netted against the stock in the
    // warehouse (less blocked), not against free stock — that would take the same orders off twice.
    if (o.stock_unknown) {
      const cartons = countable(m) ? Math.max(0, m.stock - (m.blocked_stock || 0)) : 0;
      next.stock_cartons = cartons;
      next.stock_bags = cartons * bpc;
      next.stock_source = m ? 'quickbase' : null;
    }
    if (countable(m)) {
      Object.assign(next, {
        qb_stock: m.stock, qb_blocked: m.blocked_stock || 0, qb_sales_orders: m.open_sales_orders ?? null,
        qb_deliveries: m.open_deliveries ?? null, qb_free_sap: m.free_stock_sap ?? null, qb_free: m.free_stock,
      });
    }
    next.cover_weeks = next.weekly_bags > 0 ? Math.round((next.stock_bags / next.weekly_bags) * 10) / 10 : 99;
    next.net_bags_required = Math.max(0, next.total_bags_required - next.stock_bags);
    next.physical_stock_cartons = countable(m) ? m.stock : null;
    return next;
  });
  return autoPrioritise(lines);
}

/**
 * When the sheet has no priority column, set each line's priority from the
 * live data rather than leaving everything at 3. A priority typed on the sheet
 * or set by hand on the Orders tab always wins.
 *
 *   1  customers already waiting: open orders exceed the stock in the warehouse
 *      by at least a week of demand
 *   2  open orders exceed stock by less than that, or under 1 week of cover
 *   3  1–3 weeks of cover
 *   4  3–6 weeks of cover
 *   5  6+ weeks of cover, or nothing to make
 * Big jobs (the largest quarter of what is left to make) move up one level,
 * because they take longest to run and must start sooner.
 */
export function autoPrioritise(lines) {
  const sizes = lines.map((o) => o.net_bags_required).filter((b) => b > 0).sort((a, b) => a - b);
  const bigFrom = sizes.length >= 4 ? sizes[Math.floor(sizes.length * 0.75)] : Infinity;
  return lines.map((o) => {
    if (o.priority_from_sheet || o.priority_source === 'manual') return o;
    const short = o.physical_stock_cartons != null ? (o.open_orders_cartons || 0) - o.physical_stock_cartons : 0;
    const weeklyCartons = (o.weekly_bags || 0) / (o.bags_per_carton || 250);
    const n = (v) => Math.round(v).toLocaleString('en-GB');
    let level, why;
    if (o.net_bags_required <= 0) { level = 5; why = 'nothing to make — covered by stock or no demand'; }
    else if (short > 0) {
      level = short >= weeklyCartons ? 1 : 2;
      why = `${n(o.open_orders_cartons)} ctn on open orders vs ${n(o.physical_stock_cartons)} ctn in stock — ${n(short)} ctn short`;
    }
    else if (o.cover_weeks < 1) { level = 2; why = `${o.cover_weeks} weeks of cover`; }
    else if (o.cover_weeks < 3) { level = 3; why = `${o.cover_weeks} weeks of cover`; }
    else if (o.cover_weeks < 6) { level = 4; why = `${o.cover_weeks} weeks of cover`; }
    else { level = 5; why = `${o.cover_weeks} weeks of cover`; }
    if (level > 1 && o.net_bags_required >= bigFrom && o.net_bags_required > 0) { level -= 1; why += ', and one of the biggest jobs'; }
    return { ...o, priority: level, priority_source: 'auto', priority_reason: why };
  });
}

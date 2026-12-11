import React, { useEffect, useMemo, useState } from 'react';
import { Upload, ClipboardList, ClipboardCheck, Package, Settings, BarChart3, HardDrive, HelpCircle, ListOrdered } from 'lucide-react';
import ImportTab from './components/ImportTab.jsx';
import OrdersTab from './components/OrdersTab.jsx';
import WeeklyPrioritiesTab from './components/WeeklyPrioritiesTab.jsx';
import { emptyRunOrder } from './lib/runOrder.js';
import { snapshotSheet, compareSheets } from './lib/forecastChanges.js';
import StockTab from './components/StockTab.jsx';
import MachinesTab from './components/MachinesTab.jsx';
import PlanningTab from './components/PlanningTab.jsx';
import FaqTab from './components/FaqTab.jsx';
import ReviewTab from './components/ReviewTab.jsx';
import { autoFreeze, REVIEW_KEY, ACTUALS_KEY } from './lib/weeklyReview.js';
import { load, save, clear, clearAll, isEphemeral } from './lib/storage.js';
import {
  loadSkuOverrides, saveSkuOverrides, loadMachineOverrides, saveMachineOverrides,
  mergeSkus, mergeMachines, applyMasterToOrders, applyStockToOrders,
} from './lib/master.js';
import { normalisePriority } from './lib/priority.js';
import { fetchLiveStock } from './lib/liveStock.js';
import { fmt } from './components/ui.jsx';

const TABS = [
  { id: 'import',   label: 'Import',   icon: Upload },
  { id: 'orders',   label: 'Orders',   icon: ClipboardList },
  { id: 'priorities', label: 'Weekly Priorities', icon: ListOrdered },
  { id: 'stock',    label: 'Live Stock Data', icon: Package },
  { id: 'machines', label: 'Machines', icon: Settings },
  { id: 'planning', label: 'Planning', icon: BarChart3 },
  { id: 'review',   label: 'Weekly Review', icon: ClipboardCheck },
  { id: 'faq',      label: 'FAQ',      icon: HelpCircle },
];

export default function App() {
  const [tab, setTab] = useState('import');
  const [orders, setOrders] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [plan, setPlan] = useState(null);
  const [sources, setSources] = useState({});
  const [runOrder, setRunOrder] = useState(() => load('runOrder', null) || emptyRunOrder());
  const [downtime, setDowntime] = useState(() => load('downtime', []) || []);
  const [skuOverrides, setSkuOverrides] = useState(loadSkuOverrides);
  const [machineOverrides, setMachineOverrides] = useState(loadMachineOverrides);

  const skus = useMemo(() => mergeSkus(skuOverrides), [skuOverrides]);
  const machines = useMemo(() => mergeMachines(machineOverrides), [machineOverrides]);

  const [basis, setBasis] = useState(() => load('pps_demand_basis', 'sheet') || 'sheet');
  const handleBasis = (b) => { setBasis(b); save('pps_demand_basis', b); };

  /** Orders as the planner sees them: live QuickBase stock, open orders and shipments filled in. */
  const plannedOrders = useMemo(() => applyStockToOrders(orders, materials, basis), [orders, materials, basis]);

  // Restore whatever was here last time.
  useEffect(() => {
    setOrders(applyMasterToOrders(load('orders', []) || [], mergeSkus(loadSkuOverrides())));
    setMaterials(load('materials', []) || []);
    setPlan(load('plan', null));
    setSources(load('pps_sources', {}) || {});
    refreshStock();
  }, []);

  const [live, setLive] = useState({ status: 'idle' });

  /** Live QuickBase stock replaces an uploaded export whenever the feed answers. */
  const refreshStock = async () => {
    setLive((l) => ({ ...l, loading: true }));
    const result = await fetchLiveStock();
    if (result.status === 'live') {
      setMaterials(result.materials); save('materials', result.materials);
      setSources((s) => { const next = { ...s, materials: 'QuickBase — live' }; save('pps_sources', next); return next; });
    }
    setLive({ status: result.status, fetchedAt: result.fetchedAt, loadedAt: result.loadedAt, error: result.error, loading: false });
  };

  const [prevSheet, setPrevSheet] = useState(() => load('pps_prev_sheet', null));
  const changes = useMemo(() => compareSheets(prevSheet, orders), [prevSheet, orders]);

  /**
   * A new sheet keeps the current plan (it shows as out of date), so the
   * planner can keep the weeks already running and re-plan only the rest.
   * The last sheet is remembered even through Clear all, for the change report.
   */
  const handleOrders = (parsed, filename) => {
    const last = load('pps_last_sheet', null);
    if (last) { save('pps_prev_sheet', last); setPrevSheet(last); }
    save('pps_last_sheet', snapshotSheet(parsed, filename));
    setOrders(parsed); save('orders', parsed);
    const s = { ...sources, orders: filename }; setSources(s); save('pps_sources', s);
    setTab('orders');
  };

  const handleMaterials = (parsed, filename) => {
    setMaterials(parsed); save('materials', parsed);
    const s = { ...sources, materials: filename }; setSources(s); save('pps_sources', s);
    setTab('stock');
  };

  const [frozen, setFrozen] = useState(() => load(REVIEW_KEY, {}) || {});
  const [actuals, setActuals] = useState(() => load(ACTUALS_KEY, null));
  const handleFrozen = (next) => { setFrozen(next); save(REVIEW_KEY, next); };
  const handleActuals = (next) => { setActuals(next); save(ACTUALS_KEY, next); };

  const handlePlan = (result) => {
    setPlan(result); save('plan', result);
    const next = autoFreeze(frozen, result, plannedOrders, sources.orders);
    if (next !== frozen) handleFrozen(next);
  };
  const handleClearPlan = () => { setPlan(null); clear('plan'); };

  /**
   * A priority typed on the sheet is a starting point, not a fact. The value
   * from the file is kept alongside the override so it can always be restored.
   */
  const handlePriority = (sapCode, priority) => {
    const next = orders.map((o) => {
      if (String(o.sap_code) !== String(sapCode)) return o;
      const original = o.priority_original ?? o.priority;
      const level = normalisePriority(priority);
      return level === original && o.priority_from_sheet
        ? { ...o, priority: original, priority_original: original, priority_source: 'sheet' }
        : { ...o, priority: level, priority_original: original, priority_source: 'manual' };
    });
    setOrders(next); save('orders', next);
  };

  const handleResetPriorities = () => {
    const next = orders.map((o) => (o.priority_original == null ? o
      : { ...o, priority: o.priority_original, priority_source: 'sheet' }));
    setOrders(next); save('orders', next);
  };

  /** patch = null puts the SAP code back to the built-in master (or removes a hand-added one). */
  const handleSkuChange = (sapCode, patch) => {
    const next = { ...skuOverrides };
    if (patch) next[String(sapCode)] = { ...(next[String(sapCode)] || {}), ...patch };
    else delete next[String(sapCode)];
    setSkuOverrides(next); saveSkuOverrides(next);
    const updated = applyMasterToOrders(orders, mergeSkus(next));
    setOrders(updated); save('orders', updated);
  };

  const handleMachineChange = (machineId, patch) => {
    const next = { ...machineOverrides };
    if (patch) next[machineId] = { ...(next[machineId] || {}), ...patch };
    else delete next[machineId];
    setMachineOverrides(next); saveMachineOverrides(next);
  };

  const handleRunOrder = (next) => { setRunOrder(next); save('runOrder', next); };
  const handleDowntime = (next) => { setDowntime(next); save('downtime', next); };

  const handleClearAll = () => {
    clearAll();
    setOrders([]); setMaterials([]); setPlan(null); setSources({}); setRunOrder(emptyRunOrder()); setDowntime([]);
    setTab('import');
    refreshStock();
  };

  return (
    <div className="min-h-full flex flex-col">
      <header className="bg-slate-900 text-white">
        <div className="max-w-[1600px] mx-auto px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-semibold leading-none">Production Planner</h1>
              <p className="text-white/50 text-xs mt-1">France — Paper Bag Manufacturing</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-white/60">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <HardDrive className="w-3.5 h-3.5" />
              {isEphemeral() ? 'Session only — storage unavailable' : 'Saved in this browser'}
            </span>
            <span className="tabular-nums">
              {fmt(orders.length)} orders · {fmt(materials.length)} materials · {machines.length} machines
            </span>
          </div>
        </div>

        <nav className="max-w-[1600px] mx-auto px-6 flex gap-1 overflow-x-auto">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors
                ${tab === id ? 'text-white border-white' : 'text-white/55 border-transparent hover:text-white/85'}`}>
              <Icon className="w-4 h-4" />{label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-6 py-6">
        {tab === 'import' && (
          <ImportTab orders={orders} onOrders={handleOrders} onClear={handleClearAll} />
        )}
        {tab === 'orders'   && (
          <OrdersTab orders={plannedOrders} sourceName={sources.orders} machines={machines} skus={skus}
            basis={basis} onBasis={handleBasis} changes={changes} loadedAt={live.loadedAt}
            onPriority={handlePriority} onResetPriorities={handleResetPriorities} onSkuChange={handleSkuChange} />
        )}
        {tab === 'priorities' && (
          <WeeklyPrioritiesTab runOrder={runOrder} onChange={handleRunOrder} machines={machines} skus={skus}
            orders={plannedOrders} onSkuChange={handleSkuChange} onGoPlan={() => setTab('planning')} />
        )}
        {tab === 'stock'    && <StockTab materials={materials} sourceName={sources.materials} live={live} onRefresh={refreshStock}
            onUpload={handleMaterials} />}
        {tab === 'machines' && (
          <MachinesTab machines={machines} skus={skus} orders={plannedOrders}
            onMachineChange={handleMachineChange} onSkuChange={handleSkuChange} />
        )}
        {tab === 'planning' && (
          <PlanningTab orders={plannedOrders} machines={machines} skus={skus} plan={plan} runOrder={runOrder}
            downtime={downtime} onDowntime={handleDowntime} onPlan={handlePlan} onClear={handleClearPlan} />
        )}
        {tab === 'review' && (
          <ReviewTab plan={plan} orders={plannedOrders} machines={machines} frozen={frozen} onFrozen={handleFrozen}
            actuals={actuals} onActuals={handleActuals} sheetName={sources.orders} />
        )}
        {tab === 'faq'      && <FaqTab machines={machines} orders={plannedOrders} />}
      </main>
    </div>
  );
}

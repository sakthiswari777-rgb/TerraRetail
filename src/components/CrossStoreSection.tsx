import React, { useState } from 'react';
import { STORE_LOCATIONS } from '../data/mockRetailData';
import { StoreLocation } from '../types/retail';
import { Building2, ArrowRightLeft, AlertCircle, CheckCircle2, ChevronRight, BarChart2, ShieldCheck, X, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

export const CrossStoreSection: React.FC = () => {
  const [selectedStore, setSelectedStore] = useState<StoreLocation>(STORE_LOCATIONS[0]);
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [transferStatus, setTransferStatus] = useState<'pending' | 'drafted'>('pending');
  const [cityFilter, setCityFilter] = useState<'all' | 'Pondicherry' | 'Chennai'>('all');
  const { mode, themeConfig } = useTheme();

  const handleDraftTransfer = () => {
    setTransferStatus('drafted');
    confetti({
      particleCount: 35,
      spread: 50,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#10b981', '#38bdf8']
    });
  };

  const filteredStores = STORE_LOCATIONS.filter(store => {
    if (cityFilter === 'all') return true;
    return store.city.toLowerCase().includes(cityFilter.toLowerCase());
  });

  return (
    <section id="cross-store" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Pondicherry & Chennai Cross-Store Network</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Multi-Location Network & Stock Balancing.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Synthesize real-time footfall, inventory velocity, and checkout health across 12 hypermarkets in Pondicherry and Chennai to prevent stockouts and rebalance regional stock in minutes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* City Network Filters */}
          <div className="p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-1 text-xs font-semibold">
            <button
              onClick={() => setCityFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                cityFilter === 'all'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              All Stores (12)
            </button>
            <button
              onClick={() => setCityFilter('Pondicherry')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                cityFilter === 'Pondicherry'
                  ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Pondicherry (5)
            </button>
            <button
              onClick={() => setCityFilter('Chennai')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                cityFilter === 'Chennai'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Chennai (7)
            </button>
          </div>
        </div>
      </div>

      {/* Featured Cross-Store Transfer Insight Banner */}
      <div className="mb-10 p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-slate-50 dark:from-blue-950/40 dark:via-cyan-950/30 dark:to-slate-900 border border-emerald-200 dark:border-cyan-500/30 shadow-md">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-cyan-500/20 text-emerald-700 dark:text-cyan-400 border border-emerald-200 dark:border-cyan-500/30 shrink-0">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-cyan-400 font-mono flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Inter-City Stock Balancing Opportunity · Pondicherry ↔ Chennai ECR Corridor</span>
              </div>
              <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                Pondicherry Promenade Flagship has surplus inventory while Chennai Express Avenue is running low.
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-3xl leading-relaxed">
                Pondicherry White Town holds 14 days of reserve for Artisanal Cold-Pressed Olive Oil (180 units) with low localized demand, whereas Chennai Express Avenue Superhub (Royapettah) has only 1.2 days of runway remaining due to high weekend grocery traffic.
              </p>
            </div>
          </div>

          <button
            onClick={() => setTransferModalOpen(true)}
            className="whitespace-nowrap px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition-all cursor-pointer shadow-md shadow-emerald-500/20 active:scale-95"
            style={{ backgroundColor: themeConfig.primary }}
          >
            Review Possible Transfer
          </button>
        </div>
      </div>

      {/* 12 Stores Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredStores.map(store => {
          const isSelected = selectedStore.id === store.id;
          return (
            <div
              key={store.id}
              onClick={() => setSelectedStore(store)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-emerald-500 dark:border-cyan-500/60 bg-white dark:bg-slate-900/90 ring-1 ring-emerald-500 dark:ring-cyan-500/40 shadow-lg shadow-emerald-500/10 dark:shadow-cyan-950/40'
                  : 'border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between mb-2.5">
                <div>
                  <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-cyan-400">{store.code}</span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate max-w-[170px]">
                    {store.name}
                  </h4>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{store.city} · {store.region}</div>
                </div>

                <span
                  className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                    store.status === 'optimal'
                      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30'
                      : store.status === 'attention_needed'
                      ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30'
                      : 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30'
                  }`}
                >
                  {store.status === 'optimal' ? 'Optimal' : store.status === 'attention_needed' ? 'Attention' : 'Critical'}
                </span>
              </div>

              {/* Store Metrics */}
              <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Footfall:</span>{' '}
                  <span className="font-mono text-slate-900 dark:text-slate-200 font-semibold">{store.footfallToday}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Inventory:</span>{' '}
                  <span className="font-mono text-emerald-600 dark:text-cyan-400 font-semibold">{store.inventoryHealth}%</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Queue:</span>{' '}
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{store.queueHealth}%</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Store Health:</span>{' '}
                  <span className="font-mono text-slate-900 dark:text-slate-100 font-bold">{store.overallScore}%</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>{store.camerasCount} Cameras</span>
                <span className={store.activeAlertsCount > 0 ? 'text-amber-600 dark:text-amber-400 font-semibold' : 'text-slate-400'}>
                  {store.activeAlertsCount} Alerts
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Transfer Review Modal */}
      {transferModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4 text-emerald-600 dark:text-cyan-400" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Review Inter-City Stock Transfer (Pondicherry ↔ Chennai)
                </h3>
              </div>
              <button
                onClick={() => setTransferModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs">
                <div className="text-slate-500 dark:text-slate-400 mb-1">Item for Inter-Branch Transit:</div>
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Artisanal Cold-Pressed Olive Oil 500ml (SKU #OLV-882)
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-slate-950/60 border border-emerald-200 dark:border-slate-800">
                  <div className="text-slate-500 dark:text-slate-400 font-medium">Source Store (Excess)</div>
                  <div className="font-semibold text-emerald-700 dark:text-cyan-300 mt-1">Pondicherry Flagship</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Surplus: 180 units (+14d)</div>
                </div>

                <div className="p-3 rounded-xl bg-amber-50/50 dark:bg-slate-950/60 border border-amber-200 dark:border-slate-800">
                  <div className="text-slate-500 dark:text-slate-400 font-medium">Target Store (Deficit)</div>
                  <div className="font-semibold text-amber-700 dark:text-amber-300 mt-1">Chennai Express Avenue</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Runway: 12 units (1.2d)</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Transit Route:</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">East Coast Road (ECR Corridor, ~138 km)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Recommended Transfer Quantity:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">60 Units</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Estimated Transit Duration:</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">2 Hours 45 Min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Projected Revenue Preserved:</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">₹48,600 INR</span>
                </div>
              </div>

              {transferStatus === 'drafted' ? (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Transit Manifest #ECR-8920 Drafted and Dispatched to Pondicherry Logistics Dock!</span>
                </div>
              ) : (
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setTransferModalOpen(false)}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDraftTransfer}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all shadow-md active:scale-95 cursor-pointer"
                    style={{ backgroundColor: themeConfig.primary }}
                  >
                    Confirm & Dispatch Transit Manifest
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

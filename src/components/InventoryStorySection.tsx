import React, { useState } from 'react';
import { Package, AlertCircle, ArrowRight, CheckCircle2, Clock, Sparkles, RefreshCw, BarChart3 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

export const InventoryStorySection: React.FC = () => {
  const [stockLevel, setStockLevel] = useState<number>(20); // 20% remaining
  const [isRestocking, setIsRestocking] = useState(false);
  const { mode, themeConfig } = useTheme();

  const handleRestockSimulation = () => {
    setIsRestocking(true);
    setTimeout(() => {
      setStockLevel(95);
      setIsRestocking(false);
      confetti({
        particleCount: 30,
        spread: 45,
        origin: { y: 0.6 },
        colors: ['#10b981', '#06b6d4', '#38bdf8']
      });
    }, 500);
  };

  const handleResetStock = () => {
    setStockLevel(20);
  };

  return (
    <section id="inventory-intelligence" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2">
            Shelf Void & Planogram Automation
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Autonomous Shelf Void & Restock Intelligence.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Computer vision cameras continuously audit planar fill rates across 14,000+ SKUs, predicting stockouts before customers encounter empty shelves.
          </p>
        </div>

        <div className="text-xs font-mono text-slate-700 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-1.5 rounded-lg shadow-xs">
          Audited Products: <span className="text-slate-900 dark:text-slate-100 font-bold">14,200 SKUs</span>
        </div>
      </div>

      {/* Intelligence Pipeline Banner */}
      <div className="mb-10 p-4 rounded-xl bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="p-3 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-mono text-emerald-600 dark:text-cyan-400 font-bold mb-1">01 · SEE</div>
          <div className="text-xs font-bold text-slate-900 dark:text-slate-200">Shelf Observation</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">High-angle optical telemetry</div>
        </div>
        <div className="p-3 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-mono text-emerald-600 dark:text-cyan-400 font-bold mb-1">02 · DETECT</div>
          <div className="text-xs font-bold text-slate-900 dark:text-slate-200">Inventory Detection</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Planogram gap & count delta</div>
        </div>
        <div className="p-3 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-mono text-emerald-600 dark:text-cyan-400 font-bold mb-1">03 · PREDICT</div>
          <div className="text-xs font-bold text-slate-900 dark:text-slate-200">Risk Prediction</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Velocity vs stockout time</div>
        </div>
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-cyan-950/20 border border-emerald-200 dark:border-cyan-500/30 shadow-xs">
          <div className="text-[11px] font-mono text-emerald-700 dark:text-cyan-300 font-bold mb-1">04 · RECOMMEND</div>
          <div className="text-xs font-bold text-emerald-800 dark:text-cyan-200">Automated Dispatch</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Prioritized stockroom task</div>
        </div>
      </div>

      {/* Interactive Shelf Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Visual Shelf Representation */}
        <div className="lg:col-span-7 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c] shadow-xl transition-colors">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-900 dark:text-slate-200">Shelf Vision Telemetry — Bay 4-B</span>
            </div>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold">MILK — AISLE 04</span>
          </div>

          {/* Realistic Planogram Grid */}
          <div className="mt-6 space-y-4">
            {/* Shelf Tier 1 (Full) */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                <span>Tier 1 · Almond & Oat Milk</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-mono font-bold">92% In Stock</span>
              </div>
              <div className="grid grid-cols-10 gap-1.5 h-9">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-full rounded bg-emerald-100 dark:bg-emerald-500/30 border border-emerald-300 dark:border-emerald-500/50 flex items-center justify-center text-[9px] font-mono text-emerald-800 dark:text-emerald-300 font-bold"
                  >
                    OK
                  </div>
                ))}
              </div>
            </div>

            {/* Shelf Tier 2 (Monitored Organic Whole Milk) */}
            <div className={`p-4 rounded-xl border transition-all ${
              stockLevel <= 25 ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-300 dark:border-amber-500/50' : 'bg-slate-50 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800'
            }`}>
              <div className="flex items-center justify-between text-xs mb-2">
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100">Tier 2 · Organic Whole Milk (1L)</span>
                  <span className="text-slate-500 font-mono text-[11px] ml-2">SKU: DR-ORG-841</span>
                </div>
                <span className={`font-mono font-bold text-xs ${
                  stockLevel <= 25 ? 'text-amber-700 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'
                }`}>
                  {stockLevel}% REMAINING ({stockLevel <= 25 ? 'LOW STOCK ALERT' : 'RESTOCKED'})
                </span>
              </div>

              {/* 10 Carton Slots */}
              <div className="grid grid-cols-10 gap-1.5 h-11">
                {Array.from({ length: 10 }).map((_, i) => {
                  const filled = (i + 1) * 10 <= stockLevel;
                  return (
                    <div
                      key={i}
                      className={`h-full rounded flex flex-col items-center justify-center text-[9px] font-mono transition-all font-bold ${
                        filled
                          ? stockLevel <= 25
                            ? 'bg-amber-200 dark:bg-amber-500/40 border border-amber-400 dark:border-amber-500/70 text-amber-900 dark:text-amber-200'
                            : 'bg-emerald-200 dark:bg-cyan-500/30 border border-emerald-400 dark:border-cyan-400 text-emerald-900 dark:text-cyan-200'
                          : 'bg-slate-100 dark:bg-slate-950/50 border border-dashed border-slate-300 dark:border-slate-800 text-slate-400 dark:text-slate-600'
                      }`}
                    >
                      {filled ? 'UNIT' : 'VOID'}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shelf Tier 3 */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                <span>Tier 3 · Greek Yogurts & Cultured Creams</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-mono font-bold">88% In Stock</span>
              </div>
              <div className="grid grid-cols-10 gap-1.5 h-9">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-full rounded bg-emerald-50 dark:bg-cyan-500/20 border border-emerald-200 dark:border-cyan-500/30 flex items-center justify-center text-[9px] font-mono text-emerald-700 dark:text-cyan-300 font-bold"
                  >
                    OK
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Trigger */}
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">Simulate autonomous restocking workflow:</span>
            {stockLevel <= 25 ? (
              <button
                onClick={handleRestockSimulation}
                disabled={isRestocking}
                className="px-4 py-2 rounded-xl text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer"
                style={{ backgroundColor: themeConfig.primary }}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRestocking ? 'animate-spin' : ''}`} />
                <span>Dispatch Restock Task</span>
              </button>
            ) : (
              <button
                onClick={handleResetStock}
                className="px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs transition-colors cursor-pointer"
              >
                Reset to Low Stock (20%)
              </button>
            )}
          </div>
        </div>

        {/* Right: AI Prediction & Recommendation Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-cyan-500/30 bg-white dark:bg-[#080d1c] shadow-lg transition-colors">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="text-xs uppercase font-bold text-emerald-700 dark:text-cyan-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Predictive Inventory Insight</span>
              </div>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold">Confidence: 98.2%</span>
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Monitored Target</div>
                <div className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  MILK — AISLE 04 (Bay 4-B)
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Depletion Rate</div>
                  <div className="text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-0.5">80% Depleted</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Status Flag</div>
                  <div className="text-base font-bold font-mono text-rose-600 dark:text-rose-400 mt-0.5">LOW STOCK</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 to-white dark:from-amber-950/30 dark:to-slate-900 border border-amber-200 dark:border-amber-500/30">
                <div className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-1">
                  AI Prescriptive Recommendation:
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  "Replenishment recommended within 20 minutes."
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                  At current Aisle 04 shopper density (28 active shoppers), remaining 14 cartons will be depleted before noon, triggering customer churn.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>Stockroom Batch #419 Available:</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">120 units in reserve</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

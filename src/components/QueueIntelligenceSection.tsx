import React, { useState } from 'react';
import { Users, Clock, AlertTriangle, ArrowRight, CheckCircle2, RotateCcw, TrendingUp, Sparkles, Play } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

export const QueueIntelligenceSection: React.FC = () => {
  const [isSimulated, setIsSimulated] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const { mode, themeConfig } = useTheme();

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setIsSimulated(true);
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#06b6d4', '#10b981', '#38bdf8']
      });
    }, 400);
  };

  const handleReset = () => {
    setIsSimulated(false);
  };

  const counters = [
    {
      id: '01',
      name: 'Counter 01 (General)',
      customers: isSimulated ? 5 : 8,
      status: 'active',
      waitTime: isSimulated ? '2.8 min' : '4.2 min',
      color: 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60'
    },
    {
      id: '02',
      name: 'Counter 02 (Speed / Basket)',
      customers: isSimulated ? 3 : 4,
      status: 'active',
      waitTime: isSimulated ? '1.5 min' : '2.1 min',
      color: 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60'
    },
    {
      id: '03',
      name: 'Counter 03 (High Volume Surge)',
      customers: isSimulated ? 6 : 11,
      status: 'active',
      waitTime: isSimulated ? '4.1 min' : '8.9 min',
      color: isSimulated ? 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60' : 'border-rose-300 dark:border-rose-500/50 bg-rose-50 dark:bg-rose-950/20'
    },
    {
      id: '04',
      name: 'Counter 04 (Express / Standby)',
      customers: isSimulated ? 4 : 0,
      status: isSimulated ? 'active' : 'closed',
      waitTime: isSimulated ? '2.4 min' : 'Inactive',
      color: isSimulated ? 'border-emerald-300 dark:border-cyan-500/50 bg-emerald-50 dark:bg-cyan-950/30' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 opacity-70'
    }
  ];

  return (
    <section id="queue-intelligence" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2">
            Predictive Front-End Optimization · Pondicherry & Chennai
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Predictive Queue Management & Lane Allocation.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Correlate basket item counts, POS scan speeds, and approaching aisle traffic to forecast checkout bottlenecks 12 minutes in advance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 shadow-xs">
            Current Bay Wait: <span className="text-emerald-600 dark:text-cyan-400 font-bold tabular-nums">{isSimulated ? '3.8 min' : '8.9 min'}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Counters Bay State */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1 px-1">
            <span className="font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Checkout Bay 01–04 Live Monitoring</span>
            <span className="font-mono text-slate-400">Auto-refresh: 1s</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {counters.map(counter => (
              <div
                key={counter.id}
                className={`p-4 rounded-xl border transition-all shadow-xs ${counter.color}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-200">{counter.name}</span>
                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                      counter.status === 'active'
                        ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {counter.status}
                  </span>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-2xl font-bold font-mono text-slate-900 dark:text-slate-100 tabular-nums">
                      {counter.customers} <span className="text-xs font-normal text-slate-500 dark:text-slate-400">waiting</span>
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3 text-emerald-600 dark:text-cyan-400" />
                      <span>{counter.waitTime}</span>
                    </div>
                  </div>

                  {/* Customer Avatars Visualization */}
                  <div className="flex -space-x-1 overflow-hidden pb-1">
                    {Array.from({ length: Math.min(counter.customers, 6) }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-5 h-5 rounded-full border border-white dark:border-slate-900 flex items-center justify-center text-[9px] font-mono text-white font-bold ${
                          counter.id === '03' && !isSimulated ? 'bg-rose-500' : 'bg-emerald-500'
                        }`}
                      >
                        {i + 1}
                      </div>
                    ))}
                    {counter.customers > 6 && (
                      <div className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 border border-white dark:border-slate-900 flex items-center justify-center text-[9px] font-mono text-slate-700 dark:text-slate-400 font-bold">
                        +{counter.customers - 6}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Forecast Box */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-amber-50 via-white to-white dark:from-amber-950/30 dark:via-slate-900 dark:to-slate-900 border border-amber-200 dark:border-amber-500/30 shadow-xs">
            <div className="flex items-center gap-2.5 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span>Queue Forecast & Risk Detection</span>
            </div>
            <p className="text-slate-900 dark:text-slate-200 text-sm font-semibold">
              High congestion predicted across Checkout Bay within the next <span className="text-amber-600 dark:text-amber-400 font-bold font-mono">12 minutes</span>.
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Shoppers concluding basket assembly in Aisle 04 and Produce are moving toward checkout concurrently.
            </p>
          </div>
        </div>

        {/* Right: AI Root Cause & Recommendation Card */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-white dark:bg-[#080d1c] shadow-lg transition-colors">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-cyan-300 text-xs font-bold tracking-wider uppercase">
                <Sparkles className="w-4 h-4 text-emerald-600 dark:text-cyan-400" />
                <span>Explainable AI Engine</span>
              </div>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold">Confidence: 94.8%</span>
            </div>

            {/* WHY Section */}
            <div className="mt-5">
              <div className="text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 mb-3">
                Why is this queue forming?
              </div>
              <ul className="space-y-2.5 text-xs">
                <li className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800/80">
                  <span className="text-slate-700 dark:text-slate-300">Front store footfall surge</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">+23%</span>
                </li>
                <li className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800/80">
                  <span className="text-slate-700 dark:text-slate-300">Average transaction service duration</span>
                  <span className="font-mono text-amber-600 dark:text-amber-400 font-bold">+12%</span>
                </li>
                <li className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800/80">
                  <span className="text-slate-700 dark:text-slate-300">Active counter capacity</span>
                  <span className="font-mono text-rose-600 dark:text-rose-400 font-bold">Only 3 of 4 Active</span>
                </li>
                <li className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800/80">
                  <span className="text-slate-700 dark:text-slate-300">Diurnal peak-hour traffic window</span>
                  <span className="font-mono text-emerald-600 dark:text-cyan-400 font-bold">Active Window</span>
                </li>
              </ul>
            </div>

            {/* AI Recommendation */}
            <div className="mt-5 p-4 rounded-xl bg-emerald-50 dark:bg-cyan-950/40 border border-emerald-200 dark:border-cyan-500/30">
              <div className="text-xs uppercase font-bold text-emerald-700 dark:text-cyan-400 mb-1">
                AI Recommendation
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Open Counter 04 for the next 20 minutes
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Deploy standby cashier (P. Verma / Stockroom 1) to absorb impending peak.
              </div>
            </div>
          </div>

          {/* Action Simulation Section */}
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            {!isSimulated ? (
              <button
                onClick={handleSimulate}
                disabled={isSimulating}
                className="w-full py-3 px-4 rounded-xl text-slate-950 font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-md active:scale-[0.99] cursor-pointer"
                style={{ backgroundColor: themeConfig.primary }}
              >
                {isSimulating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Computing Digital Twin Projection...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Simulate Action</span>
                  </>
                )}
              </button>
            ) : (
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Simulation Applied
                    </span>
                    <span className="text-[10px] font-mono text-emerald-700 dark:text-cyan-400 bg-emerald-100 dark:bg-cyan-950/80 px-2 py-0.5 rounded font-bold">
                      AI-GENERATED SIMULATION
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center pt-1">
                    <div className="p-2 rounded bg-white dark:bg-slate-950/60 border border-slate-100 dark:border-transparent">
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">Waiting Time</div>
                      <div className="text-sm font-bold font-mono text-emerald-600 dark:text-emerald-400">↓ 24%</div>
                    </div>
                    <div className="p-2 rounded bg-white dark:bg-slate-950/60 border border-slate-100 dark:border-transparent">
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">Congestion</div>
                      <div className="text-sm font-bold font-mono text-emerald-600 dark:text-emerald-400">↓ 31%</div>
                    </div>
                    <div className="p-2 rounded bg-white dark:bg-slate-950/60 border border-slate-100 dark:border-transparent">
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">Staff Load</div>
                      <div className="text-sm font-bold font-mono text-emerald-600 dark:text-cyan-400">↓ 14%</div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full py-2 px-3 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Live Baseline State</span>
                </button>
              </div>
            )}

            <div className="mt-3 text-[10px] text-center text-slate-400">
              Interactive test scenario · No real-world cash registers modified.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

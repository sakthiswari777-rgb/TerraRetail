import React, { useState } from 'react';
import { Leaf, Zap, Sun, ThermometerSnowflake, CheckCircle2, RotateCcw, TrendingDown } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

export const SustainabilitySection: React.FC = () => {
  const [ecoDimmingActive, setEcoDimmingActive] = useState(false);
  const { mode, themeConfig } = useTheme();

  const toggleEcoDimming = () => {
    setEcoDimmingActive(!ecoDimmingActive);
    if (!ecoDimmingActive) {
      confetti({
        particleCount: 30,
        spread: 45,
        origin: { y: 0.6 },
        colors: ['#10b981', '#34d399', '#06b6d4']
      });
    }
  };

  return (
    <section id="sustainability" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Facility Energy Optimization</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Adaptive Energy & Cold-Chain Efficiency.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Synchronize facility HVAC, refrigeration cases, and luminaire output with live customer occupancy across Pondicherry and Chennai stores to reduce utility overhead.
          </p>
        </div>

        <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-slate-900 border border-emerald-200 dark:border-slate-800 px-3.5 py-1.5 rounded-lg flex items-center gap-2 shadow-xs font-bold">
          <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>FACILITY EFFICIENCY: 87%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Energy Opportunity Highlight */}
        <div className="lg:col-span-7 p-6 rounded-2xl border border-slate-200 dark:border-emerald-500/30 bg-white dark:bg-[#080d1c] shadow-lg transition-colors">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-700 dark:text-emerald-300">
                ACTIVE ENERGY OPPORTUNITY
              </span>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-semibold">ZONE: AISLE 07</span>
          </div>

          <div className="mt-5 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Aisle 7 has low occupancy but high lighting utilization.
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Spatial IoT telemetry records an average occupancy of under 3 persons per hour across Aisle 07 (Household Hardware) for the last 45 minutes, while overhead high-intensity luminaires operate at 100% output.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Current Occupancy</div>
                <div className="text-base font-bold font-mono text-slate-800 dark:text-slate-200 mt-0.5">2 Shoppers</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Luminaire Load</div>
                <div className="text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-0.5">
                  {ecoDimmingActive ? '50% (Eco-Dim)' : '100% (High)'}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Potential Savings</div>
                <div className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">14 kWh / day</div>
              </div>
            </div>

            {/* Recommendation & Interactive Toggle */}
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-500/30">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    AI Energy Recommendation:
                  </div>
                  <div className="text-xs text-slate-700 dark:text-slate-300 mt-0.5">
                    Consider reducing lighting intensity during low-occupancy periods.
                  </div>
                </div>

                <button
                  onClick={toggleEcoDimming}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shadow-xs ${
                    ecoDimmingActive
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {ecoDimmingActive ? 'Eco-Dimming Active (50%)' : 'Simulate Eco-Dimming'}
                </button>
              </div>

              {ecoDimmingActive && (
                <div className="mt-3 pt-2.5 border-t border-emerald-200 dark:border-emerald-500/20 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5 font-mono font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Savings confirmed: 14.2 kWh recovered. Auto-ramps if footfall increases.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Secondary Sustainability Metrics */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c] shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-300 mb-2">
              <ThermometerSnowflake className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
              <span>Smart Refrigeration & Cold Chain Integrity</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Thermal vision monitors dairy case door open-dwell durations. Case #4 door left ajar for &gt;90 seconds triggers an instant associate alert before energy spikes or spoilage occurs.
            </p>
            <div className="mt-3 flex items-center justify-between text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
              <span>Average Cold-Chain Delta:</span>
              <span>-0.2°C (Optimal)</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c] shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-300 mb-2">
              <TrendingDown className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Food Waste Reduction Model</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Cross-referencing produce shelf dwell patterns against time-to-ripeness forecasts enables dynamic markdowns 18 hours earlier, cutting retail food waste by 22%.
            </p>
            <div className="mt-3 flex items-center justify-between text-xs font-mono text-slate-700 dark:text-slate-300">
              <span>Avoided Organic Waste:</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">~140 kg / week</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { INITIAL_ANOMALIES } from '../data/mockRetailData';
import { AnomalyItem } from '../types/retail';
import { AlertTriangle, Activity, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, Eye } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const AnomalyIntelligenceSection: React.FC = () => {
  const [selectedAnomaly, setSelectedAnomaly] = useState<AnomalyItem>(INITIAL_ANOMALIES[0]);
  const { mode, themeConfig } = useTheme();

  return (
    <section id="anomaly-intelligence" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Operational Invariant Monitoring</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Autonomous Spatial Anomaly Detection.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Statistical variance models compare live store traffic against historical baselines to flag unusual congestion, transaction drag, and physical bottlenecks across Pondicherry and Chennai locations.
          </p>
        </div>

        <div className="text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-1.5 rounded-lg flex items-center gap-2 shadow-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>OBJECTIVE ANOMALY ATTRIBUTION</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Anomaly Selector List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold px-1 mb-2">
            Flagged Store Invariants (Live Stream)
          </div>

          {INITIAL_ANOMALIES.map(anom => {
            const isSelected = selectedAnomaly.id === anom.id;
            return (
              <button
                key={anom.id}
                onClick={() => setSelectedAnomaly(anom)}
                className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer shadow-xs ${
                  isSelected
                    ? 'border-amber-500 bg-amber-50/70 dark:bg-slate-900/90 ring-2 ring-amber-500/50 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold">{anom.detectedTime}</span>
                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                      anom.severity === 'high'
                        ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30'
                        : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30'
                    }`}
                  >
                    {anom.severity} Severity
                  </span>
                </div>

                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{anom.title}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{anom.location}</div>

                <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="font-mono text-amber-600 dark:text-amber-400 font-semibold">{anom.observedMetric}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Normal Pattern vs Detected Anomaly Comparison */}
        <div className="lg:col-span-7 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c] shadow-lg transition-colors">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs font-mono text-amber-600 dark:text-amber-400 font-bold uppercase">
                ANOMALY EVENT INSPECTOR
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">{selectedAnomaly.title}</h3>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-semibold">{selectedAnomaly.location}</span>
          </div>

          {/* Normal Pattern vs Anomaly Comparison Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
              <div className="text-xs uppercase font-bold text-slate-600 dark:text-slate-400 mb-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-slate-500" />
                <span>Normal Pattern</span>
              </div>
              <div className="text-base font-bold font-mono text-slate-800 dark:text-slate-300 mt-2">
                {selectedAnomaly.baselineMetric}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Statistical expected value based on rolling historical Monday footfall patterns and average basket transactions.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-500/40">
              <div className="text-xs uppercase font-bold text-amber-800 dark:text-amber-400 mb-1 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>Detected Anomaly</span>
              </div>
              <div className="text-base font-bold font-mono text-amber-700 dark:text-amber-300 mt-2">
                {selectedAnomaly.observedMetric}
              </div>
              <p className="text-xs text-amber-900 dark:text-amber-200/70 mt-2 leading-relaxed">
                Observed spatial event exceeding the 2.5 sigma operational variance threshold.
              </p>
            </div>
          </div>

          {/* Neutral Root Cause Analysis */}
          <div className="mt-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-bold text-emerald-700 dark:text-cyan-300 uppercase tracking-wider mb-2">
              Why the System Flagged This Anomaly
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {selectedAnomaly.neutralExplanation}
            </p>

            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold mb-2">
                Observed Contributing Factors:
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {selectedAnomaly.contributingFactors.map((factor, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-cyan-400" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 text-[10px] text-slate-500 flex items-center justify-between">
            <span>Sensor telemetry processed locally on Edge AI unit</span>
            <span>Zero personal identification · Zero facial recognition</span>
          </div>
        </div>
      </div>
    </section>
  );
};

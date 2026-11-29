import React, { useState } from 'react';
import { ShieldCheck, EyeOff, Lock, Server, Cpu, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const PrivacyByDesignSection: React.FC = () => {
  const [privacyView, setPrivacyView] = useState<'terra' | 'traditional'>('terra');
  const { mode, themeConfig } = useTheme();

  return (
    <section id="privacy" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Zero-PII Privacy Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Enterprise Intelligence Without Personal Data.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Video pixels are processed in volatile memory on local ceiling pods and immediately flushed. Only anonymized coordinate vectors and aggregate totals leave physical stores in Pondicherry and Chennai.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <button
            onClick={() => setPrivacyView('terra')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              privacyView === 'terra'
                ? 'text-slate-950 shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            style={privacyView === 'terra' ? { backgroundColor: themeConfig.primary } : {}}
          >
            TerraRetail Edge AI
          </button>
          <button
            onClick={() => setPrivacyView('traditional')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              privacyView === 'traditional'
                ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-500/40'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Traditional Cloud CCTV
          </button>
        </div>
      </div>

      {/* Visual Pipeline Comparison */}
      <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c] shadow-lg transition-colors">
        {privacyView === 'terra' ? (
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-mono uppercase text-emerald-700 dark:text-emerald-400 font-bold">
                  PRIVACY-BY-DESIGN PIPELINE (ACTIVE)
                </span>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">Zero Cloud Video Stream</span>
            </div>

            {/* 3 Step Visual Pipeline */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-emerald-50 dark:bg-cyan-500/10 border border-emerald-200 dark:border-cyan-500/30 flex items-center justify-center text-emerald-600 dark:text-cyan-400 mb-3">
                  <Cpu className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono text-emerald-700 dark:text-cyan-400 uppercase font-bold">Input</div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100 mt-1">Camera Sensor</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  High-angle ceiling optical feed. Video memory remains locked in volatile RAM.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-emerald-50/70 dark:bg-cyan-950/40 border border-emerald-300 dark:border-cyan-500/40 text-center shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-emerald-100 dark:bg-cyan-500/20 border border-emerald-300 dark:border-cyan-400 flex items-center justify-center text-emerald-700 dark:text-cyan-300 mb-3">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono text-emerald-800 dark:text-cyan-300 uppercase font-bold">Process</div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100 mt-1">Local Edge AI Inference</div>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
                  Converts images into abstract skeletal centroids and bounding coordinates. Pixels deleted immediately.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center shadow-xs">
                <div className="w-10 h-10 mx-auto rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 uppercase font-bold">Output</div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100 mt-1">Anonymous Insights</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Aggregated footfall counts, queue lengths, dwell times. Completely zero PII or facial biometric markers.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                <span className="text-xs font-mono uppercase text-rose-600 dark:text-rose-400 font-bold">
                  TRADITIONAL CLOUD MONITORING (INADEQUATE)
                </span>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-semibold">High Compliance & Privacy Risk</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-center opacity-70">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase font-bold">Source</div>
                <div className="text-base font-bold text-slate-800 dark:text-slate-200 mt-1">Continuous CCTV</div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Raw streaming video captures faces and identifiable personal attributes.</p>
              </div>
              <div className="p-5 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-500/40 text-center">
                <div className="text-xs font-mono text-rose-600 dark:text-rose-400 uppercase font-bold">Vulnerability</div>
                <div className="text-base font-bold text-rose-800 dark:text-rose-200 mt-1">Public Cloud Streaming</div>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-2">Continuous gigabytes of unencrypted patron footage uploaded over external internet.</p>
              </div>
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-center opacity-70">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase font-bold">Exposure</div>
                <div className="text-base font-bold text-slate-800 dark:text-slate-200 mt-1">Personal Data Stored</div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Centralized video archives vulnerable to breach, GDPR fines, and patron surveillance pushback.</p>
              </div>
            </div>
          </div>
        )}

        {/* 4 Pillars of Trust Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="text-xs font-bold text-slate-900 dark:text-slate-200">100% Edge Inference</div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">Computer vision models run directly on local GPU accelerators in the store ceiling.</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="text-xs font-bold text-slate-900 dark:text-slate-200">No Facial Identification</div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">System strictly detects anonymous coordinate points. Face recognition is architecturally disabled.</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="text-xs font-bold text-slate-900 dark:text-slate-200">Zero Video Storage</div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">Frame buffers are flushed from volatile memory within 150 milliseconds of vector generation.</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="text-xs font-bold text-slate-900 dark:text-slate-200">Minimal Bandwidth</div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">Only sends lightweight JSON telemetry (kilobytes, not gigabytes), functioning during internet throttling.</div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, Navigation, Check, EyeOff } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

export const AccessibilitySection: React.FC = () => {
  const [resolvedObstruction, setResolvedObstruction] = useState(false);
  const { mode, themeConfig } = useTheme();

  const handleResolveObstruction = () => {
    setResolvedObstruction(true);
    confetti({
      particleCount: 25,
      spread: 40,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#10b981']
    });
  };

  return (
    <section id="accessibility" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center gap-2">
            <Navigation className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Inclusive Physical Infrastructure</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Aisle Obstruction & Path Accessibility.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Monitor pedestrian corridors, wheelchair clearance compliance, and emergency egress routes across Pondicherry and Chennai stores without tracking personal attributes.
          </p>
        </div>

        <div className="text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-1.5 rounded-lg flex items-center gap-2 shadow-xs">
          <EyeOff className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>ENVIRONMENTAL AUDIT ONLY · ZERO PII</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Alert Card */}
        <div className="lg:col-span-7 p-6 rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#080d1c] shadow-lg transition-colors">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span className="text-xs uppercase tracking-wider font-bold text-amber-700 dark:text-amber-300">
                ACTIVE ACCESSIBILITY ALERT
              </span>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-semibold">ZONE: AISLE 04 EGRESS</span>
          </div>

          <div className="mt-5 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Accessible pathway near Aisle 4 is partially obstructed.
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Ceiling computer vision identified a static replenishment cart intruding 0.48 meters into the designated 1.20-meter barrier-free corridor, restricting accessibility for wheelchair users, strollers, and emergency egress.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Measured Passage Clearance</div>
                <div className="text-base font-bold font-mono text-rose-600 dark:text-rose-400 mt-0.5">
                  {resolvedObstruction ? '1.50m (Clear)' : '0.72m (Restricted)'}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Mandated Standard</div>
                <div className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">≥ 1.20m Required</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-200">
                  Infrastructure Corrective Action:
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Signal Stockroom Lead via floor pager to clear pallet back to staging bay.
                </div>
              </div>

              {!resolvedObstruction ? (
                <button
                  onClick={handleResolveObstruction}
                  className="px-4 py-2 rounded-xl text-slate-950 font-bold text-xs whitespace-nowrap transition-colors cursor-pointer shadow-md active:scale-95"
                  style={{ backgroundColor: themeConfig.primary }}
                >
                  Confirm Obstruction Cleared
                </button>
              ) : (
                <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300 font-mono font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Pathway Clearance Restored</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4 Infrastructure Safeguards */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c] shadow-xs">
            <div className="text-xs font-bold text-slate-900 dark:text-slate-200 mb-1">Blocked Aisle Guard</div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Detects fallen merchandise, spillages, or cart pileups within 30 seconds of occurrence.
            </p>
            <div className="mt-2 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">Status: Clear</div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c] shadow-xs">
            <div className="text-xs font-bold text-slate-900 dark:text-slate-200 mb-1">Obstructed Entrance</div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Monitors automated sliding doors and ramp approach zones for unimpeded customer ingress.
            </p>
            <div className="mt-2 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">Status: Nominal</div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c] shadow-xs">
            <div className="text-xs font-bold text-slate-900 dark:text-slate-200 mb-1">Accessibility Path</div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Validates wheelchair turning circles (1.5m radius) at critical aisle intersections.
            </p>
            <div className="mt-2 text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold">Status: 1 Alert</div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c] shadow-xs">
            <div className="text-xs font-bold text-slate-900 dark:text-slate-200 mb-1">Anti-Crowd Pinchpoints</div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Flags excessive density in narrow corridors to avoid shopper anxiety and physical friction.
            </p>
            <div className="mt-2 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">Status: Monitored</div>
          </div>
        </div>
      </div>
    </section>
  );
};

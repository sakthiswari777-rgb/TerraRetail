import React from 'react';
import { Database, CheckCircle2, XCircle, ArrowRight, TrendingUp, Sparkles } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-3xl mb-10 sm:mb-12">
        <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2">
          Operational Challenge & Resolution
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display text-balance">
          Supermarkets generate massive data. <br />
          The bottleneck is turning it into immediate decisions.
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
          Physical store managers typically operate in reactive mode — discovering empty shelves only when customers leave empty-handed, or opening checkout counters after lines have already backed up into aisles.
        </p>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
        {/* Legacy Retail Tools */}
        <div className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C111E] flex flex-col justify-between shadow-xs transition-colors">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-wider">
              <XCircle className="w-4 h-4" />
              <span>Traditional Siloed Monitoring</span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              Fragmented reports, delayed alerts, and manual audits.
            </h3>

            <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="text-rose-500 font-bold shrink-0">✕</span>
                <span>Passive CCTV footage is recorded to local DVRs and only reviewed after theft or incidents.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-500 font-bold shrink-0">✕</span>
                <span>Inventory ERP counts theoretical inventory, completely blind to physical shelf voids or misplacements.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-500 font-bold shrink-0">✕</span>
                <span>Checkout lanes open only after customers experience long lines and cart abandonment spikes.</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 font-mono">
            Outcome: 4.8% lost retail sales annually to out-of-stock items and checkout delays.
          </div>
        </div>

        {/* TerraRetail Autonomous Solution */}
        <div className="p-6 sm:p-7 rounded-2xl border border-emerald-300 dark:border-emerald-500/40 bg-gradient-to-b from-emerald-50/70 to-white dark:from-[#0E1729] dark:to-[#0A101D] flex flex-col justify-between shadow-md transition-colors">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              <span>TerraRetail Autonomous Intelligence</span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              Predictive computer vision, live planograms, and automated dispatch.
            </h3>

            <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">✓</span>
                <span>Continuous optical shelf monitoring alerts staff to restock 20 minutes before shelves run empty.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">✓</span>
                <span>Predictive queue modeling anticipates customer surges 12 minutes in advance to spin up standby lanes.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">✓</span>
                <span>100% on-premise Edge GPU inference with zero video uploaded to external clouds and zero PII stored.</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-emerald-200 dark:border-slate-800/80 text-xs text-emerald-700 dark:text-emerald-400 font-mono font-bold">
            Outcome: 24% reduced queue dwell, 98% shelf availability, and immediate ROI.
          </div>
        </div>
      </div>
    </section>
  );
};

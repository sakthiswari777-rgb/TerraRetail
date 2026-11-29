import React from 'react';
import { ArrowRight, ChevronRight, LayoutDashboard, ShieldCheck, Video } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface FinalCtaProps {
  onEnterCommandCenter: () => void;
  onExplorePlatform: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaProps> = ({
  onEnterCommandCenter,
  onExplorePlatform
}) => {
  const { mode, themeConfig } = useTheme();

  return (
    <section className="relative py-24 px-6 lg:px-12 w-full max-w-[1520px] mx-auto text-center border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="relative z-10 max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Pondicherry & Chennai Enterprise Rollout Ready</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15] font-display text-balance">
          Transform Your Store Operations with Real-Time Computer Vision.
        </h2>

        <p className="text-slate-600 dark:text-slate-300 text-base max-w-xl mx-auto leading-relaxed">
          Deploy TerraRetail across your retail network with existing RTSP cameras. Prevent shelf voids, eliminate checkout queues, and synchronize cross-store inventory.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={onEnterCommandCenter}
            className="px-7 py-3.5 rounded-xl text-slate-950 font-bold text-sm transition-all shadow-lg active:scale-95 cursor-pointer flex items-center gap-2"
            style={{ backgroundColor: themeConfig.primary }}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Launch Live Command Center</span>
          </button>

          <button
            onClick={onExplorePlatform}
            className="px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
          >
            <span>Review Platform Architecture</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </div>
    </section>
  );
};

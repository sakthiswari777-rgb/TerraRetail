import React from 'react';
import { ArrowRight, ChevronRight, Video, ShieldCheck, Play, Sparkles, Building2, Eye } from 'lucide-react';
import { APP_ASSETS } from '../data/assets';
import { useTheme } from '../context/ThemeContext';

interface HeroProps {
  onEnterCommandCenter: () => void;
  onExplorePlatform: () => void;
  onJumpToVideo: () => void;
  onOpenDemoVideo: () => void;
}

export const HeroSection: React.FC<HeroProps> = ({
  onEnterCommandCenter,
  onExplorePlatform,
  onJumpToVideo,
  onOpenDemoVideo
}) => {
  const { mode, themeConfig } = useTheme();

  return (
    <section className="relative pt-12 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Matches Section 1 in user's image */}
        <div className="lg:col-span-6 space-y-6">
          {/* Main Title from Reference */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.08] font-display">
            The Future of Retail Excellence is Here
          </h1>

          {/* Highlight Badge Pill from Reference */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 text-xs font-bold text-emerald-700 dark:text-emerald-300 font-mono tracking-wide">
            <span>TERRARETAIL IS THE NEW OPERATING SYSTEM FOR STORE EXCELLENCE</span>
          </div>

          {/* Supporting Text from Reference */}
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
            TerraRetail AI and Edge Computer Vision combine forces, combining industry-leading shelf recognition and retail execution technology into one powerhouse built to drive store success in the field across Pondicherry & Chennai.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              onClick={onEnterCommandCenter}
              className="px-6 py-3.5 rounded-xl text-slate-950 font-bold text-sm transition-all shadow-lg active:scale-95 cursor-pointer flex items-center gap-2"
              style={{ backgroundColor: themeConfig.primary }}
            >
              <span>Explore Command Center</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenDemoVideo}
              className="px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all cursor-pointer flex items-center gap-2 shadow-xs group"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </div>
              <span>Watch Demo Video</span>
            </button>
          </div>

          {/* Enterprise Confidence Checklist */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <div className="text-slate-500 dark:text-slate-400 text-[11px]">Regional Network</div>
              <div className="font-bold text-slate-900 dark:text-slate-100 font-mono text-sm mt-0.5">
                12 Stores (Pdy/Che)
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-slate-400 text-[11px]">Hardware Feeds</div>
              <div className="font-bold text-slate-900 dark:text-slate-100 font-mono text-sm mt-0.5">
                258 Connected Cams
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-slate-400 text-[11px]">Edge Latency</div>
              <div className="font-bold text-slate-900 dark:text-slate-100 font-mono text-sm mt-0.5">
                &lt;15ms / Frame
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-slate-400 text-[11px]">Privacy Standard</div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 font-mono text-sm mt-0.5">
                100% Zero PII
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Video & Image Card with Shopper Scan (Matches reference image!) */}
        <div className="lg:col-span-6 relative">
          <div
            onClick={onOpenDemoVideo}
            className="relative rounded-3xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0E1424] overflow-hidden shadow-2xl group cursor-pointer"
          >
            {/* Shopper Scanning Shelf Image */}
            <img
              src={APP_ASSETS.shopperScanPhone}
              alt="Retail Shopper and Shelf Image Recognition"
              className="w-full h-[380px] sm:h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Gradient Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />

            {/* Top Left Status Tag */}
            <div className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-700 text-xs font-mono text-slate-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-bold">LIVE DEMO · PONDICHERRY & CHENNAI</span>
            </div>

            {/* Center Big Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-950/70 hover:bg-slate-950/90 border-2 border-emerald-400/80 text-white flex items-center justify-center backdrop-blur-md transition-all group-hover:scale-110 shadow-2xl">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 text-emerald-400 fill-current" />
              </div>
            </div>

            {/* Bottom Bar: Action prompt */}
            <div className="absolute bottom-4 inset-x-4 p-3.5 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800 flex items-center justify-between text-xs text-white">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-emerald-400" />
                <span className="font-semibold">Click to play enterprise demo & CCTV feed</span>
              </div>
              <span className="text-[11px] font-mono text-cyan-300 font-bold bg-cyan-950/80 px-2.5 py-1 rounded-md border border-cyan-800/60">
                FULL DEMO (4K)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

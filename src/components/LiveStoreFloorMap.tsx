import React, { useState, useEffect } from 'react';
import { INITIAL_ZONES } from '../data/mockRetailData';
import { StoreZone } from '../types/retail';
import { Users, Clock, TrendingUp, AlertCircle, Sparkles, Video, ShieldCheck, Box, MapPin } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const LiveStoreFloorMap: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<StoreZone>(INITIAL_ZONES[3]); // Default Aisle 05
  const [animatedParticles, setAnimatedParticles] = useState<{ id: number; x: number; y: number; speed: number; zone: string }[]>([]);
  const { mode, themeConfig } = useTheme();

  // Generate simulated anonymous customer particles moving in the store
  useEffect(() => {
    const particles = Array.from({ length: 36 }).map((_, i) => ({
      id: i,
      x: 15 + Math.random() * 70,
      y: 20 + Math.random() * 65,
      speed: 0.15 + Math.random() * 0.35,
      zone: i % 4 === 0 ? 'checkout' : i % 3 === 0 ? 'produce' : 'aisle5'
    }));
    setAnimatedParticles(particles);

    const interval = setInterval(() => {
      setAnimatedParticles(prev =>
        prev.map(p => {
          let newX = p.x + (Math.random() - 0.5) * 1.6 * p.speed;
          let newY = p.y + (Math.random() - 0.5) * 1.6 * p.speed;
          if (newX < 8) newX = 12;
          if (newX > 88) newX = 84;
          if (newY < 12) newY = 16;
          if (newY > 88) newY = 82;
          return { ...p, x: newX, y: newY };
        })
      );
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const getHeatmapColor = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low':
        return 'border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 hover:border-emerald-400';
      case 'medium':
        return 'border-amber-500/40 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 hover:border-amber-400';
      case 'high':
        return 'border-rose-500/50 bg-rose-50 dark:bg-rose-950/25 text-rose-700 dark:text-rose-300 hover:border-rose-400';
    }
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070c18] overflow-hidden shadow-xl transition-colors">
      {/* Top Header */}
      <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950/60">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              Interactive Digital Store Floor · Pondicherry Promenade Flagship
            </h3>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">White Town Foyer</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Click any zone to inspect real-time dwell times, traffic trends, and AI root-cause signals.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-slate-600 dark:text-slate-300">Low Traffic</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-slate-600 dark:text-slate-300">Medium</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="text-slate-600 dark:text-slate-300">Surge / Congestion</span>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-slate-500 font-mono text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Anonymous Vector Tracking</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Floor Blueprint Canvas */}
        <div className="lg:col-span-8 relative h-[420px] sm:h-[480px] bg-slate-900 dark:bg-[#050811] bg-enterprise-grid p-6 overflow-hidden">
          {/* Subtle perimeter border */}
          <div className="absolute inset-4 rounded-xl border border-slate-700/60 dark:border-slate-800/80 pointer-events-none" />

          {/* Zones */}
          {INITIAL_ZONES.map(zone => {
            const isSelected = selectedZone.id === zone.id;
            return (
              <button
                key={zone.id}
                onClick={() => setSelectedZone(zone)}
                style={{
                  left: `${zone.x}%`,
                  top: `${zone.y}%`,
                  width: `${zone.width}%`,
                  height: `${zone.height}%`,
                }}
                className={`absolute rounded-xl border p-2.5 text-left transition-all duration-200 cursor-pointer backdrop-blur-sm z-10 ${getHeatmapColor(
                  zone.activityLevel
                )} ${
                  isSelected
                    ? 'ring-2 ring-emerald-400 dark:ring-cyan-400 shadow-lg scale-[1.02]'
                    : 'opacity-90 hover:opacity-100'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate pr-1">
                    {zone.name.split('(')[0]}
                  </div>
                  <span className="text-[10px] font-mono uppercase px-1 py-0.5 rounded bg-black/20 dark:bg-black/40 text-slate-800 dark:text-slate-300 font-bold">
                    {zone.activityLevel}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-700 dark:text-slate-300">
                  <span className="flex items-center gap-1 font-mono font-bold">
                    <Users className="w-3 h-3 text-emerald-600 dark:text-cyan-400" /> {zone.currentShoppers}
                  </span>
                  <span className="font-mono text-emerald-600 dark:text-cyan-400 font-bold">{zone.trafficTrend}</span>
                </div>

                {zone.inventoryStatus === 'Replenishment Alert' && (
                  <div className="mt-1 text-[10px] text-amber-700 dark:text-amber-300 font-bold truncate flex items-center gap-1">
                    <AlertCircle className="w-2.5 h-2.5 shrink-0" /> Low Stock
                  </div>
                )}
              </button>
            );
          })}

          {/* Animated Customer Dots (Anonymous particles) */}
          {animatedParticles.map(p => (
            <div
              key={p.id}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                transition: 'all 0.3s ease-out',
              }}
              className="absolute w-2 h-2 rounded-full bg-emerald-400 dark:bg-cyan-400 shadow-xs pointer-events-none z-20"
            />
          ))}

          {/* Staff Avatars */}
          <div
            style={{ left: '78%', top: '70%' }}
            className="absolute z-20 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-[10px] text-emerald-300 font-mono flex items-center gap-1 pointer-events-none font-bold"
          >
            <span>Staff Lead (Bay)</span>
          </div>

          <div
            style={{ left: '16%', top: '40%' }}
            className="absolute z-20 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-[10px] text-emerald-300 font-mono flex items-center gap-1 pointer-events-none font-bold"
          >
            <span>Staff (Produce)</span>
          </div>

          {/* Floor Labels */}
          <div className="absolute bottom-6 left-8 text-[11px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest pointer-events-none">
            Main Entrance Foyer (Pondicherry Promenade)
          </div>
          <div className="absolute top-6 right-8 text-[11px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest pointer-events-none">
            Aisle 01 — 07 West Wing
          </div>
        </div>

        {/* Zone Contextual Intelligence Sidebar */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090e1c] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-xs uppercase tracking-wider text-emerald-600 dark:text-cyan-400 font-bold">
                Zone Telemetry
              </span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-semibold">
                Camera #CAM-0{selectedZone.name.length % 9 + 1}
              </span>
            </div>

            <div className="mt-4">
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">{selectedZone.name}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Monitored via ceiling Edge AI pod at Pondicherry Promenade with on-device skeletal vectorization.
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <Users className="w-3.5 h-3.5 text-emerald-600 dark:text-cyan-400" />
                  <span>Patrons</span>
                </div>
                <div className="text-xl font-bold font-mono text-slate-900 dark:text-slate-100">
                  {selectedZone.currentShoppers}
                </div>
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold mt-0.5">
                  {selectedZone.trafficTrend} vs baseline
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span>Avg Dwell</span>
                </div>
                <div className="text-xl font-bold font-mono text-slate-900 dark:text-slate-100">
                  {selectedZone.avgDwellTimeMinutes}m
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                  Target: 3.5m
                </div>
              </div>
            </div>

            {/* AI Contextual Insight Card */}
            <div className="mt-4 p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-cyan-400 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Optical Diagnosis</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedZone.aiInsight}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 mt-6 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Inventory Status:</span>
            <span
              className={`font-semibold font-mono ${
                selectedZone.inventoryStatus === 'Optimal'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {selectedZone.inventoryStatus}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

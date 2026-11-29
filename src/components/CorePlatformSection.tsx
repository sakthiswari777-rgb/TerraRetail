import React, { useState } from 'react';
import { Users, Package, Clock, ShieldCheck, ChevronRight, Activity, TrendingUp, AlertTriangle, Sparkles, CheckCircle2 } from 'lucide-react';
import { APP_ASSETS } from '../data/assets';
import { useTheme } from '../context/ThemeContext';

export const CorePlatformSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'shopper' | 'inventory' | 'queue' | 'ops'>('shopper');
  const { mode, themeConfig } = useTheme();

  const capabilities = [
    {
      id: 'shopper',
      title: 'Shopper Intelligence',
      subtitle: 'Footfall, movement, dwell time & zone heatmaps',
      image: APP_ASSETS.freshProduce,
      imageBadge: 'CAM-02 · Fresh Produce & Organics (Pondicherry)',
      icon: Users,
      themeColor: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      borderColor: 'border-emerald-500/40',
      bullets: [
        'Real-time corridor footfall velocity and directional shopping intent',
        'Zonal dwell-time benchmarking vs historical department averages',
        'Endcap interaction conversion vs passive aisle walk-throughs',
        'Predictive peak-hour inflow modeling for floor staff readiness'
      ],
      demoStat: { label: 'Live Store Traffic', value: '1,540 shoppers', trend: '+18% vs Monday baseline' },
      visualNote: 'Tracks anonymous centroids without facial biometric identifiers.'
    },
    {
      id: 'inventory',
      title: 'Inventory Intelligence',
      subtitle: 'Stock levels, shelf voids & automated replenishment alerts',
      image: APP_ASSETS.shelfProducts,
      imageBadge: 'CAM-03 · Central Dairy Planogram (Chennai)',
      icon: Package,
      themeColor: 'from-blue-500/20 via-indigo-500/10 to-transparent',
      borderColor: 'border-blue-500/40',
      bullets: [
        'Computer vision shelf-planar fill audit across 14,000+ SKUs',
        'Automatic planogram compliance and out-of-stock void detection',
        'Dynamic run-rate prediction correlating footfall with depletion',
        'Autonomous stockroom restock ticket dispatch with SKU batches'
      ],
      demoStat: { label: 'Audited Shelf Voids', value: '12 low-stock SKUs', trend: 'Replenishment dispatched' },
      visualNote: 'Optical depth sensors prevent revenue leakage before customer shelf arrival.'
    },
    {
      id: 'queue',
      title: 'Queue Intelligence',
      subtitle: 'Service duration, counter utilization & predictive congestion',
      image: APP_ASSETS.selfCheckout,
      imageBadge: 'CAM-04 · Checkout Bay 01–04 (Pdy/Che)',
      icon: Clock,
      themeColor: 'from-amber-500/20 via-rose-500/10 to-transparent',
      borderColor: 'border-amber-500/40',
      bullets: [
        'Live head-count queue telemetry across all active checkout bays',
        'POS scan velocity fusion with basket size distribution',
        '12-minute forward predictive congestion forecasting',
        'Automated lane-opening recommendation to prevent queue abandonments'
      ],
      demoStat: { label: 'Peak Bay Wait Time', value: '3.8 min (Mitigated)', trend: '↓ 24% with Counter 04' },
      visualNote: 'Eliminates checkout friction before customers experience long lines.'
    },
    {
      id: 'ops',
      title: 'Operational Intelligence',
      subtitle: 'Staff allocation, bottlenecks, accessibility & energy',
      image: APP_ASSETS.edgeSensor,
      imageBadge: 'IoT Mesh & Edge Pod Hardware (ECR Cluster)',
      icon: ShieldCheck,
      themeColor: 'from-teal-500/20 via-emerald-500/10 to-transparent',
      borderColor: 'border-teal-500/40',
      bullets: [
        'Real-time floor staff distribution vs active congestion hotspots',
        'Corridor accessibility obstruction alerts (wheelchair & egress clearance)',
        'Adaptive HVAC & luminaire eco-dimming during low-occupancy windows',
        'Unsupervised spatial anomaly detection with neutral causal attribution'
      ],
      demoStat: { label: 'Facility Energy Save', value: '14.2 kWh saved today', trend: '87% overall efficiency' },
      visualNote: 'Unifies physical facility telemetry into a single operational command plane.'
    }
  ];

  const currentCap = capabilities.find(c => c.id === activeTab) || capabilities[0];

  return (
    <section id="core-intelligence" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Four Architectural Pillars</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Core Intelligence Platform
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            TerraRetail AI unifies shopper movement, shelf health, checkout queues, and physical store operations across Pondicherry and Chennai into a synchronized operating system.
          </p>
        </div>

        {/* Interactive Segmented Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
          {capabilities.map(cap => (
            <button
              key={cap.id}
              onClick={() => setActiveTab(cap.id as any)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeTab === cap.id
                  ? 'text-slate-950 font-bold shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
              style={activeTab === cap.id ? { backgroundColor: themeConfig.primary } : {}}
            >
              {cap.title}
            </button>
          ))}
        </div>
      </div>

      {/* Large Visual Feature Block with High-Fidelity Retail Image */}
      <div className={`p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060c1a] shadow-xl transition-all duration-300`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Capability Content */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-sm"
                style={{ backgroundColor: themeConfig.primary }}
              >
                <currentCap.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 font-display">{currentCap.title}</h3>
                <div className="text-xs text-slate-500 dark:text-slate-400">{currentCap.subtitle}</div>
              </div>
            </div>

            <ul className="space-y-3 pt-2">
              {currentCap.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Metric pill */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
              <div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{currentCap.demoStat.label}</div>
                <div className="text-xl font-bold font-mono text-slate-900 dark:text-cyan-300 mt-0.5">
                  {currentCap.demoStat.value}
                </div>
              </div>
              <div className="text-right text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                {currentCap.demoStat.trend}
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
              Privacy Guard: {currentCap.visualNote}
            </div>
          </div>

          {/* Right: Live Retail Scene Image with AI Bounding Box Overlays */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl group">
            <img
              src={currentCap.image}
              alt={currentCap.title}
              className="w-full h-72 sm:h-84 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Scrim & grid */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
            
            {/* Camera Tag Badge */}
            <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-700/80 text-[11px] font-mono text-emerald-300 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{currentCap.imageBadge}</span>
            </div>

            {/* Bottom Caption Overlay */}
            <div className="absolute bottom-3 inset-x-3 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800 text-xs flex items-center justify-between">
              <span className="text-slate-200 font-medium">Real-Time Optical Telemetry</span>
              <span className="text-emerald-400 font-mono text-[11px]">100% On-Premise GPU</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

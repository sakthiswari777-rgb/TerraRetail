import React from 'react';
import { Layers, ArrowDown, Cpu, Eye, Network, Smartphone, Database, CheckCircle2 } from 'lucide-react';

export const PlatformArchitectureSection: React.FC = () => {
  const tiers = [
    {
      step: '01',
      title: 'Physical Store Layer',
      subtitle: 'In-Store Physical Signals & Feeds',
      items: ['Ceiling Optical Cameras', 'IoT Environmental Sensors', 'POS Checkout Streams', 'Warehouse ERP / Inventory'],
      icon: Eye,
      color: 'border-slate-700 bg-slate-900/60 text-slate-200'
    },
    {
      step: '02',
      title: 'Edge Intelligence Pods',
      subtitle: 'On-Premise Real-Time Inference',
      items: ['Low-Latency Computer Vision', 'Centroid & Vector Generation', 'Event & Boundary Detection', 'Privacy Scrubbing (RAM Flushing)'],
      icon: Cpu,
      color: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300'
    },
    {
      step: '03',
      title: 'Retail Intelligence Layer',
      subtitle: 'Predictive & Causal Reasoning',
      items: ['Predictive Queue Forecasting', 'Causal Root-Cause Engine', 'Spatial Anomaly Detection', 'Inventory Depletion Velocity'],
      icon: Network,
      color: 'border-blue-500/40 bg-blue-950/20 text-blue-300'
    },
    {
      step: '04',
      title: 'Decision & Action Layer',
      subtitle: 'Managerial Execution & Feedback',
      items: ['Prioritized Recommendations', 'Natural AI Store Copilot', '3D Digital Twin Simulator', 'Cross-Store Network Balancing'],
      icon: Smartphone,
      color: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
    }
  ];

  return (
    <section id="architecture" className="py-20 px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-800">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="text-xs uppercase tracking-widest text-emerald-400 font-semibold mb-2">
          End-to-End System Design
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
          Four-Tier Enterprise Architecture.
        </h2>
        <p className="text-slate-300 text-base mt-2">
          Engineered to bridge physical supermarket optical sensors with explainable decision support and floor associates.
        </p>
      </div>

      <div className="space-y-4 max-w-4xl mx-auto">
        {tiers.map((tier, index) => {
          const IconComponent = tier.icon;
          return (
            <React.Fragment key={tier.step}>
              <div className={`p-6 rounded-2xl border ${tier.color} transition-all shadow-lg`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-slate-950/70 border border-slate-700/80 flex items-center justify-center font-mono font-bold text-xs">
                      {tier.step}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-100">{tier.title}</h3>
                      <div className="text-xs text-slate-400">{tier.subtitle}</div>
                    </div>
                  </div>

                  <IconComponent className="w-5 h-5 opacity-70" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-800/80">
                  {tier.items.map((item, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-slate-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {index < tiers.length - 1 && (
                <div className="flex justify-center my-0.5">
                  <div className="w-0.5 h-4 bg-gradient-to-b from-cyan-500/50 to-slate-700 flex items-center justify-center">
                    <ArrowDown className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
};

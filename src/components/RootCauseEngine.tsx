import React, { useState } from 'react';
import { Network, ArrowDown, Sparkles, CheckCircle2, ChevronRight, Activity, Cpu, Layers } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface CauseNode {
  id: string;
  title: string;
  category: 'Trigger' | 'Operational Factor' | 'System Constraint' | 'Consequence' | 'Decision';
  value: string;
  impactScore: string;
  description: string;
  statusColor: string;
}

export const RootCauseEngine: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string>('node-1');
  const { mode, themeConfig } = useTheme();

  const nodes: CauseNode[] = [
    {
      id: 'node-1',
      title: 'Inflow Traffic Surge',
      category: 'Trigger',
      value: '+23% Above Baseline',
      impactScore: '35% weight',
      description: 'Entrance computer vision edge camera detected an influx of 142 shoppers between 10:30 AM and 10:45 AM, exceeding the projected hourly index.',
      statusColor: 'border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300'
    },
    {
      id: 'node-2',
      title: 'Transaction Scan Latency',
      category: 'Operational Factor',
      value: '+12% Per Customer',
      impactScore: '28% weight',
      description: 'POS telemetry signals higher basket item count (18.4 items average vs standard 8.1 items) requiring additional scan and bag packing duration.',
      statusColor: 'border-amber-500/40 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300'
    },
    {
      id: 'node-3',
      title: 'Counter Resource Bottleneck',
      category: 'System Constraint',
      value: '3 of 4 Counters Active',
      impactScore: '22% weight',
      description: 'Counter 04 is currently unstaffed due to scheduled inventory shift rotation. Available servicing bandwidth capped at 36 customers/hour.',
      statusColor: 'border-rose-500/40 bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-300'
    },
    {
      id: 'node-4',
      title: 'Forecasted Queue Overflow',
      category: 'Consequence',
      value: 'Wait Time > 8.9 min',
      impactScore: 'Risk: High',
      description: 'Simulated queue dynamics indicate Counter 03 queue will spill over into the main entrance corridor within 12 minutes unless counter capacity expands.',
      statusColor: 'border-rose-500/50 bg-rose-100 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
    },
    {
      id: 'node-5',
      title: 'AI Decision Recommendation',
      category: 'Decision',
      value: 'Spin Up Counter 04',
      impactScore: '94% Confidence',
      description: 'Rebalance checkout bay capacity by opening Counter 04 for 20 minutes with standby staff member. Projected wait time drops by 24%.',
      statusColor: 'border-emerald-500/50 bg-emerald-100 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300'
    }
  ];

  const activeNodeData = nodes.find(n => n.id === selectedNode) || nodes[0];

  return (
    <section id="root-cause" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2">
          Explainable Causal Attribution
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
          Root-Cause Operational Attribution.
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
          Trace operational bottlenecks back to their originating triggers. Connect entrance footfall velocity, average basket item count, and counter availability.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cause-and-Effect Flow Tree */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1 mb-2">
            <span className="font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Causal Graph Pipeline
            </span>
            <span className="font-mono text-slate-400">Directed Acyclic Graph (DAG)</span>
          </div>

          {nodes.map((node, index) => {
            const isSelected = selectedNode === node.id;
            return (
              <React.Fragment key={node.id}>
                <button
                  onClick={() => setSelectedNode(node.id)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between group cursor-pointer shadow-xs ${
                    isSelected
                      ? `${node.statusColor} ring-2 ring-emerald-500 shadow-md scale-[1.01]`
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                        isSelected ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      0{index + 1}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono font-bold">
                          {node.category}
                        </span>
                        <span className="text-slate-300 dark:text-slate-600">·</span>
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {node.title}
                        </span>
                      </div>
                      <div className="text-sm font-semibold font-mono text-slate-800 dark:text-slate-200 mt-0.5">
                        {node.value}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 hidden sm:inline font-semibold">
                      {node.impactScore}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" />
                  </div>
                </button>

                {index < nodes.length - 1 && (
                  <div className="flex justify-center my-1">
                    <div className="w-0.5 h-4 bg-gradient-to-b from-emerald-500/60 to-slate-400 dark:to-slate-700 flex items-center justify-center">
                      <ArrowDown className="w-3 h-3 text-emerald-500 shrink-0" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Node Deep Dive Inspector */}
        <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c] shadow-lg transition-colors">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-cyan-400" />
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-700 dark:text-cyan-300">
                Causal Factor Inspector
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold">Node ID: {activeNodeData.id}</span>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-emerald-600 dark:text-cyan-400 font-mono font-bold">
                {activeNodeData.category}
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                {activeNodeData.title}
              </h3>
              <div className="text-sm font-mono text-emerald-600 dark:text-emerald-400 mt-1 font-bold">
                Measured State: {activeNodeData.value}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeNodeData.description}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Correlation Coefficient</div>
                <div className="text-sm font-bold font-mono text-emerald-600 dark:text-cyan-400 mt-0.5">0.892 (Strong)</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/80">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Inference Latency</div>
                <div className="text-sm font-bold font-mono text-slate-800 dark:text-slate-200 mt-0.5">24ms Edge</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-gradient-to-r dark:from-cyan-950/40 dark:to-blue-950/40 border border-emerald-200 dark:border-cyan-500/25">
              <div className="text-xs font-bold text-emerald-800 dark:text-cyan-300 mb-1">
                Explainable Decision Logic
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Unlike black-box models, TerraRetail AI provides an auditable chain of evidence from edge camera pixels to store manager notifications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

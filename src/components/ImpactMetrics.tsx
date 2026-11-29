import React from 'react';
import { TrendingUp, Zap, Clock, Users, BarChart3, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ImpactMetrics: React.FC = () => {
  const { mode, themeConfig } = useTheme();

  const metrics = [
    {
      value: '94%',
      label: 'Store Health Index',
      detail: 'Operational uptime, planogram compliance & safety score',
      trend: '+6.2% vs baseline',
      icon: BarChart3
    },
    {
      value: '87%',
      label: 'Energy Efficiency',
      detail: 'Adaptive smart lighting & refrigeration optimization',
      trend: '14.2 kWh daily save',
      icon: Zap
    },
    {
      value: '24%',
      label: 'Predicted Queue Reduction',
      detail: 'Early standby cashier deployment before bay congestion',
      trend: '-5.1 min avg wait',
      icon: Clock
    },
    {
      value: '31%',
      label: 'Congestion Reduction',
      detail: 'Dynamic aisle re-routing & promotional display rebalance',
      trend: 'Smooth shopper velocity',
      icon: Users
    },
    {
      value: '18%',
      label: 'Peak-Hour Traffic Insight',
      detail: 'Inflow predictive modeling for staffing shift accuracy',
      trend: '94.8% confidence',
      icon: TrendingUp
    }
  ];

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2">
            Operational Benchmarks
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Measurable Operational Impact.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Operational gains achieved across hypermarket networks in Pondicherry and Chennai using edge computer vision and proactive dispatch.
          </p>
        </div>

        {/* Mandatory Transparency Disclaimer */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 shadow-xs">
          <AlertCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>SIMULATED BENCHMARK DATA</span>
        </div>
      </div>

      {/* Metrics 5-Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C111E] hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between shadow-xs hover:shadow-md"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight tabular-nums">
                  {m.value}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-200 mt-1">
                  {m.label}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  {m.detail}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                {m.trend}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

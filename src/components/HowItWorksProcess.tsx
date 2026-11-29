import React, { useState } from 'react';
import { Eye, Brain, TrendingUp, Sliders, Sparkles, RefreshCw, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const HowItWorksProcess: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const { mode, themeConfig } = useTheme();

  const steps = [
    {
      num: '01',
      title: 'SEE',
      lead: 'Observe Store Conditions',
      desc: 'Ceiling computer vision pods, smart cameras, and environmental IoT sensors observe continuous spatial events without collecting personal data.',
      icon: Eye,
      metric: '30 FPS Vector Capture',
      detail: 'Local GPU inference tracks footfall centroids and planar shelf fill rates.'
    },
    {
      num: '02',
      title: 'UNDERSTAND',
      lead: 'Identify Patterns & Causes',
      desc: 'Edge AI correlates dwell clusters, transaction duration, and shelf depletion to isolate operational bottlenecks and root triggers.',
      icon: Brain,
      metric: '94.8% Causal Precision',
      detail: 'Distinguishes between genuine interest vs navigation confusion.'
    },
    {
      num: '03',
      title: 'PREDICT',
      lead: 'Forecast Future States',
      desc: 'Time-series forecasting projects checkout queue surges 12–15 minutes ahead and forecasts out-of-stock events before shelves run empty.',
      icon: TrendingUp,
      metric: '12-Minute Horizon',
      detail: 'Anticipates queue build-ups based on aisle shopping progress.'
    },
    {
      num: '04',
      title: 'SIMULATE',
      lead: 'Test Within Digital Twin',
      desc: 'Store managers simulate operational actions (opening lanes, reassigning stockers) inside the 3D twin to evaluate outcomes risk-free.',
      icon: Sliders,
      metric: 'Zero-Risk Virtual Test',
      detail: 'Models counter flow rebalance before cashiers are paged.'
    },
    {
      num: '05',
      title: 'RECOMMEND',
      lead: 'Prioritize Prescriptions',
      desc: 'Delivers explainable, ranked recommendations with quantified business impact and required staff action directly to floor tablets.',
      icon: Sparkles,
      metric: 'Ranked Interventions',
      detail: 'Includes reason, impact estimate, and confidence rating.'
    },
    {
      num: '06',
      title: 'LEARN',
      lead: 'Continuous Reinforcement',
      desc: 'Closed-loop feedback assesses real outcomes against simulated predictions to continually refine the store-specific recommendation engine.',
      icon: RefreshCw,
      metric: 'Reinforced Edge Model',
      detail: 'Adapts to seasonality, promotional setups, and staff efficiency.'
    }
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2">
          Closed-Loop Platform Architecture
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
          How TerraRetail Operates.
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2">
          A continuous closed-loop intelligence cycle turning raw optical feeds into verified operational actions.
        </p>
      </div>

      {/* Horizontal Step Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3.5 mb-8">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isSelected = activeStep === idx;
          return (
            <button
              key={step.num}
              onClick={() => setActiveStep(idx)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-full shadow-xs ${
                isSelected
                  ? 'border-emerald-500 bg-white dark:bg-[#121B2F] ring-2 ring-emerald-500/50 shadow-md'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C111E] hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-mono font-bold ${isSelected ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                    {step.num}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isSelected ? 'text-slate-950 font-bold' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                    style={isSelected ? { backgroundColor: themeConfig.primary } : {}}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="text-sm font-bold text-slate-900 dark:text-slate-100 tracking-tight font-display">
                  {step.title}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 font-medium mt-0.5">
                  {step.lead}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold">
                {step.metric}
              </div>
            </button>
          );
        })}
      </div>

      {/* Deep Dive on Active Step */}
      <div className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C111E] flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-md transition-colors">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase font-semibold">
            <span>Stage {steps[activeStep].num} Deep Dive</span>
            <span>·</span>
            <span>{steps[activeStep].title}</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{steps[activeStep].lead}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {steps[activeStep].desc}
          </p>
          <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 pt-1 font-semibold">
            Operational Mechanism: {steps[activeStep].detail}
          </div>
        </div>

        <button
          onClick={() => setActiveStep((activeStep + 1) % steps.length)}
          className="self-start sm:self-center px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer shrink-0 shadow-xs"
        >
          <span>Next Stage ({steps[(activeStep + 1) % steps.length].title})</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
};

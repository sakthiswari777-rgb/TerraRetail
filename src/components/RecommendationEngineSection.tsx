import React, { useState } from 'react';
import { INITIAL_RECOMMENDATIONS } from '../data/mockRetailData';
import { Recommendation } from '../types/retail';
import { CheckCircle2, Sliders, XCircle, ArrowRight, Sparkles, AlertCircle, Play } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

export const RecommendationEngineSection: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>(INITIAL_RECOMMENDATIONS);
  const [activeModalRec, setActiveModalRec] = useState<Recommendation | null>(null);
  const { mode, themeConfig } = useTheme();

  const handleSimulate = (recId: string) => {
    setRecommendations(prev =>
      prev.map(r => (r.id === recId ? { ...r, status: 'simulated' } : r))
    );
    confetti({
      particleCount: 30,
      spread: 45,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#10b981']
    });
  };

  const handleDismiss = (recId: string) => {
    setRecommendations(prev =>
      prev.map(r => (r.id === recId ? { ...r, status: 'dismissed' } : r))
    );
  };

  return (
    <section id="recommendations" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2">
            Action & Dispatch Engine
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Prioritized Operational Recommendations.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Ranks real-time store tasks by business impact, urgency, and available staff bandwidth. Human operators retain final execution control.
          </p>
        </div>

        <div className="text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-1.5 rounded-lg shadow-xs">
          5 ACTIVE TASKS · SUPERVISED DISPATCH
        </div>
      </div>

      <div className="space-y-4">
        {recommendations.map(rec => {
          const isDismissed = rec.status === 'dismissed';
          const isSimulated = rec.status === 'simulated';

          return (
            <div
              key={rec.id}
              className={`p-5 rounded-2xl border transition-all shadow-xs ${
                isDismissed
                  ? 'border-slate-200 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-950/40 opacity-40'
                  : isSimulated
                  ? 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/15'
                  : rec.priority === 'high'
                  ? 'border-emerald-200 dark:border-cyan-500/30 bg-white dark:bg-[#080d1c]'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1c]'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                        rec.priority === 'high'
                          ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30'
                          : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30'
                      }`}
                    >
                      {rec.priority} Priority
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-semibold">{rec.category}</span>
                    <span className="text-slate-300 dark:text-slate-600">·</span>
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                      {rec.confidenceScore}% Confidence
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{rec.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                    <strong className="text-slate-800 dark:text-slate-400">Reason:</strong> {rec.reason}
                  </p>
                  <div className="text-xs text-emerald-700 dark:text-cyan-300">
                    <strong className="text-slate-800 dark:text-slate-400">Expected Impact:</strong> {rec.expectedImpact}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 pt-2 lg:pt-0">
                  <button
                    onClick={() => setActiveModalRec(rec)}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                  >
                    Review
                  </button>

                  <button
                    onClick={() => handleSimulate(rec.id)}
                    disabled={isDismissed}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                      isSimulated
                        ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/40'
                        : 'text-slate-950 shadow-md active:scale-95'
                    }`}
                    style={!isSimulated ? { backgroundColor: themeConfig.primary } : {}}
                  >
                    {isSimulated ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Simulated</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 fill-current" />
                        <span>Simulate</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleDismiss(rec.id)}
                    className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer"
                    title="Dismiss"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {isSimulated && (
                <div className="mt-3 pt-3 border-t border-emerald-200 dark:border-emerald-500/20 text-xs font-mono text-emerald-700 dark:text-emerald-300 flex items-center justify-between font-semibold">
                  <span>Digital Twin verified: Safe to execute with zero secondary bottlenecks.</span>
                  <span>Impact validated: +94.2%</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-center text-xs text-slate-500">
        Strict Governance: TerraRetail AI operates as a Decision Support System (DSS). No physical gates, registers, or staff shifts execute without human authorization.
      </div>

      {/* Review Modal */}
      {activeModalRec && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-xs font-mono uppercase text-emerald-600 dark:text-cyan-400 font-bold">
                Operational Recommendation Review
              </span>
              <button
                onClick={() => setActiveModalRec(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3.5 text-xs text-slate-700 dark:text-slate-300">
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">{activeModalRec.title}</h4>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500 dark:text-slate-400 mb-1">Prescribed Action:</div>
                <div className="font-bold text-slate-900 dark:text-slate-100">{activeModalRec.suggestedAction}</div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500 dark:text-slate-400">Confidence Rating</div>
                  <div className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                    {activeModalRec.confidenceScore}%
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500 dark:text-slate-400">Target Area</div>
                  <div className="text-base font-bold font-mono text-blue-600 dark:text-cyan-400 mt-1">
                    {activeModalRec.category}
                  </div>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                TerraRetail AI estimated that implementing this suggestion within 15 minutes mitigates peak congestion and eliminates customer dwell penalties.
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
              <button
                onClick={() => setActiveModalRec(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

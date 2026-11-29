import React, { useState } from 'react';
import { Send, Bot, User, Sparkles, CornerDownLeft, ArrowRight, CheckCircle2, TrendingUp, AlertTriangle } from 'lucide-react';
import { CopilotMessage } from '../types/retail';
import { useTheme } from '../context/ThemeContext';

export const AiStoreCopilot: React.FC = () => {
  const { mode, themeConfig } = useTheme();

  const initialMessages: CopilotMessage[] = [
    {
      id: 'msg-1',
      sender: 'assistant',
      timestamp: '11:00 AM',
      text: 'Good morning. I am your TerraRetail AI Operations Copilot for the Pondicherry & Chennai retail network. All 258 edge cameras and telemetry streams across 12 hypermarkets are active. How can I assist store management right now?'
    },
    {
      id: 'msg-2',
      sender: 'user',
      timestamp: '11:01 AM',
      text: 'Why is Counter 3 congested at Pondicherry Flagship?'
    },
    {
      id: 'msg-3',
      sender: 'assistant',
      timestamp: '11:01 AM',
      text: 'Counter 3 congestion at Pondicherry Promenade (White Town) is primarily caused by an 11:00 AM footfall spike (+23%), extended scan time (+12%) due to large bulk grocery baskets, and only 3 open lanes. Opening standby Counter 4 for approximately 20 minutes is projected to reduce patron queue wait by 24%.',
      dataHighlights: [
        { label: 'Active Queue', value: '11 shoppers', trend: '+4 vs 15m ago' },
        { label: 'Avg Wait', value: '8.9 minutes', trend: 'High Risk' },
        { label: 'Projected Relief', value: '3.8 minutes', trend: 'With Counter 4' }
      ],
      actionRecommendation: {
        actionText: 'Assign standby cashier P. Verma to Counter 04 (Pondicherry Promenade)',
        impactText: 'Est. 24% queue reduction & 31% congestion drop within 8 minutes'
      },
      suggestedNextSteps: [
        'Simulate Counter 04 deployment in 3D Virtual Twin',
        'Review current cashier shift schedule',
        'Check Aisle 04 incoming customer density'
      ]
    }
  ];

  const [messages, setMessages] = useState<CopilotMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const suggestedPrompts = [
    'Why is Counter 3 congested at Pondicherry Flagship?',
    'Which areas need immediate attention in Chennai Express Avenue?',
    'Which products need replenishment across Pondicherry stores?',
    'Which store has excess inventory for inter-city transfer?',
    'How can I reduce facility lighting costs in Aisle 07?'
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: CopilotMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      timestamp: '11:05 AM',
      text: text
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      let botResponse: CopilotMessage;

      if (text.toLowerCase().includes('immediate attention') || text.toLowerCase().includes('areas') || text.toLowerCase().includes('chennai')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          timestamp: '11:05 AM',
          text: 'Two zones currently trigger attention thresholds: (1) Chennai Express Avenue Superhub: Checkout Bay Lane 3 has 11 waiting patrons with 8.9m projected dwell; (2) Pondicherry Promenade Aisle 05 (Personal Care) has footfall 3.2× above historical Monday baseline near the promotional endcap.',
          dataHighlights: [
            { label: 'Chennai Counter 3', value: '8.9 min wait', trend: 'Critical' },
            { label: 'Pondicherry Aisle 5', value: '3.2× baseline', trend: 'Congested' }
          ],
          actionRecommendation: {
            actionText: 'Deploy Counter 04 in Chennai and reposition Pondicherry Aisle 5 promo stand +1.5m',
            impactText: 'Restores nominal pedestrian velocity across central corridors'
          }
        };
      } else if (text.toLowerCase().includes('replenishment') || text.toLowerCase().includes('products')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          timestamp: '11:05 AM',
          text: 'Organic Whole Milk on Shelf 4-B at Pondicherry Promenade has depleted to 20% capacity. With 28 active shoppers currently browsing dairy, stockout is projected within 22 minutes if replenishment is delayed.',
          dataHighlights: [
            { label: 'Current Stock', value: '14 cartons', trend: 'Depleted' },
            { label: 'Depletion Rate', value: '1.2 units/min', trend: 'Peak Surge' }
          ],
          actionRecommendation: {
            actionText: 'Dispatch stockroom associate with batch #419 to Shelf 4-B (Aisle 04)',
            impactText: 'Prevents out-of-stock revenue loss of approx. 42 units over next 60 min'
          }
        };
      } else if (text.toLowerCase().includes('excess inventory') || text.toLowerCase().includes('transfer') || text.toLowerCase().includes('store')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          timestamp: '11:05 AM',
          text: 'Cross-store analytics detected that Pondicherry Promenade Flagship (White Town) has 14 days of surplus stock for Artisanal Cold-Pressed Olive Oil (180 units), while Chennai Express Avenue Superhub (Royapettah) has only 1.2 days remaining due to heavy weekend grocery volume.',
          dataHighlights: [
            { label: 'Pondicherry Surplus', value: '180 units', trend: '+14 days' },
            { label: 'Chennai Deficit', value: '12 units', trend: '1.2 days left' }
          ],
          actionRecommendation: {
            actionText: 'Draft inter-city transfer manifest #ECR-8920: 60 units from Pondicherry to Chennai',
            impactText: 'Rebalances stock health along ECR corridor in 2h 45m without distributor lead delay'
          }
        };
      } else if (text.toLowerCase().includes('lighting') || text.toLowerCase().includes('costs') || text.toLowerCase().includes('reduce')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          timestamp: '11:05 AM',
          text: 'Operational analysis flags Aisle 07 (Household): occupancy has remained under 5% for 45 minutes while overhead high-intensity luminaires run at 100%. Activating adaptive eco-dimming will yield 14 kWh energy reduction today.',
          dataHighlights: [
            { label: 'Aisle 7 Occupancy', value: '3 shoppers/hr', trend: 'Low' },
            { label: 'Energy Waste', value: '14 kWh/day', trend: 'Recoverable' }
          ],
          actionRecommendation: {
            actionText: 'Apply AI smart eco-dimming preset (50% ambient) to Aisle 07',
            impactText: 'Saves 8.4% facility lighting load while maintaining OSHA compliant security lumens'
          }
        };
      } else {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          timestamp: '11:05 AM',
          text: `Analysis complete for "${text}": Edge AI telemetry across Pondicherry & Chennai clusters indicates nominal operations with high store health (94% average). Two proactive actions are queued in checkout dispatch and dairy replenishment.`,
          dataHighlights: [
            { label: 'Network Health', value: '94%', trend: 'Optimal' },
            { label: 'Pdy/Che Footfall', value: '1,540 / 2,480', trend: '+18% vs wk' }
          ]
        };
      }

      setIsTyping(false);
      setMessages(prev => [...prev, botResponse]);
    }, 600);
  };

  return (
    <section id="ai-copilot" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
        <div>
          <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center gap-2">
            <Bot className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Pondicherry & Chennai Operations Copilot</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Autonomous Store Operations Assistant.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Query real-time store telemetry across Pondicherry and Chennai using natural language. Investigate queue congestion causes, verify shelf availability, and balance cross-branch logistics.
          </p>
        </div>

        <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-slate-900 px-3.5 py-1.5 rounded-lg border border-emerald-200 dark:border-slate-800 shadow-xs">
          ● COPILOT ACTIVE · 12 STORES SYNCED
        </div>
      </div>

      {/* Copilot Interface Container */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070c18] overflow-hidden shadow-xl transition-colors">
        {/* Suggested Queries Chips */}
        <div className="p-3.5 sm:p-4 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/70 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-bold whitespace-nowrap mr-1">
            Suggested Queries:
          </span>
          {suggestedPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="text-xs whitespace-nowrap px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-emerald-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-all cursor-pointer shadow-xs font-medium"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Message Thread */}
        <div className="p-4 sm:p-6 space-y-6 max-h-[480px] overflow-y-auto bg-slate-50/50 dark:bg-transparent">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex gap-3.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm"
                  style={{ backgroundColor: themeConfig.primary }}
                >
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-2xl rounded-2xl p-4 sm:p-4.5 text-xs sm:text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'user'
                    ? 'text-slate-950 font-semibold ml-12 rounded-tr-none'
                    : 'bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 mr-12 rounded-tl-none'
                }`}
                style={msg.sender === 'user' ? { backgroundColor: themeConfig.primaryHover } : {}}
              >
                <div className="flex items-center justify-between text-[11px] mb-1.5 opacity-70">
                  <span className="font-bold">{msg.sender === 'user' ? 'Store General Manager' : 'TerraRetail Copilot'}</span>
                  <span>{msg.timestamp}</span>
                </div>

                <p>{msg.text}</p>

                {/* Supporting Data Cards */}
                {msg.dataHighlights && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-3.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                    {msg.dataHighlights.map((stat, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">{stat.label}</div>
                        <div className="text-sm font-bold font-mono text-emerald-600 dark:text-cyan-300 mt-0.5">{stat.value}</div>
                        {stat.trend && (
                          <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono mt-0.5 font-semibold">{stat.trend}</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Action Recommendation Box */}
                {msg.actionRecommendation && (
                  <div className="mt-3.5 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-700/50 text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-bold mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Recommended Operational Decision</span>
                    </div>
                    <div className="text-slate-900 dark:text-slate-200 font-medium">
                      {msg.actionRecommendation.actionText}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      {msg.actionRecommendation.impactText}
                    </div>
                  </div>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 items-center text-xs text-slate-400">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                style={{ backgroundColor: themeConfig.primary }}
              >
                <Bot className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1 bg-white dark:bg-slate-900 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3.5 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend(inputValue);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="Ask Copilot about Pondicherry & Chennai stores, queues, inventory, or dwell times..."
              className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 shadow-xs"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="px-4 py-2.5 rounded-xl text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer shadow-md active:scale-95 disabled:opacity-40"
              style={{ backgroundColor: themeConfig.primary }}
            >
              <span>Ask Copilot</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

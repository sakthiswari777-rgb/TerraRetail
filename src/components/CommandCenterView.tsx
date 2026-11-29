import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  Package,
  Clock,
  Box,
  Bot,
  Building2,
  Leaf,
  ShieldCheck,
  Sparkles,
  Bell,
  Search,
  ChevronDown,
  ArrowLeft,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Zap,
  TrendingUp,
  X,
  Sun,
  Moon,
  Palette,
  MapPin
} from 'lucide-react';
import { DEMO_NOTIFICATIONS, STORE_LOCATIONS } from '../data/mockRetailData';
import { DigitalTwin3DView } from './DigitalTwin3DView';
import { LiveStoreFloorMap } from './LiveStoreFloorMap';
import { QueueIntelligenceSection } from './QueueIntelligenceSection';
import { AiStoreCopilot } from './AiStoreCopilot';
import { InventoryStorySection } from './InventoryStorySection';
import { CrossStoreSection } from './CrossStoreSection';
import { SustainabilitySection } from './SustainabilitySection';
import { RecommendationEngineSection } from './RecommendationEngineSection';
import { PrivacyByDesignSection } from './PrivacyByDesignSection';
import { useTheme, ColorPalette } from '../context/ThemeContext';

interface CommandCenterProps {
  onBackToLanding: () => void;
}

type CommandTab =
  | 'overview'
  | 'shopper'
  | 'inventory'
  | 'queue'
  | 'digital-twin'
  | 'copilot'
  | 'cross-store'
  | 'sustainability'
  | 'privacy'
  | 'recommendations';

export const CommandCenterView: React.FC<CommandCenterProps> = ({ onBackToLanding }) => {
  const [activeTab, setActiveTab] = useState<CommandTab>('overview');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedStoreIndex, setSelectedStoreIndex] = useState(0);
  const [unreadCount, setUnreadCount] = useState(3);
  const [showPaletteMenu, setShowPaletteMenu] = useState(false);

  const { mode, palette, toggleMode, setPalette, themeConfig } = useTheme();

  // Simulated live counter drift for realistic feel
  const [liveFootfall, setLiveFootfall] = useState(1540);
  const [activeCustomers, setActiveCustomers] = useState(194);

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveFootfall(prev => prev + (Math.random() > 0.4 ? 1 : 0));
      setActiveCustomers(prev => Math.max(170, Math.min(220, prev + (Math.random() > 0.5 ? 1 : -1))));
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const currentStore = STORE_LOCATIONS[selectedStoreIndex] || STORE_LOCATIONS[0];

  const palettes: { key: ColorPalette; name: string; color: string }[] = [
    { key: 'emerald', name: 'Emerald Slate', color: '#10B981' },
    { key: 'sapphire', name: 'Sapphire Blue', color: '#3B82F6' },
    { key: 'indigo', name: 'Modern Indigo', color: '#6366F1' },
    { key: 'amber', name: 'Heritage Amber', color: '#F59E0B' },
  ];

  const sidebarNavItems: { id: CommandTab; label: string; icon: any; count?: number }[] = [
    { id: 'overview', label: 'Command Overview', icon: LayoutDashboard },
    { id: 'shopper', label: 'Shopper Intelligence', icon: Users },
    { id: 'inventory', label: 'Inventory Intelligence', icon: Package, count: 12 },
    { id: 'queue', label: 'Queue Intelligence', icon: Clock },
    { id: 'digital-twin', label: 'Digital Twin 3D', icon: Box },
    { id: 'copilot', label: 'AI Store Copilot', icon: Bot },
    { id: 'cross-store', label: 'Cross-Store Network', icon: Building2 },
    { id: 'sustainability', label: 'Sustainability & Energy', icon: Leaf },
    { id: 'privacy', label: 'Privacy & Security', icon: ShieldCheck },
    { id: 'recommendations', label: 'Action Engine', icon: Sparkles, count: 5 }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-800 dark:text-slate-100 flex flex-col antialiased transition-colors duration-300">
      {/* Top Enterprise Command Header */}
      <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C111E] px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 transition-colors shadow-xs">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit to Website</span>
          </button>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800" />

          <div className="flex items-center gap-2 font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white">
            <span>TerraRetail OS</span>
            <span className="text-slate-400 dark:text-slate-600">/</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-sans font-normal hidden sm:inline">
              Pondicherry & Chennai Operations Console
            </span>
          </div>
        </div>

        {/* Right Header Utilities: Store Selector, Theme Switcher, Live AI Status, Notifications */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Store Selector */}
          <div className="relative hidden md:block">
            <select
              value={selectedStoreIndex}
              onChange={e => setSelectedStoreIndex(Number(e.target.value))}
              aria-label="Select Store Location"
              className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 rounded-lg px-3 py-1.5 pr-8 appearance-none focus:outline-none focus:border-emerald-500 cursor-pointer font-medium"
            >
              {STORE_LOCATIONS.map((store, idx) => (
                <option key={store.id} value={idx}>
                  {store.code} · {store.name} ({store.city})
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Palette Selector */}
          <div className="relative">
            <button
              onClick={() => setShowPaletteMenu(!showPaletteMenu)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer flex items-center gap-1.5"
              title="Change Color Palette"
            >
              <Palette className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: themeConfig.primary }} />
            </button>

            {showPaletteMenu && (
              <div
                className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50 animate-in fade-in"
                onMouseLeave={() => setShowPaletteMenu(false)}
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-2 py-1 mb-1 font-bold">
                  Theme Palette
                </div>
                {palettes.map((p) => (
                  <button
                    key={p.key}
                    onClick={() => {
                      setPalette(p.key);
                      setShowPaletteMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      palette === p.key
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                      {p.name}
                    </span>
                    {palette === p.key && <span className="text-xs">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleMode}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer flex items-center justify-center"
            title={mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {mode === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700 hover:-rotate-12 transition-transform" />
            )}
          </button>

          {/* AI Status */}
          <div className="hidden lg:flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/40 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI ONLINE</span>
          </div>

          {/* Notification Center Trigger */}
          <div className="relative">
            <button
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                setUnreadCount(0);
              }}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 transition-colors relative cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-slate-950 font-mono text-[9px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Drawer Popover */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                    Store Event Stream (Pdy/Che)
                  </span>
                  <button
                    onClick={() => setNotificationsOpen(false)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto">
                  {DEMO_NOTIFICATIONS.map(n => (
                    <div
                      key={n.id}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-xs"
                    >
                      <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mb-1 font-mono">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{n.category}</span>
                        <span>{n.time}</span>
                      </div>
                      <div className="font-bold text-slate-900 dark:text-slate-100">{n.title}</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{n.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Console Workspace: Fixed Sidebar + Scrollable Viewport */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Navigation Sidebar */}
        <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A0F1D] flex flex-col justify-between p-4 shrink-0 hidden md:flex transition-colors">
          <div className="space-y-1">
            <div className="px-3 py-2 text-[10px] font-mono uppercase text-slate-400 dark:text-slate-500 tracking-wider font-bold">
              Operations Control
            </div>
            {sidebarNavItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/50 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sidebar Footer System Info */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 text-[11px] text-slate-600 dark:text-slate-400">
            <div className="flex items-center justify-between text-slate-900 dark:text-slate-300 font-bold mb-1">
              <span className="truncate max-w-[140px]">{currentStore.name}</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-mono">{currentStore.overallScore}%</span>
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              {currentStore.city} · {currentStore.camerasCount} Cams · 14ms Inference
            </div>
          </div>
        </aside>

        {/* Content Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Horizontal KPI Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            <div className="p-3 rounded-xl bg-white dark:bg-[#080d1c] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Live Footfall</div>
              <div className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100 tabular-nums">
                {liveFootfall}
              </div>
              <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono font-bold">+18% today</div>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#080d1c] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Active Patrons</div>
              <div className="text-lg font-bold font-mono text-blue-600 dark:text-cyan-300 tabular-nums">
                {activeCustomers}
              </div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400 font-mono">Floor density</div>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#080d1c] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Low Stock SKUs</div>
              <div className="text-lg font-bold font-mono text-amber-600 dark:text-amber-400 tabular-nums">12</div>
              <div className="text-[9px] text-amber-700 dark:text-amber-300 font-mono">Restock active</div>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#080d1c] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Queue Risk</div>
              <div className="text-lg font-bold font-mono text-amber-600 dark:text-amber-400">Medium</div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400 font-mono">Counter 3 peak</div>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#080d1c] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Average Wait</div>
              <div className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100 tabular-nums">5.8 min</div>
              <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono">↓ 24% projected</div>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#080d1c] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Recommendations</div>
              <div className="text-lg font-bold font-mono text-blue-600 dark:text-cyan-300 tabular-nums">7</div>
              <div className="text-[9px] text-slate-500 dark:text-slate-400 font-mono">5 pending review</div>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#080d1c] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Energy Eff.</div>
              <div className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">87%</div>
              <div className="text-[9px] text-emerald-700 dark:text-emerald-300 font-mono">14 kWh saved</div>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#080d1c] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Store Health</div>
              <div className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100 tabular-nums">
                {currentStore.overallScore}%
              </div>
              <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono font-bold">Optimal Grade</div>
            </div>
          </div>

          {/* Conditional View Rendering based on Active Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Digital Store Floor Map */}
              <LiveStoreFloorMap />

              {/* 3D Digital Twin Simulation */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Live 3D Digital Twin Simulation ({currentStore.name})
                  </span>
                  <span className="font-mono text-emerald-600 dark:text-cyan-400">Interactive WebGL Environment</span>
                </div>
                <DigitalTwin3DView />
              </div>
            </div>
          )}

          {activeTab === 'shopper' && (
            <div className="space-y-6">
              <LiveStoreFloorMap />
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <InventoryStorySection />
            </div>
          )}

          {activeTab === 'queue' && (
            <div className="space-y-6">
              <QueueIntelligenceSection />
            </div>
          )}

          {activeTab === 'digital-twin' && (
            <div className="space-y-6">
              <DigitalTwin3DView />
            </div>
          )}

          {activeTab === 'copilot' && (
            <div className="space-y-6">
              <AiStoreCopilot />
            </div>
          )}

          {activeTab === 'cross-store' && (
            <div className="space-y-6">
              <CrossStoreSection />
            </div>
          )}

          {activeTab === 'sustainability' && (
            <div className="space-y-6">
              <SustainabilitySection />
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <PrivacyByDesignSection />
            </div>
          )}

          {activeTab === 'recommendations' && (
            <div className="space-y-6">
              <RecommendationEngineSection />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

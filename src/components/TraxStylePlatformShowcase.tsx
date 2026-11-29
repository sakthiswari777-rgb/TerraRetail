import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Play,
  Pause,
  BarChart3,
  CheckCircle2,
  TrendingUp,
  Package,
  Users,
  Clock,
  Sparkles,
  Layers,
  Building2,
  PieChart,
  Eye,
  Sliders,
  Check
} from 'lucide-react';
import { APP_ASSETS } from '../data/assets';
import { useTheme } from '../context/ThemeContext';

export const TraxStylePlatformShowcase: React.FC = () => {
  const { mode, themeConfig } = useTheme();

  // Slide carousel state (Section 2 from reference image)
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSlideAutoPlaying, setIsSlideAutoPlaying] = useState(true);
  const [slideProgress, setSlideProgress] = useState(0);

  // Tab reporting state (Section 3 from reference image)
  const [activeTab, setActiveTab] = useState(0);
  const [isTabAutoPlaying, setIsTabAutoPlaying] = useState(true);
  const [tabProgress, setTabProgress] = useState(0);

  // Slider Slides Data (Matches middle section in reference)
  const slides = [
    {
      id: 'reset-planning',
      title: 'Reset Planning and Evaluation',
      subtitle: 'Category Optimization & Share of Shelf',
      description:
        'Gain full visibility into competitor presence, placement, and share of shelf across your retail footprint in Pondicherry & Chennai, so you can refine category strategy and strengthen your market position.',
      badge: 'SHELF STRATEGY · PONDICHERRY & CHENNAI',
      image: APP_ASSETS.retailWorkerTablet,
      imageAlt: 'Retail associate with tablet inspecting store shelf',
      metrics: [
        { label: 'Category Share Visibility', value: '99.4%' },
        { label: 'Planogram Accuracy', value: '+18.5%' },
        { label: 'Audited Facings', value: '14,200 SKUs' }
      ]
    },
    {
      id: 'shelf-void-detection',
      title: 'Autonomous Shelf Void & Planogram Audit',
      subtitle: 'Computer Vision Optical Auditing',
      description:
        'Ceiling optical sensors audit planar fill rates and missing facings every 30 seconds. Predict low stock before shelves run empty, eliminating up to 84% of stockout-driven churn across hypermarket aisles.',
      badge: 'ON-SHELF AVAILABILITY · ZERO PII',
      image: APP_ASSETS.shelfProducts,
      imageAlt: 'Smart shelf products with bounding box detection',
      metrics: [
        { label: 'Void Detection Speed', value: '< 2 sec' },
        { label: 'Stockout Reduction', value: '31.2%' },
        { label: 'Planogram Lift', value: '+14.8%' }
      ]
    },
    {
      id: 'queue-mitigation',
      title: 'Predictive Queue & Checkout Orchestration',
      subtitle: 'Basket Item Density & Lane Dispatch',
      description:
        'Correlate shoppers approaching checkout zones with basket sizes and POS scan velocity to forecast queue surges 12 minutes in advance. Dispatch standby cashiers before customer wait times escalate.',
      badge: 'FRONT-END EFFICIENCY · CHECKOUT BAYS',
      image: APP_ASSETS.checkoutBay,
      imageAlt: 'Checkout bay with proactive queue mitigation',
      metrics: [
        { label: 'Average Wait Reduction', value: '-5.1 min' },
        { label: 'Lane Allocation Accuracy', value: '96.2%' },
        { label: 'Customer Satisfaction', value: '94.8%' }
      ]
    },
    {
      id: 'cross-store-fleet',
      title: 'Cross-Store Network Fleet Intelligence',
      subtitle: 'Pondicherry & Chennai Stock Rebalancing',
      description:
        'Connect 12 stores across White Town, Royapettah, Velachery, and Anna Nagar into a unified operating collective. Automatically initiate same-day intra-city stock transfers when demand surges.',
      badge: 'INTER-CITY LOGISTICS · 12 STORES',
      image: APP_ASSETS.storePanoramic,
      imageAlt: 'Store network panoramic overview',
      metrics: [
        { label: 'Intra-City Sync Time', value: '2 Hours' },
        { label: 'Surplus Rebalanced', value: '₹4.2L / mo' },
        { label: 'Inventory Health Index', value: '95.2%' }
      ]
    }
  ];

  // Reporting Engine Tabs (Matches bottom section in reference)
  const reportingTabs = [
    {
      id: 'custom-kpi',
      title: 'Custom KPI Dashboards',
      description:
        'Flexible, configurable dashboards built around each store\'s unique operational profile, so executive leaders are always measuring what matters most to your retail business.',
      kpis: {
        score: '94.2%',
        scoreLabel: 'Store Health Index',
        trend: '+4.8% vs last week',
        share: '34.2%',
        shareLabel: 'Category Market Share',
        stockAvailability: '98.1%',
        availabilityLabel: 'On-Shelf Availability',
        chartTitle: 'Footfall vs Conversion (Pondicherry & Chennai)',
        chartData: [45, 62, 78, 85, 92, 88, 95]
      }
    },
    {
      id: 'perfect-store',
      title: 'Perfect Store Score',
      description:
        'Synthesizes planogram compliance, price tag accuracy, product freshness, and checkout velocity into a unified 100-point performance score benchmarked across all 12 locations.',
      kpis: {
        score: '96.8 / 100',
        scoreLabel: 'Fleet Average Score',
        trend: '+8.3 pts improvement',
        share: '99.1%',
        shareLabel: 'Price Tag Accuracy',
        stockAvailability: '97.4%',
        availabilityLabel: 'Facing Integrity Rate',
        chartTitle: 'Store Audit Score Progression (Last 30 Days)',
        chartData: [68, 74, 82, 86, 91, 94, 97]
      }
    },
    {
      id: 'field-performance',
      title: 'Field Team Performance',
      description:
        'Equips store managers and stockroom associates with prioritized task queues on mobile devices, confirming restock executions and aisle clearance within 8 minutes.',
      kpis: {
        score: '7.8 min',
        scoreLabel: 'Avg Restock Dispatch Time',
        trend: '42% faster dispatch',
        share: '98.5%',
        shareLabel: 'Task Completion Rate',
        stockAvailability: '142 Tasks',
        availabilityLabel: 'Tasks Resolved Today',
        chartTitle: 'Staff Dispatch Velocity & Closure Rate',
        chartData: [50, 65, 75, 88, 94, 96, 99]
      }
    },
    {
      id: 'performance-gaps',
      title: 'Performance Gaps across Retailers',
      description:
        'Compare store-by-store performance between high-density coastal corridors in Pondicherry and high-traffic shopping malls in Chennai to immediately resolve operational gaps.',
      kpis: {
        score: '12 Stores',
        scoreLabel: 'Benchmarked Locations',
        trend: 'Zero critical variances',
        share: '4.2% Spread',
        shareLabel: 'Top vs Lowest Store Delta',
        stockAvailability: '99.2%',
        availabilityLabel: 'Sensor Telemetry Uptime',
        chartTitle: 'Regional Cluster Variance Benchmarks',
        chartData: [84, 86, 89, 91, 93, 95, 96]
      }
    },
    {
      id: 'ai-next-action',
      title: 'AI-powered Next Best Action',
      description:
        'Translates computer vision detections into clear, prioritized operational actions for shift managers—specifying exactly which aisle to stock and which checkout counter to open.',
      kpis: {
        score: '100% Supervised',
        scoreLabel: 'Human-in-the-Loop',
        trend: 'Zero false dispatches',
        share: '92.4%',
        shareLabel: 'Recommendation Acceptance',
        stockAvailability: '18 Actions',
        availabilityLabel: 'Automated Prescriptions Today',
        chartTitle: 'AI Prescriptive Accuracy & Impact',
        chartData: [72, 79, 85, 90, 93, 96, 98]
      }
    }
  ];

  // Automatic timer for slide carousel (every 5 seconds)
  useEffect(() => {
    if (!isSlideAutoPlaying) return;

    const interval = setInterval(() => {
      setSlideProgress(prev => {
        if (prev >= 100) {
          setCurrentSlide(s => (s + 1) % slides.length);
          return 0;
        }
        return prev + 2; // increments every 100ms = 5000ms total
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isSlideAutoPlaying, slides.length]);

  // Automatic timer for reporting tabs (every 4.5 seconds)
  useEffect(() => {
    if (!isTabAutoPlaying) return;

    const interval = setInterval(() => {
      setTabProgress(prev => {
        if (prev >= 100) {
          setActiveTab(t => (t + 1) % reportingTabs.length);
          return 0;
        }
        return prev + 2.2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isTabAutoPlaying, reportingTabs.length]);

  const handleNextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
    setSlideProgress(0);
  };

  const handlePrevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
    setSlideProgress(0);
  };

  const activeSlideData = slides[currentSlide];
  const activeTabData = reportingTabs[activeTab];

  return (
    <div className="w-full space-y-0">
      {/* SECTION 2: FROM SHELF EXECUTION TO CATEGORY STRATEGY (Deep Midnight Blue Section) */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 w-full bg-[#0A1628] text-white overflow-hidden border-y border-slate-800/80">
        {/* Ambient subtle glow background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-cyan-500/10 via-emerald-500/5 to-transparent blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto">
          {/* Centered Large Section Title */}
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-[11px] font-mono text-cyan-300 font-semibold mb-3">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>UNIFIED RETAIL EXECUTION PLATFORM</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display leading-[1.15]">
              From Shelf Execution to Category Strategy in One Platform
            </h2>
          </div>

          {/* Auto-Advancing Content Block: Two Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Column: Slide Content & Carousel Navigation */}
            <div className="lg:col-span-6 space-y-6">
              {/* Category Pill Tag */}
              <div className="text-xs uppercase font-mono text-emerald-400 font-bold tracking-wider">
                {activeSlideData.badge}
              </div>

              {/* Slide Title */}
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {activeSlideData.title}
              </h3>

              {/* Sub-headline */}
              <p className="text-sm font-semibold text-cyan-300 font-mono">
                {activeSlideData.subtitle}
              </p>

              {/* Description Paragraph */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                {activeSlideData.description}
              </p>

              {/* Real-time Metric Badges for Slide */}
              <div className="grid grid-cols-3 gap-3 pt-3">
                {activeSlideData.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm"
                  >
                    <div className="text-lg sm:text-xl font-bold font-mono text-white">
                      {m.value}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 leading-snug">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Carousel Controls: Arrows + Auto-Advance Indicator */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevSlide}
                    aria-label="Previous Slide"
                    className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white flex items-center justify-center transition-all cursor-pointer hover:border-slate-500 active:scale-95"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextSlide}
                    aria-label="Next Slide"
                    className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white flex items-center justify-center transition-all cursor-pointer hover:border-slate-500 active:scale-95"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Play/Pause Auto-Advance Button */}
                <button
                  onClick={() => setIsSlideAutoPlaying(!isSlideAutoPlaying)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 font-mono transition-colors cursor-pointer"
                >
                  {isSlideAutoPlaying ? (
                    <>
                      <Pause className="w-3 h-3 text-cyan-400" />
                      <span>Auto-Playing ({Math.ceil((100 - slideProgress) / 20)}s)</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 text-emerald-400" />
                      <span>Resume Auto-Play</span>
                    </>
                  )}
                </button>

                {/* Slide Count */}
                <span className="text-xs font-mono text-slate-400 ml-auto">
                  0{currentSlide + 1} / 0{slides.length}
                </span>
              </div>

              {/* Continuous Auto-Advance Progress Bar */}
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-100 ease-linear"
                  style={{ width: `${slideProgress}%` }}
                />
              </div>
            </div>

            {/* Right Column: THE CAPSULE / OVAL SHAPED FRAME (Matches reference image!) */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative group max-w-[540px] w-full">
                {/* Horizontal Capsule Frame (rounded-[100px] or rounded-full) */}
                <div className="relative w-full h-[320px] sm:h-[380px] rounded-[100px] sm:rounded-[120px] overflow-hidden border-2 border-cyan-500/40 shadow-2xl shadow-cyan-950/60 bg-slate-900">
                  <img
                    src={activeSlideData.image}
                    alt={activeSlideData.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/30 pointer-events-none" />

                  {/* High-Tech Optical Scanning Telemetry Overlay */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-cyan-500/40 text-[11px] font-mono text-cyan-300 flex items-center gap-2 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>AI COMPUTER VISION LIVE AUDIT</span>
                  </div>

                  {/* Bottom Store Location Badge */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-950/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-slate-700 text-xs font-semibold text-white flex items-center gap-2 shadow-lg">
                    <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Pondicherry & Chennai Network</span>
                  </div>
                </div>

                {/* Decorative Circular Halo */}
                <div className="absolute -inset-2 rounded-[110px] sm:rounded-[130px] border border-cyan-500/20 -z-10 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE REPORTING ENGINE BEHIND LEADING TEAMS */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 w-full bg-[#060D18] text-white border-b border-slate-800">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="text-xs uppercase font-mono text-cyan-400 font-bold tracking-wider mb-2">
              EXECUTIVE INTELLIGENCE & ANALYTICS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display leading-[1.15]">
              The Reporting Engine Behind the World's Leading Teams
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
              TerraRetail gives global and regional retail enterprises the reporting power to track any category, any KPI, in any store across Pondicherry & Chennai.
            </p>
          </div>

          {/* Two Columns: Left Dashboard Preview, Right Accordion Tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Realistic Interactive Dashboard Preview Screen */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-700/80 bg-[#0C1424] p-5 sm:p-7 shadow-2xl space-y-6">
                {/* Dashboard Topbar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">
                        TerraRetail Enterprise Reporting Studio
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        Fleet Region: Pondicherry Promenade & Chennai Superhubs
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20 font-bold">
                      LIVE DATA FEED
                    </span>
                  </div>
                </div>

                {/* Dynamic 4-KPI Row */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                    <div className="text-[11px] text-slate-400">{activeTabData.kpis.scoreLabel}</div>
                    <div className="text-2xl font-bold font-mono text-white mt-1">
                      {activeTabData.kpis.score}
                    </div>
                    <div className="text-[10px] font-mono text-emerald-400 mt-1 flex items-center gap-1 font-bold">
                      <TrendingUp className="w-3 h-3" />
                      <span>{activeTabData.kpis.trend}</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                    <div className="text-[11px] text-slate-400">{activeTabData.kpis.shareLabel}</div>
                    <div className="text-2xl font-bold font-mono text-white mt-1">
                      {activeTabData.kpis.share}
                    </div>
                    <div className="text-[10px] font-mono text-cyan-400 mt-1">
                      12 Store Benchmark
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 col-span-2 sm:col-span-1">
                    <div className="text-[11px] text-slate-400">{activeTabData.kpis.availabilityLabel}</div>
                    <div className="text-2xl font-bold font-mono text-white mt-1">
                      {activeTabData.kpis.stockAvailability}
                    </div>
                    <div className="text-[10px] font-mono text-emerald-400 mt-1">
                      Optimal Stability
                    </div>
                  </div>
                </div>

                {/* High-Fidelity Donut & Bar Chart Visualization */}
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span className="font-bold">{activeTabData.kpis.chartTitle}</span>
                    <span className="font-mono text-[11px] text-slate-500">Continuous 7-Day Window</span>
                  </div>

                  {/* SVG Chart Preview */}
                  <div className="h-32 w-full flex items-end justify-between gap-2 pt-4 px-2">
                    {activeTabData.kpis.chartData.map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                        <div
                          className="w-full bg-gradient-to-t from-cyan-600 to-emerald-400 rounded-t-sm transition-all duration-500"
                          style={{ height: `${val}%` }}
                        />
                        <span className="text-[9px] font-mono text-slate-400">
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Audit Status Pill */}
                <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Automated nightly ETL sync to enterprise ERP</span>
                  </div>
                  <span className="font-mono text-cyan-400 text-[11px]">Updated 12s ago</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Accordion Tab List with Auto-Advancing Timer */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase font-mono text-slate-400 font-semibold">
                  Reporting Capabilities
                </span>
                <button
                  onClick={() => setIsTabAutoPlaying(!isTabAutoPlaying)}
                  className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer flex items-center gap-1"
                >
                  {isTabAutoPlaying ? (
                    <>
                      <Pause className="w-2.5 h-2.5" />
                      <span>Auto-Cycling</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-2.5 h-2.5" />
                      <span>Click to Auto-Cycle</span>
                    </>
                  )}
                </button>
              </div>

              {reportingTabs.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <div
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(idx);
                      setTabProgress(0);
                    }}
                    className={`p-4 sm:p-5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                      isActive
                        ? 'bg-slate-800/90 border-cyan-500/70 shadow-lg text-white'
                        : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {/* Active Timer Progress Line */}
                    {isActive && isTabAutoPlaying && (
                      <div
                        className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-100 ease-linear"
                        style={{ width: `${tabProgress}%` }}
                      />
                    )}

                    <div className="flex items-center justify-between">
                      <div className="font-bold text-sm sm:text-base text-white">
                        {tab.title}
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${
                          isActive ? 'rotate-90 text-cyan-400' : 'text-slate-600'
                        }`}
                      />
                    </div>

                    {/* Expanded Tab Description */}
                    {isActive && (
                      <div className="mt-3 pt-3 border-t border-slate-700/60 animate-in fade-in duration-200">
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {tab.description}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

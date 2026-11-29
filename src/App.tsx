import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TraxStylePlatformShowcase } from './components/TraxStylePlatformShowcase';
import { DemoVideoModal } from './components/DemoVideoModal';
import { LiveEdgeVideoPlayer } from './components/LiveEdgeVideoPlayer';
import { ProblemSection } from './components/ProblemSection';
import { ImpactMetrics } from './components/ImpactMetrics';
import { HowItWorksProcess } from './components/HowItWorksProcess';
import { CorePlatformSection } from './components/CorePlatformSection';
import { LiveStoreFloorMap } from './components/LiveStoreFloorMap';
import { InventoryStorySection } from './components/InventoryStorySection';
import { QueueIntelligenceSection } from './components/QueueIntelligenceSection';
import { RootCauseEngine } from './components/RootCauseEngine';
import { DigitalTwin3DView } from './components/DigitalTwin3DView';
import { AiStoreCopilot } from './components/AiStoreCopilot';
import { CrossStoreSection } from './components/CrossStoreSection';
import { AnomalyIntelligenceSection } from './components/AnomalyIntelligenceSection';
import { RecommendationEngineSection } from './components/RecommendationEngineSection';
import { SustainabilitySection } from './components/SustainabilitySection';
import { AccessibilitySection } from './components/AccessibilitySection';
import { PrivacyByDesignSection } from './components/PrivacyByDesignSection';
import { PlatformArchitectureSection } from './components/PlatformArchitectureSection';
import { CommandCenterView } from './components/CommandCenterView';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { InteractiveRoundingEffect } from './components/InteractiveRoundingEffect';
import { Sparkles, Box, LayoutDashboard, Video, Cpu, ShieldCheck, MapPin } from 'lucide-react';
import { useTheme } from './context/ThemeContext';

export default function App() {
  const [isCommandCenterOpen, setIsCommandCenterOpen] = useState(false);
  const [isDemoVideoOpen, setIsDemoVideoOpen] = useState(false);
  const { mode, themeConfig } = useTheme();

  const handleToggleCommandCenter = () => {
    setIsCommandCenterOpen(prev => !prev);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExplorePlatform = () => {
    const el = document.getElementById('platform-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      const fallback = document.getElementById('how-it-works');
      if (fallback) fallback.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToVideo = () => {
    const el = document.getElementById('demo-video');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // If Command Center Mode is active, render full operational command console
  if (isCommandCenterOpen) {
    return (
      <>
        <InteractiveRoundingEffect />
        <CommandCenterView
          onBackToLanding={() => {
            setIsCommandCenterOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </>
    );
  }

  // Otherwise render the full Product Story & Interactive Demonstration Platform
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-800 dark:text-slate-100 flex flex-col selection:bg-emerald-500/30 selection:text-emerald-900 dark:selection:text-emerald-200 transition-colors duration-300">
      {/* Interactive Global Click Automatic Rounding Animation */}
      <InteractiveRoundingEffect />

      {/* Demo Video Modal Player */}
      <DemoVideoModal
        isOpen={isDemoVideoOpen}
        onClose={() => setIsDemoVideoOpen(false)}
      />

      {/* Sticky Header with Top Bar Contract */}
      <Navbar
        onToggleCommandCenter={handleToggleCommandCenter}
        isCommandCenterOpen={isCommandCenterOpen}
      />

      <main className="flex-1">
        {/* 1. Hero Section (Matches Reference Image Section 1) */}
        <HeroSection
          onEnterCommandCenter={handleToggleCommandCenter}
          onExplorePlatform={handleExplorePlatform}
          onJumpToVideo={handleJumpToVideo}
          onOpenDemoVideo={() => setIsDemoVideoOpen(true)}
        />

        {/* 2. Trax-Style Platform Showcase: Shelf to Category & Reporting Engine (Matches Reference Image Sections 2 & 3 with Auto-Advance) */}
        <div id="platform-showcase">
          <TraxStylePlatformShowcase />
        </div>

        {/* 3. Interactive Live Edge Vision Full-Screen Demo Video Player */}
        <section id="demo-video" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center gap-2">
                <Video className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Pondicherry & Chennai Live Optical Streams</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display text-balance">
                Live Store Vision & Anomaly Detection.
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2.5 max-w-2xl leading-relaxed">
                Stream real-time 4K optical feeds across flagship stores in Pondicherry (White Town) and Chennai (Express Avenue & Phoenix Marketcity). Inspect shelf planograms, patron dwell clusters, and queue surges.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDemoVideoOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Video className="w-4 h-4" />
                <span>Launch Full 4K CCTV Screen</span>
              </button>

              <div className="flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2 rounded-xl shadow-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>4K @ 30 FPS · 14.2ms INFERENCE · ZERO PII</span>
              </div>
            </div>
          </div>

          <LiveEdgeVideoPlayer />
        </section>

        {/* 4. Problem Section */}
        <ProblemSection />

        {/* 5. Business Impact Metrics */}
        <ImpactMetrics />

        {/* 6. How TerraRetail Operates (01 SEE -> 06 LEARN) */}
        <HowItWorksProcess />

        {/* 7. Core Platform Solutions */}
        <CorePlatformSection />

        {/* 8. Live Store Floor Blueprint */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>Pondicherry Promenade Flagship (White Town)</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
                Live Store Floor Intelligence.
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
                Observe real-time customer density and traffic paths across fresh produce, central grocery aisles, and checkout bays.
              </p>
            </div>

            <button
              onClick={handleToggleCommandCenter}
              className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-500" />
              <span>Open in Command Center</span>
            </button>
          </div>

          <LiveStoreFloorMap />
        </section>

        {/* 9. Inventory Intelligence */}
        <InventoryStorySection />

        {/* 10. Predictive Queue Intelligence */}
        <QueueIntelligenceSection />

        {/* 11. Root-Cause Analysis */}
        <RootCauseEngine />

        {/* 12. 3D Digital Twin Simulation */}
        <section id="digital-twin" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-12 w-full max-w-[1520px] mx-auto border-t border-slate-200 dark:border-slate-800 transition-colors">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-2 flex items-center gap-2">
                <Box className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Three.js Spatial Twin · Pondicherry Flagship</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
                Simulate Decisions in 3D.
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
                Test operational changes inside the virtual digital twin. Evaluate checkout lane openings, aisle reorganization, and staff rebalancing before taking action.
              </p>
            </div>

            <div className="text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-1.5 rounded-lg shadow-xs">
              THREE.JS SPATIAL RENDER ACTIVE
            </div>
          </div>

          <DigitalTwin3DView />
        </section>

        {/* 13. Conversational Store Copilot */}
        <AiStoreCopilot />

        {/* 14. Cross-Store Network Intelligence (Pondicherry & Chennai) */}
        <div id="cross-store">
          <CrossStoreSection />
        </div>

        {/* 15. Anomaly Detection */}
        <AnomalyIntelligenceSection />

        {/* 16. Recommendation Engine */}
        <RecommendationEngineSection />

        {/* 17. Sustainability & Energy */}
        <SustainabilitySection />

        {/* 18. Accessibility Intelligence */}
        <AccessibilitySection />

        {/* 19. Privacy by Design Architecture */}
        <PrivacyByDesignSection />

        {/* 20. Platform Architecture */}
        <PlatformArchitectureSection />

        {/* 21. Executive Closing CTA */}
        <FinalCtaSection
          onEnterCommandCenter={handleToggleCommandCenter}
          onExplorePlatform={handleExplorePlatform}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

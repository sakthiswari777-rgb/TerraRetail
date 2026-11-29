import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  LayoutDashboard,
  ChevronRight,
  Video,
  ShieldCheck,
  Sun,
  Moon,
  Palette,
  MapPin,
  Sparkles
} from 'lucide-react';
import { useTheme, ColorPalette } from '../context/ThemeContext';

interface NavbarProps {
  onToggleCommandCenter: () => void;
  isCommandCenterOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleCommandCenter, isCommandCenterOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showPaletteMenu, setShowPaletteMenu] = useState(false);
  const { mode, palette, toggleMode, setPalette, themeConfig } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const palettes: { key: ColorPalette; name: string; color: string }[] = [
    { key: 'emerald', name: 'Emerald Slate', color: '#10B981' },
    { key: 'sapphire', name: 'Sapphire Blue', color: '#3B82F6' },
    { key: 'indigo', name: 'Modern Indigo', color: '#6366F1' },
    { key: 'amber', name: 'Heritage Amber', color: '#F59E0B' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-[#090D16]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 py-3 shadow-lg'
          : 'bg-white/80 dark:bg-[#090D16]/80 backdrop-blur-sm border-b border-slate-200/80 dark:border-slate-800/60 py-3.5'
      }`}
    >
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-3">
        {/* Brand Zone */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display flex items-center gap-2 group"
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-md transition-transform duration-300 group-hover:rotate-12"
              style={{ backgroundColor: themeConfig.primary }}
            >
              TR
            </div>
            <span>TerraRetail</span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 font-normal hidden sm:inline-block">
              OS 2.4
            </span>
          </a>

          {/* Regional Network Tag */}
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300">
            <MapPin className="w-3 h-3 text-emerald-500" />
            <span>Pondicherry & Chennai Network</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse ml-0.5" />
          </div>
        </div>

        {/* Navigation Zone */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <a href="#demo-video" className="hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5 text-emerald-500" />
            <span>Live CCTV Feeds</span>
          </a>
          <a href="#how-it-works" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Platform
          </a>
          <a href="#core-intelligence" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Intelligence
          </a>
          <a href="#digital-twin" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Digital Twin
          </a>
          <a href="#ai-copilot" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Store Copilot
          </a>
          <a href="#cross-store" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Stores (Pdy/Che)
          </a>
        </nav>

        {/* Action & Theme Switcher Zone */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Color Palette Switcher */}
          <div className="relative">
            <button
              onClick={() => setShowPaletteMenu(!showPaletteMenu)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-medium"
              title="Change Color Palette"
              aria-label="Color Palette"
            >
              <Palette className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              <span
                className="w-2.5 h-2.5 rounded-full shadow-xs"
                style={{ backgroundColor: themeConfig.primary }}
              />
            </button>

            {/* Dropdown Palette Menu */}
            {showPaletteMenu && (
              <div
                className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-2"
                onMouseLeave={() => setShowPaletteMenu(false)}
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-2 py-1 mb-1 font-bold">
                  Select Theme Palette
                </div>
                {palettes.map((p) => (
                  <button
                    key={p.key}
                    onClick={() => {
                      setPalette(p.key);
                      setShowPaletteMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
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
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 transition-all cursor-pointer flex items-center justify-center"
            title={mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme Mode"
          >
            {mode === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700 hover:-rotate-12 transition-transform" />
            )}
          </button>

          {/* Launch Command Center Button */}
          <button
            onClick={onToggleCommandCenter}
            className="px-3.5 sm:px-4 py-2 text-xs font-bold text-slate-950 rounded-lg transition-all shadow-md active:scale-95 cursor-pointer flex items-center gap-2 whitespace-nowrap"
            style={{ backgroundColor: themeConfig.primary }}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>{isCommandCenterOpen ? 'Exit to Site' : 'Command Center'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};


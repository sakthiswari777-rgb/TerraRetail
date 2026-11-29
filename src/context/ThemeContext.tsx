import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeMode = 'dark' | 'light';
export type ColorPalette = 'emerald' | 'sapphire' | 'indigo' | 'amber';

interface ThemeContextType {
  mode: ThemeMode;
  palette: ColorPalette;
  toggleMode: () => void;
  setMode: (mode: ThemeMode) => void;
  setPalette: (palette: ColorPalette) => void;
  themeConfig: {
    primary: string;
    primaryHover: string;
    textPrimary: string;
    textSecondary: string;
    bgMain: string;
    bgCard: string;
    bgSubtle: string;
    border: string;
    badgeBg: string;
    badgeBorder: string;
    badgeText: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('terra_theme_mode');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });

  const [palette, setPaletteState] = useState<ColorPalette>(() => {
    const saved = localStorage.getItem('terra_theme_palette');
    return (saved === 'emerald' || saved === 'sapphire' || saved === 'indigo' || saved === 'amber') ? saved : 'emerald';
  });

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
    localStorage.setItem('terra_theme_mode', newMode);
  };

  const setPalette = (newPalette: ColorPalette) => {
    setPaletteState(newPalette);
    localStorage.setItem('terra_theme_palette', newPalette);
  };

  const toggleMode = () => {
    setMode(mode === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    root.setAttribute('data-palette', palette);
  }, [mode, palette]);

  // Derived theme configurations for consistent enterprise styling
  const paletteConfigs = {
    emerald: {
      primary: mode === 'dark' ? '#10B981' : '#059669',
      primaryHover: mode === 'dark' ? '#34D399' : '#047857',
      textAccent: mode === 'dark' ? 'text-emerald-400' : 'text-emerald-600',
      bgAccent: mode === 'dark' ? 'bg-emerald-500' : 'bg-emerald-600',
      borderAccent: mode === 'dark' ? 'border-emerald-500/40' : 'border-emerald-500/40',
      badgeBg: mode === 'dark' ? 'bg-emerald-950/60' : 'bg-emerald-50',
      badgeBorder: mode === 'dark' ? 'border-emerald-700/50' : 'border-emerald-200',
      badgeText: mode === 'dark' ? 'text-emerald-300' : 'text-emerald-800',
    },
    sapphire: {
      primary: mode === 'dark' ? '#3B82F6' : '#2563EB',
      primaryHover: mode === 'dark' ? '#60A5FA' : '#1D4ED8',
      textAccent: mode === 'dark' ? 'text-blue-400' : 'text-blue-600',
      bgAccent: mode === 'dark' ? 'bg-blue-500' : 'bg-blue-600',
      borderAccent: mode === 'dark' ? 'border-blue-500/40' : 'border-blue-500/40',
      badgeBg: mode === 'dark' ? 'bg-blue-950/60' : 'bg-blue-50',
      badgeBorder: mode === 'dark' ? 'border-blue-700/50' : 'border-blue-200',
      badgeText: mode === 'dark' ? 'text-blue-300' : 'text-blue-800',
    },
    indigo: {
      primary: mode === 'dark' ? '#6366F1' : '#4F46E5',
      primaryHover: mode === 'dark' ? '#818CF8' : '#4338CA',
      textAccent: mode === 'dark' ? 'text-indigo-400' : 'text-indigo-600',
      bgAccent: mode === 'dark' ? 'bg-indigo-500' : 'bg-indigo-600',
      borderAccent: mode === 'dark' ? 'border-indigo-500/40' : 'border-indigo-500/40',
      badgeBg: mode === 'dark' ? 'bg-indigo-950/60' : 'bg-indigo-50',
      badgeBorder: mode === 'dark' ? 'border-indigo-700/50' : 'border-indigo-200',
      badgeText: mode === 'dark' ? 'text-indigo-300' : 'text-indigo-800',
    },
    amber: {
      primary: mode === 'dark' ? '#F59E0B' : '#D97706',
      primaryHover: mode === 'dark' ? '#FBBF24' : '#B45309',
      textAccent: mode === 'dark' ? 'text-amber-400' : 'text-amber-600',
      bgAccent: mode === 'dark' ? 'bg-amber-500' : 'bg-amber-600',
      borderAccent: mode === 'dark' ? 'border-amber-500/40' : 'border-amber-500/40',
      badgeBg: mode === 'dark' ? 'bg-amber-950/60' : 'bg-amber-50',
      badgeBorder: mode === 'dark' ? 'border-amber-700/50' : 'border-amber-200',
      badgeText: mode === 'dark' ? 'text-amber-300' : 'text-amber-800',
    }
  };

  const currentPal = paletteConfigs[palette];

  const themeConfig = {
    primary: currentPal.primary,
    primaryHover: currentPal.primaryHover,
    textPrimary: mode === 'dark' ? 'text-slate-100' : 'text-slate-900',
    textSecondary: mode === 'dark' ? 'text-slate-400' : 'text-slate-600',
    bgMain: mode === 'dark' ? 'bg-[#0B0F19]' : 'bg-[#F8FAFC]',
    bgCard: mode === 'dark' ? 'bg-[#111827]' : 'bg-[#FFFFFF]',
    bgSubtle: mode === 'dark' ? 'bg-[#1A2234]' : 'bg-[#F1F5F9]',
    border: mode === 'dark' ? 'border-slate-800' : 'border-slate-200',
    badgeBg: currentPal.badgeBg,
    badgeBorder: currentPal.badgeBorder,
    badgeText: currentPal.badgeText,
  };

  return (
    <ThemeContext.Provider value={{ mode, palette, toggleMode, setMode, setPalette, themeConfig }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

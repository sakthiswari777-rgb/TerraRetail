import React from 'react';
import { ShieldCheck, Cpu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Footer: React.FC = () => {
  const { mode, themeConfig } = useTheme();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070B14] py-12 px-6 lg:px-12 transition-colors">
      <div className="w-full max-w-[1520px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-base font-bold text-slate-900 dark:text-white font-display">
            TerraRetail
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Enterprise Computer Vision & Autonomous Store Intelligence · Pondicherry & Chennai
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Compatible with RTSP, ONVIF ceiling cameras, NVIDIA Jetson Edge pods, and modern POS ERP systems.
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-slate-600 dark:text-slate-400">
          <a href="#demo-video" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">CCTV Demo</a>
          <a href="#how-it-works" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Architecture</a>
          <a href="#digital-twin" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">3D Digital Twin</a>
          <a href="#ai-copilot" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Store Copilot</a>
          <a href="#privacy" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Privacy by Design</a>
        </div>

        <div className="text-xs font-mono text-slate-500">
          © {new Date().getFullYear()} TerraRetail Systems. Pondicherry & Chennai Network.
        </div>
      </div>
    </footer>
  );
};

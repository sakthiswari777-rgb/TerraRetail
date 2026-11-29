import React, { useState, useEffect, useCallback } from 'react';
import { useTheme } from '../context/ThemeContext';

interface RipplePoint {
  id: number;
  x: number;
  y: number;
  color: string;
}

export const InteractiveRoundingEffect: React.FC = () => {
  const [ripples, setRipples] = useState<RipplePoint[]>([]);
  const [clickCount, setClickCount] = useState<number>(0);
  const [showIndicator, setShowIndicator] = useState<boolean>(true);
  const { palette, mode } = useTheme();

  // Get color for ripple based on palette
  const getRippleColor = useCallback(() => {
    switch (palette) {
      case 'sapphire':
        return mode === 'dark' ? 'rgba(59, 130, 246, 0.45)' : 'rgba(37, 99, 235, 0.35)';
      case 'indigo':
        return mode === 'dark' ? 'rgba(99, 102, 241, 0.45)' : 'rgba(79, 70, 229, 0.35)';
      case 'amber':
        return mode === 'dark' ? 'rgba(245, 158, 11, 0.45)' : 'rgba(217, 119, 6, 0.35)';
      case 'emerald':
      default:
        return mode === 'dark' ? 'rgba(16, 185, 129, 0.45)' : 'rgba(5, 150, 105, 0.35)';
    }
  }, [palette, mode]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // Create a unique ripple point at cursor coordinates
      const newRipple: RipplePoint = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
        color: getRippleColor(),
      };

      setRipples(prev => [...prev.slice(-12), newRipple]); // keep up to 12 active ripples
      setClickCount(prev => prev + 1);

      // Automatic rounding micro-animation for clicked interactive element
      const target = e.target as HTMLElement | null;
      if (target) {
        const closestInteractive = target.closest('button, a, .interactive-card, input, select') as HTMLElement | null;
        if (closestInteractive) {
          closestInteractive.classList.add('rounding-pulse-active');
          setTimeout(() => {
            closestInteractive.classList.remove('rounding-pulse-active');
          }, 600);
        }
      }
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [getRippleColor]);

  // Auto clean-up ripples after animation duration
  useEffect(() => {
    if (ripples.length === 0) return;
    const timer = setTimeout(() => {
      setRipples(prev => prev.slice(1));
    }, 850);
    return () => clearTimeout(timer);
  }, [ripples]);

  return (
    <>
      {/* Floating Canvas/Overlay for Click Rounding Animation */}
      <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
        {ripples.map(r => (
          <div
            key={r.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{ left: r.x, top: r.y }}
          >
            {/* Primary Automatic Rounding Wave */}
            <div
              className="animate-rounding-wave rounded-full border-2"
              style={{
                borderColor: r.color,
                boxShadow: `0 0 25px ${r.color}, inset 0 0 15px ${r.color}`,
              }}
            />
            {/* Secondary Concentric Rounding Echo */}
            <div
              className="animate-rounding-wave-delayed absolute inset-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed"
              style={{
                borderColor: r.color,
              }}
            />
            {/* Core Flash Point */}
            <div
              className="animate-ping absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
              style={{ backgroundColor: r.color }}
            />
          </div>
        ))}
      </div>

      {/* Subtle Floating Feedback Pill on First Clicks */}
      {showIndicator && (
        <div className="fixed bottom-4 right-4 z-40 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-full backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-lg text-xs transition-all duration-300">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-slate-600 dark:text-slate-300 font-medium">
            Click anywhere for <strong className="text-emerald-600 dark:text-emerald-400">Automatic Rounding Wave</strong>
          </span>
          {clickCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-bold">
              {clickCount} {clickCount === 1 ? 'wave' : 'waves'}
            </span>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowIndicator(false);
            }}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 ml-1 cursor-pointer text-xs"
            title="Dismiss indicator"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
};

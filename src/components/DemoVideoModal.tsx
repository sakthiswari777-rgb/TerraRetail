import React, { useState, useEffect } from 'react';
import { X, Play, Pause, Maximize, Volume2, VolumeX, RotateCcw, ShieldCheck, Video, Eye, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';
import { APP_ASSETS } from '../data/assets';

interface DemoVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoVideoModal: React.FC<DemoVideoModalProps> = ({ isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeCam, setActiveCam] = useState<'pdy-promenade' | 'che-express' | 'pdy-shelf' | 'che-checkout'>('pdy-promenade');
  const [showAiBoxes, setShowAiBoxes] = useState(true);
  const [progress, setProgress] = useState(38);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      if (isPlaying) {
        setProgress(prev => (prev >= 100 ? 0 : prev + 0.8));
      }
    }, 200);
    return () => clearInterval(interval);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  const cameras = [
    {
      id: 'pdy-promenade' as const,
      name: 'Pondicherry Promenade Flagship',
      tag: 'CAM-01 · Main Concourse',
      img: APP_ASSETS.storePanoramic,
      fps: 30,
      activeTracks: 42,
    },
    {
      id: 'che-express' as const,
      name: 'Chennai Express Avenue Superhub',
      tag: 'CAM-04 · Checkout Bay 1-6',
      img: APP_ASSETS.checkoutBay,
      fps: 30,
      activeTracks: 28,
    },
    {
      id: 'pdy-shelf' as const,
      name: 'Pondicherry White Town Store',
      tag: 'CAM-08 · Dairy & Planogram Bay',
      img: APP_ASSETS.shelfProducts,
      fps: 30,
      activeTracks: 14,
    },
    {
      id: 'che-checkout' as const,
      name: 'Chennai Phoenix Marketcity',
      tag: 'CAM-12 · Self-Checkout Express',
      img: APP_ASSETS.selfCheckout,
      fps: 30,
      activeTracks: 19,
    },
  ];

  const currentCam = cameras.find(c => c.id === activeCam) || cameras[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl rounded-2xl bg-[#090D18] border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-[#060A14]">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <div>
              <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                TerraRetail Live CCTV & Edge AI Video Feed
              </span>
              <span className="text-[11px] text-slate-400 ml-2 hidden sm:inline">
                {currentCam.name} ({currentCam.tag})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAiBoxes(!showAiBoxes)}
              className={`px-2.5 py-1 text-xs rounded-md font-mono border transition-all cursor-pointer ${
                showAiBoxes
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {showAiBoxes ? '● AI Bounding Boxes ON' : '○ Raw CCTV Mode'}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player Display Screen */}
        <div className="relative flex-1 bg-black overflow-hidden flex items-center justify-center min-h-[340px] sm:min-h-[460px]">
          <img
            src={currentCam.img}
            alt={currentCam.name}
            className="w-full h-full object-cover select-none pointer-events-none"
          />

          {/* Timestamp & Video Telemetry Header */}
          <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/60 font-mono text-[11px] text-slate-300 flex items-center gap-2.5">
            <span className="text-emerald-400 font-bold">● REC</span>
            <span>{new Date().toISOString().substring(0, 19).replace('T', ' ')} IST</span>
            <span className="text-slate-500">|</span>
            <span className="text-cyan-400">{currentCam.fps} FPS · 4K RTSP</span>
          </div>

          {/* AI Bounding Boxes Simulation */}
          {showAiBoxes && (
            <>
              {/* Box 1 */}
              <div className="absolute top-1/4 left-1/5 w-44 h-56 border-2 border-emerald-400/90 rounded bg-emerald-400/10 pointer-events-none">
                <div className="absolute -top-6 left-0 bg-emerald-500 text-slate-950 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shadow">
                  Shopper #318 · Basket (4 SKUs) · Conf: 98%
                </div>
              </div>

              {/* Box 2 */}
              <div className="absolute bottom-1/4 right-1/4 w-52 h-44 border-2 border-cyan-400/90 rounded bg-cyan-400/10 pointer-events-none">
                <div className="absolute -top-6 left-0 bg-cyan-500 text-slate-950 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shadow">
                  Shelf Zone Bay 4 · Facing Fill: 94% · No Void
                </div>
              </div>

              {/* Box 3 */}
              <div className="absolute top-1/3 right-1/8 w-36 h-32 border-2 border-amber-400/80 rounded bg-amber-400/10 pointer-events-none">
                <div className="absolute -top-6 left-0 bg-amber-400 text-slate-950 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shadow">
                  Checkout Bay · Queue: 3 persons (OK)
                </div>
              </div>
            </>
          )}

          {/* Center Play/Pause button on click */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute z-20 w-16 h-16 rounded-full bg-slate-900/70 hover:bg-slate-900/90 border border-slate-600/80 text-white flex items-center justify-center backdrop-blur-md transition-transform hover:scale-110 active:scale-95 cursor-pointer shadow-xl"
          >
            {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-emerald-400" />}
          </button>

          {/* Bottom Video Controls Overlay */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 flex flex-col gap-2">
            {/* Scrubber Bar */}
            <div
              className="w-full h-1.5 bg-slate-700/80 rounded-full cursor-pointer relative overflow-hidden"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                setProgress(pos * 100);
              }}
            >
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <span className="font-mono text-[11px] text-slate-400">
                  {Math.floor(progress * 0.6)}s / 60s (Loop)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-emerald-400">
                  LIVE STREAM FEED
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Camera Selector Tabs at Bottom */}
        <div className="px-4 py-3 bg-[#060A14] border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {cameras.map(cam => (
            <button
              key={cam.id}
              onClick={() => setActiveCam(cam.id)}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                activeCam === cam.id
                  ? 'bg-slate-800/90 border-emerald-500/80 text-white shadow-md'
                  : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className="text-[11px] font-bold truncate flex items-center justify-between">
                <span>{cam.name.split(' ')[0]} {cam.name.split(' ')[1]}</span>
                {activeCam === cam.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                )}
              </div>
              <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                {cam.tag}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

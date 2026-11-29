import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Video,
  Eye,
  ShieldCheck,
  Maximize2,
  Minimize2,
  RefreshCw,
  Cpu,
  Activity,
  Sparkles,
  AlertCircle,
  Volume2,
  VolumeX,
  RotateCcw,
  Sliders,
  CheckCircle2,
  Layers,
  Clock,
  MapPin
} from 'lucide-react';
import { APP_ASSETS } from '../data/assets';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

interface CameraFeed {
  id: string;
  store: 'pondicherry' | 'chennai';
  code: string;
  name: string;
  zone: string;
  image: string;
  resolution: string;
  fps: number;
  activeCount: number;
  status: 'ONLINE' | 'ACTIVE';
  alert?: {
    type: 'warning' | 'info' | 'critical';
    title: string;
    action: string;
  };
  annotations: {
    id: string;
    label: string;
    conf: string;
    dwell?: string;
    x: number;
    y: number;
    w: number;
    h: number;
    statusColor: string;
  }[];
}

export const LiveEdgeVideoPlayer: React.FC = () => {
  const [selectedStore, setSelectedStore] = useState<'pondicherry' | 'chennai'>('pondicherry');
  const [selectedCam, setSelectedCam] = useState<string>('cam-pdy-1');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [activeLayer, setActiveLayer] = useState<'boxes' | 'heatmap' | 'privacy' | 'clean'>('boxes');
  const [timelineSec, setTimelineSec] = useState<number>(102); // 1:42
  const [currentTimeCode, setCurrentTimeCode] = useState<string>('10:42:18.420');
  const { mode, themeConfig } = useTheme();

  const playerContainerRef = useRef<HTMLDivElement>(null);

  const cameras: CameraFeed[] = [
    // Pondicherry Cameras
    {
      id: 'cam-pdy-1',
      store: 'pondicherry',
      code: 'CAM-PDY-01',
      name: 'Promenade Concourse & Heritage Ingress',
      zone: 'White Town Ingress & Lobby Foyer',
      image: APP_ASSETS.storePanoramic,
      resolution: '3840×2160 (4K UHD)',
      fps: 30,
      activeCount: 38,
      status: 'ACTIVE',
      annotations: [
        { id: 'PAT-108', label: 'Patron', conf: '99.4%', dwell: '1.4m', x: 26, y: 38, w: 12, h: 32, statusColor: 'border-emerald-500 text-emerald-400' },
        { id: 'PAT-109', label: 'Patron (Cart)', conf: '98.8%', dwell: '2.1m', x: 48, y: 44, w: 15, h: 36, statusColor: 'border-emerald-500 text-emerald-400' },
        { id: 'PAT-110', label: 'Patron', conf: '97.2%', dwell: '0.6m', x: 74, y: 36, w: 11, h: 28, statusColor: 'border-emerald-500 text-emerald-400' }
      ]
    },
    {
      id: 'cam-pdy-2',
      store: 'pondicherry',
      code: 'CAM-PDY-02',
      name: 'Organic Farm & Fresh Produce Section',
      zone: 'North Wing Organic Fruits & Veg',
      image: APP_ASSETS.freshProduce,
      resolution: '3840×2160 (4K UHD)',
      fps: 30,
      activeCount: 42,
      status: 'ACTIVE',
      annotations: [
        { id: 'SEC-CITRUS', label: 'Farm Stand #2 (Organic Citrus)', conf: '99.8%', dwell: 'High Dwell', x: 14, y: 32, w: 26, h: 38, statusColor: 'border-emerald-500 text-emerald-400' },
        { id: 'PAT-201', label: 'Patron (Evaluating)', conf: '98.6%', dwell: '4.2m', x: 54, y: 35, w: 16, h: 42, statusColor: 'border-emerald-500 text-emerald-400' }
      ]
    },
    {
      id: 'cam-pdy-3',
      store: 'pondicherry',
      code: 'CAM-PDY-03',
      name: 'Chilled Dairy & Artisanal Goods',
      zone: 'Aisle 04 Chilled & Local Cheeses',
      image: APP_ASSETS.shelfProducts,
      resolution: '3840×2160 (4K UHD)',
      fps: 30,
      activeCount: 24,
      status: 'ACTIVE',
      alert: {
        type: 'warning',
        title: 'Planogram Void: Organic Milk 80% Depleted',
        action: 'Restock dispatch queued for stockroom associate'
      },
      annotations: [
        { id: 'SHELF-4B', label: 'PLANOGRAM ALERT: 20% Left', conf: '99.7%', dwell: 'Restock in 20m', x: 28, y: 18, w: 28, h: 44, statusColor: 'border-amber-400 text-amber-300 ring-2 ring-amber-400/50' },
        { id: 'PAT-304', label: 'Patron', conf: '98.1%', dwell: '1.8m', x: 68, y: 34, w: 14, h: 40, statusColor: 'border-emerald-500 text-emerald-400' }
      ]
    },
    {
      id: 'cam-pdy-4',
      store: 'pondicherry',
      code: 'CAM-PDY-04',
      name: 'Promenade Express Checkout Terminal',
      zone: 'Front-End Egress Bay (Counters 1-4)',
      image: APP_ASSETS.selfCheckout,
      resolution: '3840×2160 (4K UHD)',
      fps: 30,
      activeCount: 19,
      status: 'ACTIVE',
      alert: {
        type: 'critical',
        title: 'Checkout Queue Surge Detected (Lane 3 at 11 Customers)',
        action: 'Recommendation: Spin up standby Counter 04 for 20 minutes'
      },
      annotations: [
        { id: 'LANE-01', label: 'Lane 01 (Self-Pay): 3 Active', conf: '99.1%', dwell: '1.2m wait', x: 12, y: 26, w: 22, h: 52, statusColor: 'border-emerald-500 text-emerald-400' },
        { id: 'LANE-03', label: 'Lane 03: 11 In Line (SURGE)', conf: '99.8%', dwell: '8.9m wait', x: 44, y: 22, w: 24, h: 58, statusColor: 'border-rose-400 text-rose-300 ring-2 ring-rose-400/50' },
        { id: 'LANE-04', label: 'Lane 04: Standby (CLOSED)', conf: '98.5%', dwell: 'Ready', x: 74, y: 28, w: 20, h: 48, statusColor: 'border-slate-500 text-slate-400' }
      ]
    },

    // Chennai Cameras
    {
      id: 'cam-che-1',
      store: 'chennai',
      code: 'CAM-CHE-01',
      name: 'Express Avenue Hypermarket Atrium Entry',
      zone: 'Royapettah Concourse & Smart Turnstiles',
      image: APP_ASSETS.storePanoramic,
      resolution: '3840×2160 (4K UHD)',
      fps: 30,
      activeCount: 54,
      status: 'ACTIVE',
      annotations: [
        { id: 'PAT-C01', label: 'Patron (Family Group)', conf: '99.6%', dwell: '2.5m', x: 20, y: 35, w: 16, h: 36, statusColor: 'border-emerald-500 text-emerald-400' },
        { id: 'PAT-C02', label: 'Patron (Basket)', conf: '98.9%', dwell: '1.2m', x: 50, y: 40, w: 14, h: 34, statusColor: 'border-emerald-500 text-emerald-400' },
        { id: 'PAT-C03', label: 'Patron', conf: '97.5%', dwell: '0.9m', x: 78, y: 34, w: 12, h: 30, statusColor: 'border-emerald-500 text-emerald-400' }
      ]
    },
    {
      id: 'cam-che-2',
      store: 'chennai',
      code: 'CAM-CHE-02',
      name: 'Phoenix Marketcity Gourmet Supercenter',
      zone: 'Velachery Packaged Foods & Confectionery',
      image: APP_ASSETS.shelfProducts,
      resolution: '3840×2160 (4K UHD)',
      fps: 30,
      activeCount: 31,
      status: 'ACTIVE',
      annotations: [
        { id: 'SEC-GOURMET', label: 'Imported Confectionery Endcap', conf: '99.2%', dwell: 'Active', x: 22, y: 24, w: 26, h: 40, statusColor: 'border-emerald-500 text-emerald-400' },
        { id: 'PAT-C09', label: 'Patron', conf: '98.4%', dwell: '3.1m', x: 62, y: 32, w: 15, h: 42, statusColor: 'border-emerald-500 text-emerald-400' }
      ]
    },
    {
      id: 'cam-che-3',
      store: 'chennai',
      code: 'CAM-CHE-03',
      name: 'T. Nagar Grand Supercenter Express Lanes',
      zone: 'Usman Road High-Density Checkout Bay',
      image: APP_ASSETS.selfCheckout,
      resolution: '3840×2160 (4K UHD)',
      fps: 30,
      activeCount: 46,
      status: 'ACTIVE',
      alert: {
        type: 'warning',
        title: 'T. Nagar Peak Rush Hour: Line Wait Approaching 6.2 Minutes',
        action: 'Dynamic staffing advisory: Dispatch 2 backup cashiers'
      },
      annotations: [
        { id: 'LANE-C1', label: 'Cashier 01: 6 Waiting', conf: '99.4%', dwell: '4.8m wait', x: 18, y: 24, w: 24, h: 54, statusColor: 'border-amber-400 text-amber-300' },
        { id: 'LANE-C2', label: 'Cashier 02: 8 Waiting', conf: '99.7%', dwell: '6.2m wait', x: 52, y: 22, w: 24, h: 58, statusColor: 'border-amber-400 text-amber-300' }
      ]
    },
    {
      id: 'cam-che-4',
      store: 'chennai',
      code: 'CAM-CHE-04',
      name: 'Anna Nagar 2nd Avenue Fresh Produce',
      zone: 'West Wing Farm Fresh & Hydroponics',
      image: APP_ASSETS.freshProduce,
      resolution: '3840×2160 (4K UHD)',
      fps: 30,
      activeCount: 29,
      status: 'ACTIVE',
      annotations: [
        { id: 'STAND-HYD', label: 'Hydroponic Greens Cooler', conf: '99.9%', dwell: 'Optimal Stock', x: 18, y: 28, w: 24, h: 42, statusColor: 'border-emerald-500 text-emerald-400' },
        { id: 'PAT-AN4', label: 'Patron (Inspecting)', conf: '98.3%', dwell: '2.8m', x: 58, y: 36, w: 15, h: 38, statusColor: 'border-emerald-500 text-emerald-400' }
      ]
    }
  ];

  // Filter cameras by selected store
  const storeCameras = cameras.filter(c => c.store === selectedStore);
  const currentCam = storeCameras.find(c => c.id === selectedCam) || storeCameras[0];

  // When store switches, default to first camera of that store
  const handleSelectStore = (store: 'pondicherry' | 'chennai') => {
    setSelectedStore(store);
    const targetCams = cameras.filter(c => c.store === store);
    if (targetCams.length > 0) {
      setSelectedCam(targetCams[0].id);
    }
  };

  // Simulating video playback timeline & clock
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setTimelineSec(prev => (prev >= 270 ? 0 : prev + 1));
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        const ms = String(now.getMilliseconds()).padStart(3, '0');
        setCurrentTimeCode(`${timeStr}.${ms}`);
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  const formatTimeline = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleToggleFullscreen = () => {
    if (!isFullscreen) {
      if (playerContainerRef.current?.requestFullscreen) {
        playerContainerRef.current.requestFullscreen().catch(() => {});
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  const handleTriggerAnalysis = () => {
    confetti({
      particleCount: 25,
      spread: 40,
      origin: { y: 0.6 },
      colors: ['#10B981', '#38BDF8', '#F59E0B']
    });
  };

  return (
    <div
      ref={playerContainerRef}
      className={`w-full transition-all duration-300 ${
        isFullscreen
          ? 'fixed inset-0 z-50 bg-[#090D16] p-4 flex flex-col justify-between'
          : 'rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A0E1A] overflow-hidden shadow-xl'
      }`}
    >
      {/* Top Location & Feed Switcher Bar */}
      <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1220] flex flex-wrap items-center justify-between gap-4">
        {/* Store Location Tabs */}
        <div className="flex items-center gap-2">
          <div className="flex items-center p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
            <button
              onClick={() => handleSelectStore('pondicherry')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedStore === 'pondicherry'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Pondicherry Promenade (White Town)</span>
            </button>
            <button
              onClick={() => handleSelectStore('chennai')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedStore === 'chennai'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Chennai Express Avenue Superhub</span>
            </button>
          </div>
        </div>

        {/* Camera Angle Switchers for Active Store */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-xs">
          {storeCameras.map(cam => (
            <button
              key={cam.id}
              onClick={() => setSelectedCam(cam.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedCam === cam.id
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>{cam.code}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Video Screen with Real High-Res Photography */}
      <div className="relative w-full h-[440px] sm:h-[520px] lg:h-[600px] bg-slate-950 overflow-hidden select-none">
        <img
          src={currentCam.image}
          alt={currentCam.name}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isPlaying ? 'opacity-95' : 'opacity-70 filter contrast-110'
          }`}
        />

        {/* Ambient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/50 pointer-events-none" />

        {/* Top-Left OSD (On-Screen Display) */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5 pointer-events-none">
          <div className="flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-xs font-mono text-slate-200 shadow">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-white uppercase">{currentCam.code} · LIVE OPTICAL FEED</span>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400 font-semibold">{currentTimeCode}</span>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 bg-slate-950/60 backdrop-blur-sm px-2.5 py-1 rounded border border-slate-800/80">
            <span>LOCATION: {selectedStore === 'pondicherry' ? 'PUDUCHERRY · WHITE TOWN' : 'CHENNAI · ROYAPETTAH'}</span>
            <span>·</span>
            <span>RES: {currentCam.resolution}</span>
            <span>·</span>
            <span>FPS: {currentCam.fps}.0</span>
          </div>
        </div>

        {/* Top-Right Optical Privacy Status */}
        <div className="absolute top-4 right-4 z-20 hidden sm:flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-xs font-mono text-slate-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>ON-DEVICE EDGE INFERENCE · ZERO PII CAPTURE</span>
        </div>

        {/* Computer Vision Annotation Layer */}
        {activeLayer === 'boxes' && (
          <div className="absolute inset-0 z-10 pointer-events-none">
            {currentCam.annotations.map(ann => (
              <div
                key={ann.id}
                className={`absolute border-2 rounded-lg bg-emerald-950/15 transition-all duration-300 flex flex-col justify-between p-1.5 shadow-lg ${ann.statusColor}`}
                style={{
                  left: `${ann.x}%`,
                  top: `${ann.y}%`,
                  width: `${ann.w}%`,
                  height: `${ann.h}%`
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold bg-slate-950/90 px-1.5 py-0.5 rounded shadow text-white">
                    {ann.label}
                  </span>
                  <span className="text-[9px] font-mono bg-emerald-900/80 text-emerald-200 px-1 rounded">
                    {ann.conf}
                  </span>
                </div>
                {ann.dwell && (
                  <div className="text-[9px] font-mono bg-slate-950/90 text-slate-200 px-1.5 py-0.5 rounded w-max">
                    Dwell: {ann.dwell}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Heatmap Overlay Simulation */}
        {activeLayer === 'heatmap' && (
          <div className="absolute inset-0 z-10 pointer-events-none mix-blend-color-dodge opacity-80 bg-[radial-gradient(ellipse_at_35%_45%,rgba(239,68,68,0.7),transparent_50%),radial-gradient(ellipse_at_70%_55%,rgba(245,158,11,0.6),transparent_40%),radial-gradient(ellipse_at_50%_75%,rgba(16,185,129,0.5),transparent_45%)]" />
        )}

        {/* Privacy Silhouette Layer Simulation */}
        {activeLayer === 'privacy' && (
          <div className="absolute inset-0 z-10 pointer-events-none bg-slate-950/70 backdrop-blur-[6px] flex items-center justify-center">
            <div className="text-center p-6 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 max-w-md shadow-2xl">
              <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <div className="font-bold text-sm text-white mb-1">Privacy Mode Engaged (Edge-Filtered)</div>
              <p className="text-slate-400 text-xs">
                Facial vectors, biometric tokens, and raw frames are discarded on the edge hardware. Only vector bounding paths and aggregate footfall counts persist.
              </p>
            </div>
          </div>
        )}

        {/* Active Alert Banner inside Player */}
        {currentCam.alert && (
          <div className="absolute bottom-16 sm:bottom-20 inset-x-4 sm:inset-x-6 z-20 p-3 sm:p-3.5 rounded-xl bg-slate-950/90 backdrop-blur-md border border-amber-500/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-2xl animate-in slide-in-from-bottom-2">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <span className="font-bold text-amber-300 mr-2">{currentCam.alert.title}</span>
                <span className="text-slate-400 hidden md:inline">({currentCam.alert.action})</span>
              </div>
            </div>
            <button
              onClick={handleTriggerAnalysis}
              className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs whitespace-nowrap cursor-pointer transition-transform active:scale-95 self-end sm:self-auto"
            >
              Dispatch Automated Action
            </button>
          </div>
        )}

        {/* Video Scrubber & Playhead Bar */}
        <div className="absolute bottom-0 inset-x-0 z-20 p-3 sm:p-4 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent flex flex-col gap-2">
          {/* Progress Timeline */}
          <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden cursor-pointer relative group">
            <div
              className="h-full bg-emerald-400 group-hover:bg-emerald-300 transition-all duration-150"
              style={{ width: `${(timelineSec / 270) * 100}%` }}
            />
          </div>

          {/* Bottom Player Controls */}
          <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-white cursor-pointer transition-colors"
                title={isPlaying ? 'Pause Feed' : 'Play Live Feed'}
              >
                {isPlaying ? <Pause className="w-4 h-4 text-emerald-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
              </button>

              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                title={isMuted ? 'Unmute Ambient Sensor Feed' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <div className="font-mono text-slate-400 text-[11px]">
                <span className="text-white font-bold">{formatTimeline(timelineSec)}</span> / 04:30
              </div>

              {/* Playback Speed Switcher */}
              <div className="hidden sm:flex items-center gap-1 text-[11px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
                <button
                  onClick={() => setPlaybackSpeed(1.0)}
                  className={`cursor-pointer ${playbackSpeed === 1.0 ? 'text-emerald-400 font-bold' : 'hover:text-slate-200'}`}
                >
                  1.0×
                </button>
                <span>·</span>
                <button
                  onClick={() => setPlaybackSpeed(2.0)}
                  className={`cursor-pointer ${playbackSpeed === 2.0 ? 'text-emerald-400 font-bold' : 'hover:text-slate-200'}`}
                >
                  2.0×
                </button>
              </div>
            </div>

            {/* AI Vision Layer Toggles */}
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center p-0.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px]">
                <button
                  onClick={() => setActiveLayer('boxes')}
                  className={`px-2.5 py-1 rounded cursor-pointer transition-all ${
                    activeLayer === 'boxes' ? 'bg-slate-800 text-emerald-300 font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Bounding Bounding
                </button>
                <button
                  onClick={() => setActiveLayer('heatmap')}
                  className={`px-2.5 py-1 rounded cursor-pointer transition-all ${
                    activeLayer === 'heatmap' ? 'bg-slate-800 text-amber-300 font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Density Heatmap
                </button>
                <button
                  onClick={() => setActiveLayer('privacy')}
                  className={`px-2.5 py-1 rounded cursor-pointer transition-all ${
                    activeLayer === 'privacy' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Zero-PII Filter
                </button>
                <button
                  onClick={() => setActiveLayer('clean')}
                  className={`px-2.5 py-1 rounded cursor-pointer transition-all ${
                    activeLayer === 'clean' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Clean Stream
                </button>
              </div>

              <button
                onClick={handleToggleFullscreen}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                title={isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Telemetry Bar below player */}
      <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1220] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div>
          <div className="text-slate-500 dark:text-slate-400 text-[11px]">Active Zone Target</div>
          <div className="font-bold text-slate-900 dark:text-slate-100 font-display mt-0.5">{currentCam.name}</div>
        </div>
        <div>
          <div className="text-slate-500 dark:text-slate-400 text-[11px]">Patron Headcount</div>
          <div className="font-bold text-emerald-600 dark:text-emerald-400 font-mono text-sm mt-0.5">
            {currentCam.activeCount} Shoppers Tracked
          </div>
        </div>
        <div>
          <div className="text-slate-500 dark:text-slate-400 text-[11px]">Inference Performance</div>
          <div className="font-bold text-slate-900 dark:text-slate-100 font-mono text-sm mt-0.5">
            14.2ms / frame (30 FPS)
          </div>
        </div>
        <div>
          <div className="text-slate-500 dark:text-slate-400 text-[11px]">Hardware Edge Unit</div>
          <div className="font-bold text-slate-900 dark:text-slate-100 font-mono text-sm mt-0.5">
            Jetson Orin · Pod #{currentCam.code}
          </div>
        </div>
      </div>
    </div>
  );
};

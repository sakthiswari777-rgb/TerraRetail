import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, RotateCcw, Play, CheckCircle2, Sliders, Box, Users, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface DigitalTwin3DProps {
  interactiveMode?: boolean;
}

type ScenarioType = 'baseline' | 'counter4' | 'reorganize_aisle' | 'rebalance_staff';

export const DigitalTwin3DView: React.FC<DigitalTwin3DProps> = ({ interactiveMode = true }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeScenario, setActiveScenario] = useState<ScenarioType>('baseline');
  const [isSimulating, setIsSimulating] = useState(false);
  const [viewAngle, setViewAngle] = useState<'iso' | 'top' | 'checkout'>('iso');

  // Three.js instances ref
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const counter4MeshRef = useRef<THREE.Mesh | null>(null);
  const counter4LightRef = useRef<THREE.PointLight | null>(null);
  const aisle5ShelvesRef = useRef<THREE.Group | null>(null);
  const shoppersGroupRef = useRef<THREE.Group | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x060a14);
    scene.fog = new THREE.FogExp2(0x060a14, 0.025);

    // Camera
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    cameraRef.current = camera;
    camera.position.set(16, 20, 22);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    rendererRef.current = renderer;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x1e293b, 1.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x38bdf8, 2.2);
    dirLight.position.set(12, 18, 10);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const cyanPointLight = new THREE.PointLight(0x06b6d4, 3, 25);
    cyanPointLight.position.set(0, 8, 0);
    scene.add(cyanPointLight);

    // Ground Floor Grid
    const floorGeo = new THREE.PlaneGeometry(36, 28);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0a1120,
      roughness: 0.8,
      metalness: 0.2,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Grid Helper
    const gridHelper = new THREE.GridHelper(36, 36, 0x0284c7, 0x1e293b);
    gridHelper.position.y = 0.02;
    scene.add(gridHelper);

    // Aisles & Shelves
    const shelfMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.5 });
    const productBlueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 });
    const productAmberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3 });
    const productEmeraldMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3 });

    const createShelfUnit = (x: number, z: number, length = 8, labelMat = productBlueMat) => {
      const group = new THREE.Group();
      // Main shelf structure
      const baseGeo = new THREE.BoxGeometry(1.6, 2.2, length);
      const base = new THREE.Mesh(baseGeo, shelfMat);
      base.position.y = 1.1;
      base.castShadow = true;
      base.receiveShadow = true;
      group.add(base);

      // Product rows
      const prodGeo = new THREE.BoxGeometry(1.4, 0.4, length - 0.4);
      const prod1 = new THREE.Mesh(prodGeo, labelMat);
      prod1.position.y = 1.6;
      group.add(prod1);

      const prod2 = new THREE.Mesh(prodGeo, productBlueMat);
      prod2.position.y = 0.8;
      group.add(prod2);

      group.position.set(x, 0, z);
      return group;
    };

    // Aisles
    const aisle1 = createShelfUnit(-10, -5, 10, productEmeraldMat);
    const aisle2 = createShelfUnit(-6, -5, 10, productBlueMat);
    const aisle3 = createShelfUnit(-2, -5, 10, productAmberMat); // Dairy
    const aisle4 = createShelfUnit(2, -5, 10, productEmeraldMat);
    const aisle5 = createShelfUnit(6, -5, 10, productAmberMat); // Congested Aisle 5
    aisle5ShelvesRef.current = aisle5;

    scene.add(aisle1);
    scene.add(aisle2);
    scene.add(aisle3);
    scene.add(aisle4);
    scene.add(aisle5);

    // Checkout Counters Area
    const counterMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 });
    const counterGeo = new THREE.BoxGeometry(2.4, 1.1, 1.4);

    for (let i = 1; i <= 3; i++) {
      const counter = new THREE.Mesh(counterGeo, counterMat);
      counter.position.set(-6 + (i - 1) * 4.5, 0.55, 8.5);
      scene.add(counter);

      // Active green ring
      const ringGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.1, 16);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(-6 + (i - 1) * 4.5, 1.2, 8.5);
      scene.add(ring);
    }

    // Counter 4 (Standby)
    const c4 = new THREE.Mesh(counterGeo, new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 }));
    c4.position.set(7.5, 0.55, 8.5);
    counter4MeshRef.current = c4;
    scene.add(c4);

    const c4Light = new THREE.PointLight(0xef4444, 0.5, 3);
    c4Light.position.set(7.5, 1.4, 8.5);
    counter4LightRef.current = c4Light;
    scene.add(c4Light);

    // Shoppers (Anonymous cylinders/dots with subtle bobbing)
    const shoppersGroup = new THREE.Group();
    shoppersGroupRef.current = shoppersGroup;
    scene.add(shoppersGroup);

    const shopperGeo = new THREE.CylinderGeometry(0.25, 0.25, 1.2, 12);
    const shopperMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2, emissive: 0x0284c7, emissiveIntensity: 0.2 });
    const congestedShopperMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.2, emissive: 0xd97706, emissiveIntensity: 0.3 });

    // Populate shoppers
    const shoppersData: { mesh: THREE.Mesh; basePos: [number, number, number]; speed: number; range: number }[] = [];

    // Counter queues
    // Counter 1: 4 shoppers
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Mesh(shopperGeo, shopperMat);
      s.position.set(-6, 0.6, 6.8 - i * 0.85);
      shoppersGroup.add(s);
    }
    // Counter 2: 2 shoppers
    for (let i = 0; i < 2; i++) {
      const s = new THREE.Mesh(shopperGeo, shopperMat);
      s.position.set(-1.5, 0.6, 6.8 - i * 0.85);
      shoppersGroup.add(s);
    }
    // Counter 3: 7 shoppers (Heavy Queue)
    for (let i = 0; i < 7; i++) {
      const s = new THREE.Mesh(shopperGeo, congestedShopperMat);
      s.position.set(3, 0.6, 6.8 - i * 0.85);
      shoppersGroup.add(s);
    }

    // Aisle shoppers
    const aisleCoords: [number, number][] = [
      [-10, -2], [-10, -7], [-6, -4], [-6, -8], [-2, -3], [-2, -6], [2, -2], [2, -8],
      [6, -1], [6, -3], [6, -4.5], [6, -6], [6, -7.5] // Aisle 5 heavy
    ];

    aisleCoords.forEach(([x, z], idx) => {
      const isAisle5 = x === 6;
      const m = new THREE.Mesh(shopperGeo, isAisle5 ? congestedShopperMat : shopperMat);
      m.position.set(x + (Math.random() - 0.5) * 0.6, 0.6, z);
      shoppersGroup.add(m);
      shoppersData.push({
        mesh: m,
        basePos: [m.position.x, 0.6, m.position.z],
        speed: 0.8 + Math.random() * 0.6,
        range: 0.3 + Math.random() * 0.4
      });
    });

    // Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Subtle shopper idle motion
      shoppersData.forEach((item, i) => {
        item.mesh.position.z = item.basePos[2] + Math.sin(elapsed * item.speed + i) * item.range;
        item.mesh.position.y = 0.6 + Math.abs(Math.sin(elapsed * item.speed * 2)) * 0.05;
      });

      // Slow ambient scene rotation for realism
      if (viewAngle === 'iso') {
        camera.position.x = 16 * Math.cos(elapsed * 0.04) + 10 * Math.sin(elapsed * 0.04);
        camera.position.z = 22 * Math.cos(elapsed * 0.04) - 8 * Math.sin(elapsed * 0.04);
        camera.lookAt(0, 0, 1);
      }

      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      if (!container || !camera || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      renderer.dispose();
      if (container && renderer.domElement) {
        container.innerHTML = '';
      }
    };
  }, []);

  // Handle Scenario Transitions
  const handleApplyScenario = (scenario: ScenarioType) => {
    setIsSimulating(true);
    setActiveScenario(scenario);

    setTimeout(() => {
      setIsSimulating(false);
      confetti({
        particleCount: 35,
        spread: 45,
        origin: { y: 0.7 },
        colors: ['#06b6d4', '#38bdf8', '#10b981']
      });

      // Update 3D elements dynamically
      if (counter4MeshRef.current && counter4LightRef.current) {
        if (scenario === 'counter4') {
          (counter4MeshRef.current.material as THREE.MeshStandardMaterial).color.set(0x0284c7);
          counter4LightRef.current.color.set(0x10b981);
          counter4LightRef.current.intensity = 2.5;
        } else {
          (counter4MeshRef.current.material as THREE.MeshStandardMaterial).color.set(0x1e293b);
          counter4LightRef.current.color.set(0xef4444);
          counter4LightRef.current.intensity = 0.5;
        }
      }

      if (aisle5ShelvesRef.current) {
        if (scenario === 'reorganize_aisle') {
          aisle5ShelvesRef.current.position.x = 7.5; // widen corridor
        } else {
          aisle5ShelvesRef.current.position.x = 6;
        }
      }
    }, 450);
  };

  const handleSetViewAngle = (angle: 'iso' | 'top' | 'checkout') => {
    setViewAngle(angle);
    if (!cameraRef.current) return;
    if (angle === 'top') {
      cameraRef.current.position.set(0, 32, 0.1);
      cameraRef.current.lookAt(0, 0, 0);
    } else if (angle === 'checkout') {
      cameraRef.current.position.set(1.5, 4, 15);
      cameraRef.current.lookAt(1, 1, 8.5);
    } else {
      cameraRef.current.position.set(16, 20, 22);
      cameraRef.current.lookAt(0, 0, 0);
    }
  };

  return (
    <div className="relative w-full rounded-2xl border border-cyan-500/20 bg-[#060A14] overflow-hidden shadow-2xl">
      {/* Top Bar inside Canvas */}
      <div className="absolute top-0 inset-x-0 z-20 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-200">
            Digital Twin 3D Simulator
          </span>
          <span className="text-slate-600">·</span>
          <span className="text-xs text-slate-400 font-mono">Pondicherry Promenade (#STR-PDY-01) Spatial Mesh</span>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => handleSetViewAngle('iso')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
              viewAngle === 'iso' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Perspective Orbit
          </button>
          <button
            onClick={() => handleSetViewAngle('top')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
              viewAngle === 'top' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Plan View (2D)
          </button>
          <button
            onClick={() => handleSetViewAngle('checkout')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
              viewAngle === 'checkout' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Checkout Bay View
          </button>
        </div>
      </div>

      {/* 3D Canvas Container */}
      <div ref={mountRef} className="w-full h-[460px] md:h-[540px] cursor-grab active:cursor-grabbing" />

      {/* Floating HUD: What-If Simulation Controls */}
      <div className="p-5 bg-gradient-to-t from-slate-950 via-slate-950/95 to-slate-950/80 border-t border-slate-800/80">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h4 className="text-sm font-semibold text-slate-200 tracking-tight">
              What-If Scenario Simulation
            </h4>
            <span className="text-xs text-slate-500">· Test before changing store</span>
          </div>

          <div className="text-[11px] font-mono text-cyan-400/90 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-800/40">
            AI-GENERATED ESTIMATE
          </div>
        </div>

        {/* Scenario Selection Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4">
          <button
            onClick={() => handleApplyScenario('baseline')}
            className={`p-3 text-left rounded-xl border transition-all text-xs ${
              activeScenario === 'baseline'
                ? 'bg-slate-800/90 border-slate-600 text-slate-100 shadow-md'
                : 'bg-slate-900/40 border-slate-800/60 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="font-semibold text-slate-200 mb-0.5">Current Baseline</div>
            <div className="text-slate-400 text-[11px]">3 Active counters, standard aisle 5</div>
          </button>

          <button
            onClick={() => handleApplyScenario('counter4')}
            className={`p-3 text-left rounded-xl border transition-all text-xs ${
              activeScenario === 'counter4'
                ? 'bg-cyan-950/60 border-cyan-500/50 text-cyan-100 shadow-lg shadow-cyan-950/50'
                : 'bg-slate-900/40 border-slate-800/60 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="font-semibold text-cyan-300 mb-0.5 flex items-center justify-between">
              <span>Open Billing Counter 4</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-slate-400 text-[11px]">Deploy standby cashier for 20m</div>
          </button>

          <button
            onClick={() => handleApplyScenario('reorganize_aisle')}
            className={`p-3 text-left rounded-xl border transition-all text-xs ${
              activeScenario === 'reorganize_aisle'
                ? 'bg-cyan-950/60 border-cyan-500/50 text-cyan-100 shadow-lg shadow-cyan-950/50'
                : 'bg-slate-900/40 border-slate-800/60 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="font-semibold text-cyan-300 mb-0.5 flex items-center justify-between">
              <span>Widen Aisle 05 Corridor</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-slate-400 text-[11px]">Shift promo stand +1.5m clearance</div>
          </button>

          <button
            onClick={() => handleApplyScenario('rebalance_staff')}
            className={`p-3 text-left rounded-xl border transition-all text-xs ${
              activeScenario === 'rebalance_staff'
                ? 'bg-cyan-950/60 border-cyan-500/50 text-cyan-100 shadow-lg shadow-cyan-950/50'
                : 'bg-slate-900/40 border-slate-800/60 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="font-semibold text-cyan-300 mb-0.5 flex items-center justify-between">
              <span>Rebalance Staff Allocation</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-slate-400 text-[11px]">2 Stockers to checkout assistance</div>
          </button>
        </div>

        {/* Predicted Impact Bar */}
        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800/90 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-200">
                {activeScenario === 'baseline' ? 'Baseline Store Metrics' : 'Projected Operational Outcome'}
              </div>
              <div className="text-[11px] text-slate-400">
                {activeScenario === 'baseline'
                  ? 'Showing live state without operational adjustment'
                  : 'Predicted impact after AI operational adjustment'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div>
              <div className="text-[11px] text-slate-400 font-medium">Waiting Time</div>
              <div className="text-sm font-semibold font-mono text-emerald-400 tabular-nums">
                {activeScenario === 'counter4' ? '↓ 24% (3.8 min)' : activeScenario === 'rebalance_staff' ? '↓ 18% (4.2 min)' : '8.9 min avg'}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-400 font-medium">Congestion</div>
              <div className="text-sm font-semibold font-mono text-emerald-400 tabular-nums">
                {activeScenario === 'reorganize_aisle' ? '↓ 31% nominal' : activeScenario === 'counter4' ? '↓ 28% queue span' : 'High (Counter 3 & Aisle 5)'}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-400 font-medium">Staff Load</div>
              <div className="text-sm font-semibold font-mono text-cyan-400 tabular-nums">
                {activeScenario === 'counter4' ? '↓ 14% balanced' : activeScenario === 'rebalance_staff' ? 'Optimized (+22% output)' : 'Over capacity on Bay'}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2.5 text-[10px] text-slate-500 flex items-center justify-between">
          <span>Simulation / AI-generated estimate — not a guaranteed real-world result.</span>
          <span className="font-mono text-slate-400">FPS: 60 · WebGL 2.0 Physical Render</span>
        </div>
      </div>
    </div>
  );
};

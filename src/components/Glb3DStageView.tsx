import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Box,
  CloudRain,
  Droplets,
  Hand,
  ImagePlus,
  Loader2,
  Orbit,
  RotateCcw,
  Sparkles,
  Upload,
  Wand2,
} from 'lucide-react';
import {
  type ImageTo3DConfig,
  generateGlbFromImage,
  loadImageTo3DConfig,
  saveImageTo3DConfig,
} from '../services/imageTo3dClient';

type StageTool = 'orbit' | 'pull' | 'splash';
type PullZone = 'all' | 'legs' | 'skirt';

const PULL_ZONE_BOUNDS: Record<PullZone, { label: string; minY: number; maxY: number }> = {
  all: { label: '全身自由', minY: -1.0, maxY: 5.0 },
  legs: { label: '腿部 / 丝袜', minY: 0.0, maxY: 0.85 },
  skirt: { label: '裙摆 / 服装', minY: 0.58, maxY: 1.15 },
};

interface SplashParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
}

const BUILTIN_GLB_MODELS = [
  {
    id: 'christmas-cape',
    name: '墨绿圣诞斗篷',
    url: './models/christmas-cape.glb',
    thumb: './presets/christmas-cape/front.jpg',
    desc: '混元 3D PBR 真 3D 网格',
  },
  {
    id: 'baiyueguang',
    name: '白月光',
    url: './models/baiyueguang.glb',
    thumb: './presets/baiyueguang/front.jpg',
    desc: '混元 3D PBR 真 3D 网格',
  },
  {
    id: 'anime',
    name: '银发动漫少女',
    url: './models/anime.glb',
    thumb: './presets/anime/front.jpg',
    desc: '混元 3D PBR 真 3D 网格',
  },
];

function createSoftShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 120);
  g.addColorStop(0, 'rgba(30, 43, 79, 0.32)');
  g.addColorStop(0.5, 'rgba(30, 43, 79, 0.12)');
  g.addColorStop(1, 'rgba(30, 43, 79, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export const Glb3DStageView: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const glbInputRef = useRef<HTMLInputElement>(null);
  const imgInputRef = useRef<HTMLInputElement>(null);

  const [tool, setTool] = useState<StageTool>('orbit');
  const toolRef = useRef<StageTool>('orbit');
  toolRef.current = tool;

  const [wetness, setWetness] = useState(0);
  const wetnessRef = useRef(0);
  wetnessRef.current = wetness;

  const [rainOn, setRainOn] = useState(false);
  const rainRef = useRef(false);
  rainRef.current = rainOn;

  const [autoSpin, setAutoSpin] = useState(false);
  const autoSpinRef = useRef(false);
  autoSpinRef.current = autoSpin;

  const [pullZone, setPullZone] = useState<PullZone>('all');
  const pullZoneRef = useRef<PullZone>('all');
  pullZoneRef.current = pullZone;

  const [pullRadius, setPullRadius] = useState(0.14);
  const [holdPull, setHoldPull] = useState(false);
  const holdPullRef = useRef(false);
  holdPullRef.current = holdPull;

  const [modelName, setModelName] = useState(BUILTIN_GLB_MODELS[0].name);
  const [isLoadingModel, setIsLoadingModel] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Image-to-3D BYOK state
  const [img23dCfg, setImg23dCfg] = useState<ImageTo3DConfig>(() => loadImageTo3DConfig());
  const [genBusy, setGenBusy] = useState(false);
  const [genProgress, setGenProgress] = useState('');
  const [genError, setGenError] = useState<string | null>(null);

  // Three.js refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelRootRef = useRef<THREE.Group | null>(null);
  const meshesRef = useRef<THREE.Mesh[]>([]);
  const origRoughnessMapRef = useRef<Map<THREE.Material, number>>(new Map());
  const particlesRef = useRef<SplashParticle[]>([]);
  const dropletGeoRef = useRef<THREE.SphereGeometry | null>(null);
  const dropletMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);

  // Shared GPU shader uniforms for zero-lag 60fps 3D elastic pull (world space)
  const pullUniformsRef = useRef({
    uPullOrigin: { value: new THREE.Vector3(0, 0, 0) },
    uPullOffset: { value: new THREE.Vector3(0, 0, 0) },
    uPullRadius: { value: 0.14 },
    uPullMinY: { value: -1.0 },
    uPullMaxY: { value: 5.0 },
  });

  const pullAnimRef = useRef({
    active: false,
    dragPlane: new THREE.Plane(),
    startWorld: new THREE.Vector3(),
    vel: new THREE.Vector3(),
  });

  // Sync OrbitControls enabled state immediately when tool changes (prevents event fighting)
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.enabled = tool === 'orbit';
    }
  }, [tool]);

  const showNotice = useCallback((msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => {
      setStatusMsg((curr) => (curr === msg ? null : curr));
    }, 3200);
  }, []);

  const applyWetnessToMaterials = useCallback((w: number) => {
    const root = modelRootRef.current;
    if (!root) return;
    root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m) continue;
        if (!origRoughnessMapRef.current.has(m)) {
          const baseR = 'roughness' in m && typeof (m as any).roughness === 'number' ? (m as any).roughness : 0.65;
          origRoughnessMapRef.current.set(m, baseR);
        }
        const baseR = origRoughnessMapRef.current.get(m) ?? 0.65;
        if ('roughness' in m) {
          (m as THREE.MeshStandardMaterial).roughness = Math.max(0.08, baseR * (1 - w * 0.8));
        }
        if ('envMapIntensity' in m) {
          (m as THREE.MeshStandardMaterial).envMapIntensity = 0.85 + w * 1.1;
        }
      }
    });
  }, []);

  const spawnSplashAt = useCallback((worldPoint: THREE.Vector3, count = 16) => {
    const scene = sceneRef.current;
    if (!scene || !dropletGeoRef.current || !dropletMatRef.current) return;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(dropletGeoRef.current, dropletMatRef.current);
      m.position.copy(worldPoint);
      const speed = 0.55 + Math.random() * 1.25;
      const theta = Math.random() * Math.PI * 2;
      const up = 0.35 + Math.random() * 0.95;
      const vel = new THREE.Vector3(Math.cos(theta) * speed, up, Math.sin(theta) * speed);
      scene.add(m);
      particlesRef.current.push({ mesh: m, vel, life: 0, maxLife: 0.6 + Math.random() * 0.4 });
    }
  }, []);

  const mountModelObject = useCallback(
    (object: THREE.Object3D, label: string) => {
      const root = modelRootRef.current;
      if (!root) return;

      while (root.children.length > 0) {
        root.remove(root.children[0]);
      }
      meshesRef.current = [];
      origRoughnessMapRef.current.clear();
      pullUniformsRef.current.uPullOffset.value.set(0, 0, 0);
      pullAnimRef.current.vel.set(0, 0, 0);
      pullAnimRef.current.active = false;

      // Normalize scale & center onto pedestal (y = 0)
      const box = new THREE.Box3().setFromObject(object);
      const size = new THREE.Vector3();
      box.getSize(size);
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const scale = 1.72 / maxDim;
      object.scale.multiplyScalar(scale);

      const box2 = new THREE.Box3().setFromObject(object);
      const center = new THREE.Vector3();
      box2.getCenter(center);
      object.position.x -= center.x;
      object.position.z -= center.z;
      object.position.y -= box2.min.y;

      const uniforms = pullUniformsRef.current;

      // Inject GPU vertex shader deformation into all mesh materials
      object.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        meshesRef.current.push(child);
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const mat of mats) {
          if (!mat) continue;
          mat.onBeforeCompile = (shader: THREE.WebGLProgramParametersWithUniforms) => {
            shader.uniforms.uPullOrigin = uniforms.uPullOrigin;
            shader.uniforms.uPullOffset = uniforms.uPullOffset;
            shader.uniforms.uPullRadius = uniforms.uPullRadius;
            shader.uniforms.uPullMinY = uniforms.uPullMinY;
            shader.uniforms.uPullMaxY = uniforms.uPullMaxY;
            shader.vertexShader =
              `uniform vec3 uPullOrigin;\nuniform vec3 uPullOffset;\nuniform float uPullRadius;\nuniform float uPullMinY;\nuniform float uPullMaxY;\n` +
              shader.vertexShader;
            shader.vertexShader = shader.vertexShader.replace(
              '#include <project_vertex>',
              `
              vec4 mvPosition = vec4( transformed, 1.0 );
              #ifdef USE_BATCHING
                mvPosition = batchingMatrix * mvPosition;
              #endif
              #ifdef USE_INSTANCING
                mvPosition = instanceMatrix * mvPosition;
              #endif
              vec4 pullWorldPos = modelMatrix * mvPosition;
              float pullDist = distance(pullWorldPos.xyz, uPullOrigin);
              float zoneMask = smoothstep(uPullMinY - 0.06, uPullMinY + 0.04, pullWorldPos.y)
                             * (1.0 - smoothstep(uPullMaxY - 0.04, uPullMaxY + 0.06, pullWorldPos.y));
              float pullWeight = zoneMask * exp(-(pullDist * pullDist) / max(0.0004, 2.0 * uPullRadius * uPullRadius));
              pullWorldPos.xyz += uPullOffset * pullWeight;
              mvPosition = viewMatrix * pullWorldPos;
              gl_Position = projectionMatrix * mvPosition;
              `
            );
          };
          mat.customProgramCacheKey = () => 'taisi-gpu-pull-v2';
          mat.needsUpdate = true;
        }
      });

      root.add(object);
      setModelName(label);
      applyWetnessToMaterials(wetnessRef.current);
      if (controlsRef.current && cameraRef.current) {
        controlsRef.current.target.set(0, 0.82, 0);
        cameraRef.current.position.set(0, 1.02, 2.95);
        controlsRef.current.update();
      }
    },
    [applyWetnessToMaterials]
  );

  const loadGlbFromUrl = useCallback(
    async (url: string, label: string) => {
      setIsLoadingModel(true);
      try {
        const loader = new GLTFLoader();
        const gltf = await loader.loadAsync(url);
        mountModelObject(gltf.scene, label);
      } catch (err: any) {
        showNotice(`加载 GLB 失败：${err?.message || '格式不支持或跨域受限'}`);
      } finally {
        setIsLoadingModel(false);
      }
    },
    [mountModelObject, showNotice]
  );

  const handleGlbFile = useCallback(
    (file: File) => {
      const url = URL.createObjectURL(file);
      void loadGlbFromUrl(url, file.name.replace(/\.(glb|gltf)$/i, '')).finally(() => {
        window.setTimeout(() => URL.revokeObjectURL(url), 5000);
      });
    },
    [loadGlbFromUrl]
  );

  const handleImageTo3D = useCallback(
    async (file: File) => {
      setGenError(null);
      setGenBusy(true);
      setGenProgress('准备提交 Image-to-3D 任务...');
      try {
        saveImageTo3DConfig(img23dCfg);
        const glbUrl = await generateGlbFromImage(file, img23dCfg, (status, pct) => {
          setGenProgress(`${status} ${pct}%`);
        });
        setGenProgress('正在载入生成的 3D 模型...');
        await loadGlbFromUrl(glbUrl, file.name.replace(/\.[^.]+$/, '') + ' (AI 3D)');
      } catch (err: any) {
        setGenError(err?.message || '生成失败');
      } finally {
        setGenBusy(false);
        setGenProgress('');
      }
    },
    [img23dCfg, loadGlbFromUrl]
  );

  // Initialize Three.js WebGL stage
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.05,
      50
    );
    camera.position.set(0, 1.02, 2.95);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Studio IBL for natural PBR skin, cloth, and wet clearcoat reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.target.set(0, 0.82, 0);
    controls.minDistance = 0.85;
    controls.maxDistance = 5.5;
    controls.enabled = toolRef.current === 'orbit';
    controls.update();
    controlsRef.current = controls;

    // Clean studio lighting (no harsh self-shadow acne)
    const hemi = new THREE.HemisphereLight(0xfffdf9, 0xd8d2e0, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff8f0, 1.25);
    keyLight.position.set(2.2, 3.8, 3.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.65);
    fillLight.position.set(-2.6, 2.2, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xfef3c7, 0.85);
    rimLight.position.set(-1.4, 2.8, -3.2);
    scene.add(rimLight);

    // Soft contact shadow disc on pedestal
    const shadowTex = createSoftShadowTexture();
    const shadowDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 0.95),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.002;
    scene.add(shadowDisc);

    // Sleek frosted acrylic pedestal
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.64, 0.05, 64),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.2,
        metalness: 0.04,
        clearcoat: 0.75,
        clearcoatRoughness: 0.14,
      })
    );
    pedestal.position.y = -0.025;
    scene.add(pedestal);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.585, 0.0045, 16, 80),
      new THREE.MeshStandardMaterial({ color: 0x1a7f74, roughness: 0.25, metalness: 0.55 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.001;
    scene.add(ring);

    const modelRoot = new THREE.Group();
    scene.add(modelRoot);
    modelRootRef.current = modelRoot;

    dropletGeoRef.current = new THREE.SphereGeometry(0.014, 8, 8);
    dropletMatRef.current = new THREE.MeshPhysicalMaterial({
      color: 0xd8f3ff,
      roughness: 0.05,
      transmission: 0.85,
      ior: 1.33,
      transparent: true,
      opacity: 0.85,
    });

    // Load default built-in GLB character
    void loadGlbFromUrl(BUILTIN_GLB_MODELS[0].url, BUILTIN_GLB_MODELS[0].name);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const updateNdc = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (ev: PointerEvent) => {
      if (ev.button !== 0 || toolRef.current === 'orbit') return;
      updateNdc(ev);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(meshesRef.current, false);
      if (hits.length === 0) return;

      const hit = hits[0];
      if (toolRef.current === 'splash') {
        spawnSplashAt(hit.point, 18);
        setWetness((prev) => {
          const next = Math.min(1, +(prev + 0.18).toFixed(2));
          applyWetnessToMaterials(next);
          return next;
        });
        return;
      }

      if (toolRef.current === 'pull') {
        const bounds = PULL_ZONE_BOUNDS[pullZoneRef.current];
        if (hit.point.y < bounds.minY || hit.point.y > bounds.maxY) {
          showNotice(`当前锁定部位：${bounds.label}`);
          return;
        }
        const camDir = new THREE.Vector3();
        camera.getWorldDirection(camDir);
        pullAnimRef.current.active = true;
        pullAnimRef.current.startWorld.copy(hit.point);
        pullAnimRef.current.dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), hit.point);
        pullAnimRef.current.vel.set(0, 0, 0);
        pullUniformsRef.current.uPullOrigin.value.copy(hit.point);
        pullUniformsRef.current.uPullOffset.value.set(0, 0, 0);
      }
    };

    const onPointerMove = (ev: PointerEvent) => {
      if (!pullAnimRef.current.active) return;
      updateNdc(ev);
      raycaster.setFromCamera(pointerNdc, camera);
      const currentWorld = new THREE.Vector3();
      if (!raycaster.ray.intersectPlane(pullAnimRef.current.dragPlane, currentWorld)) return;
      const delta = currentWorld.sub(pullAnimRef.current.startWorld);
      if (delta.length() > 0.2) delta.setLength(0.2);
      pullUniformsRef.current.uPullOffset.value.copy(delta);
    };

    const onPointerUp = () => {
      if (pullAnimRef.current.active) {
        pullAnimRef.current.active = false;
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      if (autoSpinRef.current && modelRootRef.current) {
        modelRootRef.current.rotation.y += dt * 0.65;
      }

      if (rainRef.current && Math.random() < 0.35) {
        spawnSplashAt(
          new THREE.Vector3((Math.random() - 0.5) * 0.5, 1.35 + Math.random() * 0.45, (Math.random() - 0.5) * 0.35),
          2
        );
      }

      const alive: SplashParticle[] = [];
      for (const p of particlesRef.current) {
        p.life += dt;
        if (p.life >= p.maxLife) {
          scene.remove(p.mesh);
          continue;
        }
        p.vel.y -= 4.8 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        p.mesh.scale.setScalar(Math.max(0.15, 1 - p.life / p.maxLife));
        alive.push(p);
      }
      particlesRef.current = alive;

      // GPU uniform spring rebound (skipped when holdPull is active)
      if (!pullAnimRef.current.active && !holdPullRef.current) {
        const off = pullUniformsRef.current.uPullOffset.value;
        const vel = pullAnimRef.current.vel;
        if (off.lengthSq() > 1e-7 || vel.lengthSq() > 1e-6) {
          const stiffness = 240;
          const damping = 16;
          vel.x += (-stiffness * off.x - damping * vel.x) * dt;
          vel.y += (-stiffness * off.y - damping * vel.y) * dt;
          vel.z += (-stiffness * off.z - damping * vel.z) * dt;
          off.addScaledVector(vel, dt);
          if (off.lengthSq() < 1e-7 && vel.lengthSq() < 1e-6) {
            off.set(0, 0, 0);
            vel.set(0, 0, 0);
          }
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      shadowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [applyWetnessToMaterials, loadGlbFromUrl, spawnSplashAt]);

  return (
    <div
      className="flex-1 min-h-0 flex relative overflow-hidden bg-[#F4F1EA]"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const f = e.dataTransfer.files?.[0];
        if (f && /\.(glb|gltf)$/i.test(f.name)) {
          handleGlbFile(f);
        }
      }}
    >
      <input
        ref={glbInputRef}
        type="file"
        accept=".glb,.gltf"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f) handleGlbFile(f);
        }}
      />
      <input
        ref={imgInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f) void handleImageTo3D(f);
        }}
      />

      {/* Left Rail: GLB Presets & Local Import */}
      <aside className="hidden lg:flex w-60 xl:w-64 shrink-0 border-r border-[#E5E0D6] bg-[#FAF8F4] flex-col min-h-0">
        <div className="p-3 border-b border-[#E5E0D6]">
          <div className="text-xs font-extrabold text-[#1E2B4F] flex items-center gap-1.5">
            <Box className="w-3.5 h-3.5 text-[#1A7F74]" />
            <span>GLB 真 3D 模型库</span>
          </div>
          <p className="text-[10.5px] text-[#7A746C] mt-0.5">
            支持拖入任意 .glb 或由 AI 图生 3D
          </p>
        </div>
        <div className="flex-1 overflow-y-auto studio-scroll p-3 space-y-2.5">
          <button
            type="button"
            onClick={() => glbInputRef.current?.click()}
            className="w-full py-2.5 px-3 rounded-xl border-2 border-dashed border-[#1A7F74]/40 bg-[#E5F4F1]/50 hover:bg-[#E5F4F1] text-[#1A7F74] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>导入本地 .glb 模型</span>
          </button>

          <div className="text-[10.5px] font-bold text-[#7A746C] pt-1">内置真 3D 角色</div>
          {BUILTIN_GLB_MODELS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => void loadGlbFromUrl(item.url, item.name)}
              className={`w-full text-left p-2 rounded-xl border transition cursor-pointer flex items-center gap-2.5 ${
                modelName === item.name
                  ? 'border-[#1A7F74] bg-[#E5F4F1]/70'
                  : 'border-[#E5E0D6] bg-white hover:border-[#1A7F74]/50'
              }`}
            >
              <img
                src={item.thumb}
                alt={item.name}
                className="w-10 h-13 rounded-lg object-cover object-top border border-[#E5E0D6] shrink-0"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#1E2B4F] truncate">{item.name}</div>
                <div className="text-[10px] text-[#7A746C] mt-0.5 truncate">{item.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Center Three.js Viewport */}
      <main className="flex-1 min-w-0 min-h-0 relative flex flex-col bg-[radial-gradient(circle_at_50%_38%,#ffffff_0%,#f5f1ea_55%,#e8e1d5_100%)]">
        <div
          ref={mountRef}
          className={`w-full h-full ${tool === 'orbit' ? 'cursor-grab active:cursor-grabbing' : 'cursor-crosshair'}`}
        />

        {/* Top Badge */}
        <div className="absolute top-3 left-3 z-10 px-3 py-1.5 rounded-xl bg-white/90 border border-[#DCD6C9] shadow-xs text-xs font-bold text-[#1E2B4F] flex items-center gap-2 pointer-events-none">
          <Sparkles className="w-3.5 h-3.5 text-[#1A7F74]" />
          <span className="truncate max-w-[200px]">{modelName}</span>
          <span className="text-[10px] font-mono-num text-[#7A746C]">湿润 {Math.round(wetness * 100)}%</span>
        </div>

        {isLoadingModel && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-[#F3F0E8]/75 backdrop-blur-xs">
            <Loader2 className="w-6 h-6 animate-spin text-[#1A7F74]" />
            <span className="text-xs font-bold text-[#1E2B4F]">正在解析 3D GLB 模型...</span>
          </div>
        )}

        {statusMsg && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full bg-[#1E2B4F]/92 text-white text-xs font-semibold shadow-lg">
            {statusMsg}
          </div>
        )}

        {/* Bottom Interactive Tool Dock */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-[#FAF8F4]/95 border border-[#DCD6C9] shadow-lg backdrop-blur-sm max-w-[95vw] overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setTool('orbit')}
            className={`h-8 px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              tool === 'orbit' ? 'bg-[#1A7F74] text-white' : 'bg-white border border-[#E5E0D6] text-[#1E2B4F]'
            }`}
          >
            <Orbit className="w-3.5 h-3.5" />
            <span>3D 视角</span>
          </button>
          <button
            type="button"
            onClick={() => setTool('pull')}
            className={`h-8 px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              tool === 'pull' ? 'bg-[#1A7F74] text-white' : 'bg-white border border-[#E5E0D6] text-[#1E2B4F]'
            }`}
          >
            <Hand className="w-3.5 h-3.5" />
            <span>3D 顶点拉扯</span>
          </button>
          <button
            type="button"
            onClick={() => setTool('splash')}
            className={`h-8 px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              tool === 'splash' ? 'bg-[#1A7F74] text-white' : 'bg-white border border-[#E5E0D6] text-[#1E2B4F]'
            }`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>泼水高光</span>
          </button>

          <div className="w-px h-5 bg-[#E2DDD2] mx-0.5 shrink-0" />

          <button
            type="button"
            onClick={() => {
              spawnSplashAt(new THREE.Vector3(0, 1.0, 0.2), 36);
              setWetness((prev) => {
                const next = Math.min(1, +(prev + 0.35).toFixed(2));
                applyWetnessToMaterials(next);
                return next;
              });
            }}
            className="h-8 px-2.5 rounded-xl bg-white border border-[#E5E0D6] hover:border-[#1A7F74] text-xs font-bold text-[#1E2B4F] cursor-pointer whitespace-nowrap"
          >
            一捧水
          </button>
          <button
            type="button"
            onClick={() => setRainOn((v) => !v)}
            className={`h-8 px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
              rainOn ? 'bg-[#E5F4F1] border border-[#1A7F74]/40 text-[#1A7F74]' : 'bg-white border border-[#E5E0D6] text-[#1E2B4F]'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>细雨</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setWetness(0);
              setRainOn(false);
              applyWetnessToMaterials(0);
            }}
            className="h-8 px-2.5 rounded-xl bg-white border border-[#E5E0D6] hover:border-[#1A7F74] text-xs font-bold text-[#1E2B4F] cursor-pointer whitespace-nowrap"
          >
            擦干
          </button>
          <button
            type="button"
            onClick={() => setAutoSpin((v) => !v)}
            className={`h-8 px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
              autoSpin ? 'bg-[#E5F4F1] border border-[#1A7F74]/40 text-[#1A7F74]' : 'bg-white border border-[#E5E0D6] text-[#1E2B4F]'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>自转</span>
          </button>
        </div>
      </main>

      {/* Right Rail: Water Gloss Controls & Image-to-3D BYOK */}
      <aside className="hidden lg:flex w-72 xl:w-[300px] shrink-0 border-l border-[#E5E0D6] bg-[#FAF8F4] flex-col min-h-0">
        <div className="flex-1 overflow-y-auto studio-scroll p-3.5 space-y-4">
          {/* Pull Zone, Radius & Hold Controls */}
          <div className="rounded-2xl border border-[#E5E0D6] bg-white p-3.5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#1E2B4F]">3D 拉扯部位与手感</span>
              <button
                type="button"
                onClick={() => {
                  pullUniformsRef.current.uPullOffset.value.set(0, 0, 0);
                  pullAnimRef.current.vel.set(0, 0, 0);
                }}
                className="text-[10.5px] font-semibold text-[#1A7F74] hover:underline cursor-pointer"
              >
                复位形变
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1">
              {(['all', 'legs', 'skirt'] as PullZone[]).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => {
                    setPullZone(z);
                    pullUniformsRef.current.uPullMinY.value = PULL_ZONE_BOUNDS[z].minY;
                    pullUniformsRef.current.uPullMaxY.value = PULL_ZONE_BOUNDS[z].maxY;
                  }}
                  className={`h-8 rounded-lg text-[10.5px] font-bold border cursor-pointer transition ${
                    pullZone === z
                      ? 'border-[#1A7F74] bg-[#E5F4F1] text-[#1A7F74]'
                      : 'border-[#E5E0D6] bg-[#FAF8F4] text-[#5D5851]'
                  }`}
                >
                  {PULL_ZONE_BOUNDS[z].label}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#5D5851]">拉扯范围半径</span>
                <span className="font-mono-num font-bold text-[#1A7F74]">{Math.round(pullRadius * 100)}cm</span>
              </div>
              <input
                type="range"
                className="studio-slider"
                min={0.06}
                max={0.26}
                step={0.01}
                value={pullRadius}
                onChange={(e) => {
                  const r = parseFloat(e.target.value) || 0.14;
                  setPullRadius(r);
                  pullUniformsRef.current.uPullRadius.value = r;
                }}
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setHoldPull(false)}
                className={`h-8 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
                  !holdPull
                    ? 'border-[#1A7F74] bg-[#E5F4F1] text-[#1A7F74]'
                    : 'border-[#E5E0D6] bg-[#FAF8F4] text-[#5D5851]'
                }`}
              >
                松手弹性回弹
              </button>
              <button
                type="button"
                onClick={() => setHoldPull(true)}
                className={`h-8 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
                  holdPull
                    ? 'border-[#1A7F74] bg-[#E5F4F1] text-[#1A7F74]'
                    : 'border-[#E5E0D6] bg-[#FAF8F4] text-[#5D5851]'
                }`}
              >
                保持拉扯定格
              </button>
            </div>
          </div>

          {/* Wetness & Gloss Control */}
          <div className="rounded-2xl border border-[#E5E0D6] bg-white p-3.5 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#1E2B4F]">表面湿润与油亮高光</span>
              <span className="text-xs font-mono-num font-bold text-[#1A7F74]">{Math.round(wetness * 100)}%</span>
            </div>
            <input
              type="range"
              className="studio-slider"
              min={0}
              max={1}
              step={0.02}
              value={wetness}
              onChange={(e) => {
                const v = parseFloat(e.target.value) || 0;
                setWetness(v);
                applyWetnessToMaterials(v);
              }}
            />
            <p className="text-[10.5px] text-[#7A746C] leading-relaxed">
              切换底部「3D 顶点拉扯」可在 GPU 着色器中 60fps 实时拉扯模型并触发弹簧回弹；切换「泼水高光」点击表面可产生 3D 水花粒子与湿润反射。
            </p>
          </div>

          {/* Image-to-3D BYOK Panel */}
          <div className="rounded-2xl border border-[#E5E0D6] bg-white p-3.5 shadow-xs space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E2B4F]">
              <Wand2 className="w-3.5 h-3.5 text-[#1A7F74]" />
              <span>AI 图生真 3D（.glb）</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {(['tencent', 'meshy', 'tripo'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    const next = { ...img23dCfg, provider: p };
                    setImg23dCfg(next);
                    saveImageTo3DConfig(next);
                  }}
                  className={`h-8 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
                    img23dCfg.provider === p
                      ? 'border-[#1A7F74] bg-[#E5F4F1] text-[#1A7F74]'
                      : 'border-[#E5E0D6] bg-[#FAF8F4] text-[#5D5851]'
                  }`}
                >
                  {p === 'tencent' ? '混元 3D' : p === 'meshy' ? 'Meshy' : 'Tripo3D'}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-[#5D5851]">API Key（仅存本地）</label>
              <input
                type="password"
                value={img23dCfg.apiKey}
                onChange={(e) => {
                  const next = { ...img23dCfg, apiKey: e.target.value };
                  setImg23dCfg(next);
                  saveImageTo3DConfig(next);
                }}
                placeholder={img23dCfg.provider === 'meshy' ? 'msy_...' : 'sk-... / tsk_...'}
                className="w-full h-8 px-2.5 rounded-lg border border-[#DCD6C9] bg-[#FAF8F4] text-xs text-[#1E2B4F] focus:border-[#1A7F74] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-[#5D5851]">CORS 代理前缀（可选）</label>
              <input
                type="text"
                value={img23dCfg.corsProxy || ''}
                onChange={(e) => {
                  const next = { ...img23dCfg, corsProxy: e.target.value };
                  setImg23dCfg(next);
                  saveImageTo3DConfig(next);
                }}
                placeholder="留空直连，如遇跨域可填代理前缀"
                className="w-full h-8 px-2.5 rounded-lg border border-[#DCD6C9] bg-[#FAF8F4] text-xs text-[#1E2B4F] focus:border-[#1A7F74] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="button"
              disabled={genBusy}
              onClick={() => imgInputRef.current?.click()}
              className="w-full h-9 rounded-xl bg-[#1A7F74] hover:bg-[#156960] disabled:opacity-55 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
            >
              {genBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
              <span>{genBusy ? '正在生成 3D...' : '上传角色图生成 .glb'}</span>
            </button>

            {genProgress && (
              <div className="text-[11px] font-semibold text-[#1A7F74] bg-[#E5F4F1] px-2.5 py-1.5 rounded-lg">
                {genProgress}
              </div>
            )}
            {genError && (
              <div className="text-[11px] font-semibold text-[#DC2626] bg-[#FEE2E2] px-2.5 py-1.5 rounded-lg break-all">
                {genError}
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};

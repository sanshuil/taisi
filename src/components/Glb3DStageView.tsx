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

interface MeshDeformRecord {
  mesh: THREE.Mesh;
  basePositions: Float32Array;
  activeIndices: number[];
  activeWeights: number[];
  /** Current 3D local-space pull displacement applied to activeIndices */
  pullOffset: THREE.Vector3;
  pullVel: THREE.Vector3;
  dirty: boolean;
}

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
  const deformRecordsRef = useRef<MeshDeformRecord[]>([]);
  const origRoughnessMapRef = useRef<Map<THREE.Material, number>>(new Map());
  const particlesRef = useRef<SplashParticle[]>([]);
  const dropletGeoRef = useRef<THREE.SphereGeometry | null>(null);
  const dropletMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);

  // Active 3D pull state
  const pullStateRef = useRef<{
    active: boolean;
    record: MeshDeformRecord | null;
    hitLocal: THREE.Vector3;
    dragPlane: THREE.Plane;
    startWorld: THREE.Vector3;
  }>({
    active: false,
    record: null,
    hitLocal: new THREE.Vector3(),
    dragPlane: new THREE.Plane(),
    startWorld: new THREE.Vector3(),
  });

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
          const baseR = 'roughness' in m && typeof (m as any).roughness === 'number' ? (m as any).roughness : 0.6;
          origRoughnessMapRef.current.set(m, baseR);
        }
        const baseR = origRoughnessMapRef.current.get(m) ?? 0.6;
        if ('roughness' in m) {
          (m as THREE.MeshStandardMaterial).roughness = Math.max(0.06, baseR * (1 - w * 0.82));
        }
        if ('clearcoat' in m) {
          (m as THREE.MeshPhysicalMaterial).clearcoat = Math.min(1, 0.12 + w * 0.88);
          (m as THREE.MeshPhysicalMaterial).clearcoatRoughness = Math.max(0.04, 0.38 * (1 - w * 0.85));
        }
        m.needsUpdate = true;
      }
    });
  }, []);

  const spawnSplashAt = useCallback((worldPoint: THREE.Vector3, count = 16) => {
    const scene = sceneRef.current;
    if (!scene || !dropletGeoRef.current || !dropletMatRef.current) return;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(dropletGeoRef.current, dropletMatRef.current);
      m.position.copy(worldPoint);
      const speed = 0.6 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const up = 0.4 + Math.random() * 1.1;
      const vel = new THREE.Vector3(Math.cos(theta) * speed, up, Math.sin(theta) * speed);
      scene.add(m);
      particlesRef.current.push({ mesh: m, vel, life: 0, maxLife: 0.65 + Math.random() * 0.45 });
    }
  }, []);

  const mountModelObject = useCallback(
    (object: THREE.Object3D, label: string) => {
      const root = modelRootRef.current;
      if (!root) return;

      // Clear previous model
      while (root.children.length > 0) {
        root.remove(root.children[0]);
      }
      deformRecordsRef.current = [];
      origRoughnessMapRef.current.clear();

      // Normalize scale & center onto pedestal (y = 0)
      const box = new THREE.Box3().setFromObject(object);
      const size = new THREE.Vector3();
      box.getSize(size);
      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const targetHeight = 1.75;
      const scale = targetHeight / maxDim;
      object.scale.multiplyScalar(scale);

      const box2 = new THREE.Box3().setFromObject(object);
      const center = new THREE.Vector3();
      box2.getCenter(center);
      object.position.x -= center.x;
      object.position.z -= center.z;
      object.position.y -= box2.min.y;

      // Prepare vertex buffers for 3D elastic pull
      object.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        child.castShadow = true;
        child.receiveShadow = true;
        const geom = child.geometry;
        if (geom && geom.attributes.position) {
          const pos = geom.attributes.position;
          const base = new Float32Array(pos.array.length);
          base.set(pos.array as Float32Array);
          deformRecordsRef.current.push({
            mesh: child,
            basePositions: base,
            activeIndices: [],
            activeWeights: [],
            pullOffset: new THREE.Vector3(),
            pullVel: new THREE.Vector3(),
            dirty: false,
          });
        }
      });

      root.add(object);
      setModelName(label);
      applyWetnessToMaterials(wetnessRef.current);
      if (controlsRef.current && cameraRef.current) {
        controlsRef.current.target.set(0, 0.9, 0);
        cameraRef.current.position.set(0, 1.15, 2.75);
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
        showNotice(`已加载 3D 模型：${label}`);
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
    scene.background = new THREE.Color(0xf3f0e8);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(38, container.clientWidth / Math.max(1, container.clientHeight), 0.05, 50);
    camera.position.set(0, 1.15, 2.75);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // High-quality studio IBL environment for realistic PBR skin, silk, and wet reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.background = null; // Let CSS radial studio backdrop shine through

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.target.set(0, 0.9, 0);
    controls.minDistance = 0.85;
    controls.maxDistance = 6.0;
    controls.update();
    controlsRef.current = controls;

    // Refined studio three-point lighting
    const hemi = new THREE.HemisphereLight(0xfffdf9, 0xd8d0e0, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.45);
    keyLight.position.set(2.2, 4.0, 3.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.65);
    fillLight.position.set(-2.6, 2.2, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xfef3c7, 0.95);
    rimLight.position.set(-1.5, 3.0, -3.2);
    scene.add(rimLight);

    // Sleek frosted acrylic pedestal + soft shadow disc
    const pedestalGeo = new THREE.CylinderGeometry(0.62, 0.68, 0.055, 64);
    const pedestalMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.18,
      metalness: 0.04,
      transmission: 0.25,
      thickness: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -0.028;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const ringGeo = new THREE.TorusGeometry(0.625, 0.005, 16, 80);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x1a7f74, roughness: 0.25, metalness: 0.6 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.001;
    scene.add(ring);

    const modelRoot = new THREE.Group();
    scene.add(modelRoot);
    modelRootRef.current = modelRoot;

    dropletGeoRef.current = new THREE.SphereGeometry(0.015, 8, 8);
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

    // Raycaster for 3D pull & splash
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
      const meshes = deformRecordsRef.current.map((r) => r.mesh);
      const hits = raycaster.intersectObjects(meshes, false);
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
        const rec = deformRecordsRef.current.find((r) => r.mesh === hit.object);
        if (!rec) return;
        controls.enabled = false;

        // Restore any previous displaced subset before starting a new pull
        if (rec.activeIndices.length > 0) {
          const posAttr = rec.mesh.geometry.attributes.position as THREE.BufferAttribute;
          for (const vi of rec.activeIndices) {
            const b = vi * 3;
            posAttr.setXYZ(vi, rec.basePositions[b], rec.basePositions[b + 1], rec.basePositions[b + 2]);
          }
          posAttr.needsUpdate = true;
        }

        const hitLocal = rec.mesh.worldToLocal(hit.point.clone());
        const worldScale = new THREE.Vector3();
        rec.mesh.getWorldScale(worldScale);
        const avgScale = Math.max(1e-4, (Math.abs(worldScale.x) + Math.abs(worldScale.y) + Math.abs(worldScale.z)) / 3);
        const radius = 0.15 / avgScale;
        const r2 = 2 * radius * radius;
        const maxDist2 = radius * radius * 5.5;

        // Precompute affected vertex subset ONCE on pointerdown
        const indices: number[] = [];
        const weights: number[] = [];
        const base = rec.basePositions;
        for (let i = 0; i < base.length; i += 3) {
          const dx = base[i] - hitLocal.x;
          const dy = base[i + 1] - hitLocal.y;
          const dz = base[i + 2] - hitLocal.z;
          const dist2 = dx * dx + dy * dy + dz * dz;
          if (dist2 <= maxDist2) {
            indices.push(i / 3);
            weights.push(Math.exp(-dist2 / r2));
          }
        }
        rec.activeIndices = indices;
        rec.activeWeights = weights;
        rec.pullOffset.set(0, 0, 0);
        rec.pullVel.set(0, 0, 0);
        rec.dirty = indices.length > 0;

        const camDir = new THREE.Vector3();
        camera.getWorldDirection(camDir);
        const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(camDir.negate(), hit.point);
        pullStateRef.current = {
          active: true,
          record: rec,
          hitLocal,
          dragPlane: plane,
          startWorld: hit.point.clone(),
        };
      }
    };

    const onPointerMove = (ev: PointerEvent) => {
      const ps = pullStateRef.current;
      if (!ps.active || !ps.record) return;
      updateNdc(ev);
      raycaster.setFromCamera(pointerNdc, camera);
      const currentWorld = new THREE.Vector3();
      if (!raycaster.ray.intersectPlane(ps.dragPlane, currentWorld)) return;

      const deltaWorld = currentWorld.sub(ps.startWorld);
      if (deltaWorld.length() > 0.18) deltaWorld.setLength(0.18);

      const targetWorld = ps.startWorld.clone().add(deltaWorld);
      const startLocal = ps.record.mesh.worldToLocal(ps.startWorld.clone());
      const targetLocal = ps.record.mesh.worldToLocal(targetWorld);
      const deltaLocal = targetLocal.sub(startLocal);

      ps.record.pullOffset.copy(deltaLocal);
      const { basePositions, activeIndices, activeWeights, mesh } = ps.record;
      const posAttr = mesh.geometry.attributes.position as THREE.BufferAttribute;

      for (let k = 0; k < activeIndices.length; k++) {
        const vi = activeIndices[k];
        const w = activeWeights[k];
        const b = vi * 3;
        posAttr.setXYZ(
          vi,
          basePositions[b] + deltaLocal.x * w,
          basePositions[b + 1] + deltaLocal.y * w,
          basePositions[b + 2] + deltaLocal.z * w
        );
      }
      ps.record.dirty = true;
      posAttr.needsUpdate = true;
    };

    const onPointerUp = () => {
      if (pullStateRef.current.active) {
        pullStateRef.current.active = false;
        controls.enabled = true;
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

      // Rain droplets
      if (rainRef.current && Math.random() < 0.35) {
        spawnSplashAt(
          new THREE.Vector3((Math.random() - 0.5) * 0.6, 1.35 + Math.random() * 0.5, (Math.random() - 0.5) * 0.4),
          2
        );
      }

      // Step splash particles
      const alive: SplashParticle[] = [];
      for (const p of particlesRef.current) {
        p.life += dt;
        if (p.life >= p.maxLife) {
          scene.remove(p.mesh);
          continue;
        }
        p.vel.y -= 4.8 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        const s = Math.max(0.15, 1 - p.life / p.maxLife);
        p.mesh.scale.setScalar(s);
        alive.push(p);
      }
      particlesRef.current = alive;

      // Step 3D spring rebound when not pulling (O(affectedSubset) - ultra fast)
      if (!pullStateRef.current.active) {
        const stiffness = 220;
        const damping = 16;
        for (const rec of deformRecordsRef.current) {
          if (!rec.dirty || rec.activeIndices.length === 0) continue;
          const off = rec.pullOffset;
          const vel = rec.pullVel;
          const ax = -stiffness * off.x - damping * vel.x;
          const ay = -stiffness * off.y - damping * vel.y;
          const az = -stiffness * off.z - damping * vel.z;
          vel.x += ax * dt;
          vel.y += ay * dt;
          vel.z += az * dt;
          off.x += vel.x * dt;
          off.y += vel.y * dt;
          off.z += vel.z * dt;

          const settled = off.lengthSq() < 1e-7 && vel.lengthSq() < 1e-6;
          if (settled) {
            off.set(0, 0, 0);
            vel.set(0, 0, 0);
          }

          const { basePositions, activeIndices, activeWeights, mesh } = rec;
          const posAttr = mesh.geometry.attributes.position as THREE.BufferAttribute;
          for (let k = 0; k < activeIndices.length; k++) {
            const vi = activeIndices[k];
            const w = activeWeights[k];
            const b = vi * 3;
            posAttr.setXYZ(
              vi,
              basePositions[b] + off.x * w,
              basePositions[b + 1] + off.y * w,
              basePositions[b + 2] + off.z * w
            );
          }
          posAttr.needsUpdate = true;
          if (settled) {
            rec.activeIndices = [];
            rec.activeWeights = [];
            rec.dirty = false;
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
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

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
              切换底部「3D 顶点拉扯」可直接拖拽模型表面并触发弹簧回弹；切换「泼水高光」点击表面可产生 3D 水花粒子与湿润反射。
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
                placeholder={img23dCfg.provider === 'meshy' ? 'msy_...' : 'tsk_...'}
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

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Eye, EyeOff, Layers, Pause, Play, RotateCcw } from 'lucide-react';
import {
  createBlisterPack,
  createComplianceDossier,
  createContactObjects,
  createGlassMedicineBottle,
  createHealthcareShield,
  createMedicalCross,
  createProceduralTextures,
  createReflectivePlatform,
  createTwoToneCapsule,
} from './medicalModels';

export type PharmacySceneVariant =
  | 'home'
  | 'medicines'
  | 'about'
  | 'compliance'
  | 'contact';

interface PharmacySceneProps {
  variant: PharmacySceneVariant;
  className?: string;
  showControls?: boolean;
}

const _scratchVec = new THREE.Vector3();
const _scratchMatrix = new THREE.Matrix4();
const _scratchQuat = new THREE.Quaternion();
const _scratchScale = new THREE.Vector3();
const _scratchColor = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function PharmacyScene({
  variant,
  className = '',
  showControls = false,
}: PharmacySceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);
  const [paused, setPaused] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [cameraResetTick, setCameraResetTick] = useState(0);

  const controlsStateRef = useRef({
    paused: false,
    exploded: false,
    resetRequested: false,
  });

  useEffect(() => {
    controlsStateRef.current.paused = paused;
  }, [paused]);

  useEffect(() => {
    controlsStateRef.current.exploded = exploded;
  }, [exploded]);

  useEffect(() => {
    if (cameraResetTick > 0) {
      controlsStateRef.current.resetRequested = true;
    }
  }, [cameraResetTick]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = Math.max(container.clientWidth, 120);
    const height = Math.max(container.clientHeight, 120);
    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const handleContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored,
    );

    const scene = new THREE.Scene();
    const fogColorMap: Record<PharmacySceneVariant, number> = {
      home: 0xf4fdfb,
      medicines: 0xf0f9ff,
      about: 0xf5f7ff,
      compliance: 0x0f172a,
      contact: 0xecfeff,
    };
    scene.fog = new THREE.FogExp2(fogColorMap[variant], 0.032);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    const baseCamZ =
      variant === 'home' ? 7.4 : variant === 'about' ? 4.7 : 6.4;
    const baseCamY =
      variant === 'home' ? 1.05 : variant === 'about' ? 0.25 : 0.7;
    camera.position.set(0, baseCamY, baseCamZ);
    camera.lookAt(0, 0.1, 0);

    // Warm key light + Cool Hemisphere fill + Rim backlight
    const hemiColors: Record<PharmacySceneVariant, [number, number]> = {
      home: [0xe0f2fe, 0x064e3b],
      medicines: [0xe0f2fe, 0x0d9488],
      about: [0xeef2ff, 0x312e81],
      compliance: [0x99f6e4, 0x0f172a],
      contact: [0xcffafe, 0x0369a1],
    };
    const [skyCol, groundCol] = hemiColors[variant];
    const hemiLight = new THREE.HemisphereLight(skyCol, groundCol, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(4.5, 6.5, 5.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(
      variant === 'about' ? 0x818cf8 : 0x38bdf8,
      1.35,
    );
    rimLight.position.set(-5.0, 2.5, -4.0);
    scene.add(rimLight);

    const textures = createProceduralTextures(
      renderer.capabilities.getMaxAnisotropy(),
    );

    const rootGroup = new THREE.Group();
    if (variant === 'home') {
      rootGroup.position.y = 0.3;
    }
    scene.add(rootGroup);

    interface FloatingEntry {
      obj: THREE.Object3D;
      basePos: THREE.Vector3;
      explodeDir: THREE.Vector3;
      phase: number;
      amp: number;
      rotSpeed: number;
    }
    const floaters: FloatingEntry[] = [];

    const registerFloater = (
      obj: THREE.Object3D,
      pos: [number, number, number],
      explodeDir: [number, number, number],
      phase: number,
      amp = 0.14,
      rotSpeed = 0.35,
    ) => {
      obj.position.set(pos[0], pos[1], pos[2]);
      rootGroup.add(obj);
      floaters.push({
        obj,
        basePos: new THREE.Vector3(...pos),
        explodeDir: new THREE.Vector3(...explodeDir),
        phase,
        amp,
        rotSpeed,
      });
    };

    // Glass orbital rings shared across scenes
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: variant === 'about' ? 0x818cf8 : 0x5eead4,
      roughness: 0.12,
      metalness: 0.25,
      transparent: true,
      opacity: 0.42,
      clearcoat: 1.0,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.022, 12, 72), ringMat);
    ring1.rotation.set(1.18, 0.35, 0);
    rootGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.018, 12, 64), ringMat);
    ring2.rotation.set(-0.95, 0.52, 0.4);
    rootGroup.add(ring2);

    if (variant === 'home') {
      const platform = createReflectivePlatform(textures, 2.35, isSoftwareGl);
      platform.position.y = -1.35;
      rootGroup.add(platform);

      const bottle = createGlassMedicineBottle(textures, isSoftwareGl, 0x0d9488);
      bottle.scale.setScalar(1.06);
      registerFloater(bottle, [-0.15, -1.26, 0.05], [0, 0.4, 0.3], 0.2, 0.06, 0.22);

      const cap1 = createTwoToneCapsule(0x064e3b, 0x5eead4, isSoftwareGl);
      cap1.rotation.set(0.5, 0.2, -0.75);
      registerFloater(cap1, [-1.55, 0.85, 0.45], [-0.8, 0.5, 0.4], 1.1, 0.18, 0.55);

      const cap2 = createTwoToneCapsule(0x0d9488, 0x38bdf8, isSoftwareGl);
      cap2.rotation.set(-0.4, 0.6, 0.85);
      cap2.scale.setScalar(0.85);
      registerFloater(cap2, [1.55, -0.1, 0.72], [0.8, -0.2, 0.5], 2.4, 0.16, 0.48);

      const blister = createBlisterPack(textures, isSoftwareGl);
      blister.rotation.set(0.25, -0.45, 0.2);
      registerFloater(blister, [1.35, 0.92, -0.2], [0.85, 0.55, -0.2], 0.8, 0.14, 0.3);

      const cross = createMedicalCross(0x0d9488);
      cross.scale.setScalar(0.78);
      registerFloater(cross, [-1.45, -0.35, 0.55], [-0.85, -0.2, 0.4], 1.9, 0.15, 0.42);

      const shield = createHealthcareShield(0x064e3b, isSoftwareGl);
      shield.scale.setScalar(0.88);
      registerFloater(shield, [0.95, -0.55, -0.75], [0.6, -0.3, -0.6], 3.1, 0.12, 0.26);
    } else if (variant === 'medicines') {
      const platform = createReflectivePlatform(textures, 2.05, isSoftwareGl);
      platform.position.y = -1.25;
      rootGroup.add(platform);

      const bottle = createGlassMedicineBottle(textures, isSoftwareGl, 0x0284c7);
      bottle.scale.setScalar(1.0);
      registerFloater(bottle, [-0.55, -1.16, 0.1], [-0.4, 0.3, 0.2], 0.4, 0.06, 0.2);

      const blister = createBlisterPack(textures, isSoftwareGl);
      blister.scale.setScalar(1.12);
      blister.rotation.set(0.3, -0.38, -0.15);
      registerFloater(blister, [0.95, 0.18, 0.3], [0.6, 0.2, 0.3], 1.2, 0.15, 0.28);

      const cap1 = createTwoToneCapsule(0x0284c7, 0x5eead4, isSoftwareGl);
      cap1.rotation.set(0.4, 0.2, 0.8);
      registerFloater(cap1, [0.55, 1.15, -0.1], [0.3, 0.5, 0], 2.1, 0.18, 0.5);

      const cap2 = createTwoToneCapsule(0x0d9488, 0x38bdf8, isSoftwareGl);
      cap2.rotation.set(-0.3, 0.4, -0.6);
      cap2.scale.setScalar(0.82);
      registerFloater(cap2, [-1.5, 0.55, 0.45], [-0.6, 0.4, 0.3], 0.9, 0.16, 0.45);
    } else if (variant === 'about') {
      const cross = createMedicalCross(0x6366f1);
      cross.scale.setScalar(1.42);
      registerFloater(cross, [0, 0.15, 0.1], [0, 0.3, 0.2], 0.3, 0.16, 0.38);

      const shield = createHealthcareShield(0x4f46e5, isSoftwareGl);
      shield.scale.setScalar(0.85);
      registerFloater(shield, [1.45, -0.25, -0.3], [0.6, -0.2, -0.2], 1.7, 0.14, 0.28);

      const cap = createTwoToneCapsule(0x6366f1, 0xa5b4fc, isSoftwareGl);
      cap.rotation.set(0.4, 0.2, -0.8);
      registerFloater(cap, [-1.45, 0.35, 0.2], [-0.6, 0.3, 0.2], 2.5, 0.16, 0.45);
    } else if (variant === 'compliance') {
      const dossier = createComplianceDossier(textures, isSoftwareGl);
      dossier.rotation.y = -0.22;
      registerFloater(dossier, [-0.35, 0.05, 0.1], [-0.3, 0.2, 0.2], 0.4, 0.1, 0.18);

      const shield = createHealthcareShield(0x10b981, isSoftwareGl);
      shield.scale.setScalar(1.02);
      registerFloater(shield, [1.22, -0.15, 0.48], [0.6, -0.1, 0.3], 1.5, 0.14, 0.26);

      const cross = createMedicalCross(0x14b8a6);
      cross.scale.setScalar(0.68);
      registerFloater(cross, [1.12, 1.05, -0.25], [0.5, 0.5, -0.2], 2.4, 0.14, 0.4);
    } else {
      const contactCluster = createContactObjects(isSoftwareGl);
      registerFloater(contactCluster, [0, 0.05, 0], [0, 0.2, 0.2], 0.5, 0.12, 0.22);

      const cross = createMedicalCross(0x0ea5e9);
      cross.scale.setScalar(0.62);
      registerFloater(cross, [-1.45, -0.68, 0.4], [-0.6, -0.4, 0.2], 1.8, 0.14, 0.42);
    }

    // Instanced floating water droplets + emerald/aqua particles (>20 items -> InstancedMesh)
    const dropletCount = 28;
    const dropletGeo = new THREE.SphereGeometry(0.085, 16, 14);
    const dropletMat = new THREE.MeshPhysicalMaterial({
      color: variant === 'about' ? 0xe0e7ff : 0xccfbf1,
      roughness: 0.05,
      metalness: 0.1,
      transparent: true,
      opacity: 0.68,
      clearcoat: 1.0,
    });
    const dropletInstanced = new THREE.InstancedMesh(
      dropletGeo,
      dropletMat,
      dropletCount,
    );
    dropletInstanced.frustumCulled = false;

    const dropletSeeds: Array<{
      x: number;
      y: number;
      z: number;
      scale: number;
      speed: number;
      phase: number;
    }> = [];
    const palette =
      variant === 'about'
        ? [0xc7d2fe, 0x818cf8, 0xccfbf1]
        : variant === 'medicines'
          ? [0xbae6fd, 0x38bdf8, 0x99f6e4]
          : [0x99f6e4, 0x38bdf8, 0x10b981];

    for (let i = 0; i < dropletCount; i++) {
      const angle = (i / dropletCount) * Math.PI * 2;
      const rad = 1.65 + (i % 5) * 0.34;
      const y = ((i * 0.618) % 1) * 3.1 - 1.5;
      const sc = 0.55 + (i % 4) * 0.26;
      dropletSeeds.push({
        x: Math.cos(angle) * rad,
        y,
        z: Math.sin(angle) * rad * 0.65 - 0.3,
        scale: sc,
        speed: 0.4 + (i % 5) * 0.12,
        phase: i * 0.7,
      });
      _scratchColor.setHex(palette[i % palette.length]);
      dropletInstanced.setColorAt(i, _scratchColor);
    }
    if (dropletInstanced.instanceColor) {
      dropletInstanced.instanceColor.needsUpdate = true;
    }
    rootGroup.add(dropletInstanced);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax & drag orbit
    const pointer = { x: 0, y: 0, dragging: false, lastX: 0, rotOffsetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      if (pointer.dragging) {
        pointer.rotOffsetY += (e.clientX - pointer.lastX) * 0.008;
        pointer.lastX = e.clientX;
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      pointer.dragging = true;
      pointer.lastX = e.clientX;
    };
    const onPointerUp = () => {
      pointer.dragging = false;
    };
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 120);
      const h = Math.max(container.clientHeight, 120);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let elapsed = 0;
    let lastTime = performance.now();
    let explodeFactor = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(dt: number) {
      if (controlsStateRef.current.resetRequested) {
        pointer.rotOffsetY = 0;
        pointer.x = 0;
        pointer.y = 0;
        controlsStateRef.current.resetRequested = false;
      }

      if (!controlsStateRef.current.paused && !prefersReducedMotion) {
        elapsed += dt;
      }

      const targetExplode = controlsStateRef.current.exploded ? 1 : 0;
      explodeFactor = THREE.MathUtils.damp(explodeFactor, targetExplode, 5.5, dt);

      const scrollFactor = Math.min(window.scrollY / 900, 1);
      const targetCamX = pointer.x * 0.55;
      const targetCamY = baseCamY + pointer.y * 0.35 - scrollFactor * 0.35;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 4.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 4.5, dt);
      camera.lookAt(0, 0.05, 0);

      rootGroup.rotation.y = THREE.MathUtils.damp(
        rootGroup.rotation.y,
        pointer.rotOffsetY + Math.sin(elapsed * 0.32) * 0.14,
        4.0,
        dt,
      );

      ring1.rotation.z = elapsed * 0.24;
      ring2.rotation.z = -elapsed * 0.19;

      for (const f of floaters) {
        const bob = Math.sin(elapsed * 1.15 + f.phase) * f.amp;
        f.obj.position.set(
          f.basePos.x + f.explodeDir.x * explodeFactor,
          f.basePos.y + bob + f.explodeDir.y * explodeFactor,
          f.basePos.z + f.explodeDir.z * explodeFactor,
        );
        if (!controlsStateRef.current.paused && !prefersReducedMotion) {
          f.obj.rotation.y += dt * f.rotSpeed;
        }
      }

      for (let i = 0; i < dropletCount; i++) {
        const d = dropletSeeds[i];
        _scratchVec.set(
          d.x * (1 + explodeFactor * 0.25),
          d.y + Math.sin(elapsed * d.speed + d.phase) * 0.22,
          d.z,
        );
        _scratchScale.set(d.scale, d.scale * 1.12, d.scale);
        _scratchMatrix.compose(_scratchVec, _scratchQuat, _scratchScale);
        dropletInstanced.setMatrixAt(i, _scratchMatrix);
      }
      dropletInstanced.instanceMatrix.needsUpdate = true;
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      updateScene(dt);
      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    // Initial render
    updateScene(0.016);
    renderer.render(scene, camera);
    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored,
      );

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          const mats = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          mats.forEach((m) => m?.dispose());
        }
      });
      textures.bottleLabel.dispose();
      textures.foilBump.dispose();
      textures.contactShadow.dispose();
      textures.documentFace.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, [variant]);

  if (webglError) {
    return (
      <div
        className={`relative flex items-center justify-center rounded-3xl border border-teal-200/70 bg-gradient-to-br from-emerald-50 via-teal-50 to-sky-50 p-8 text-center ${className}`}
        data-testid={`scene-fallback-${variant}`}
      >
        <div>
          <p className="font-display text-lg font-semibold text-emerald-950">
            Interactive 3D Medical Showcase
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Visual preview mode active for this browser environment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      data-testid={`pharmacy-3d-scene-${variant}`}
      data-scene-state={paused ? 'paused' : 'active'}
    >
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D pharmacy medical scene. Drag horizontally to rotate."
        role="img"
      />

      {showControls && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex flex-col items-center px-3">
          <button
            type="button"
            onClick={() => setControlsCollapsed((v) => !v)}
            className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 whitespace-nowrap"
          >
            {controlsCollapsed ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {controlsCollapsed ? 'Show 3D Controls' : 'Hide Controls'}
          </button>

          {!controlsCollapsed && (
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white/95 p-1.5 shadow-md">
              <button
                type="button"
                onClick={() => setExploded((v) => !v)}
                aria-pressed={exploded}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition whitespace-nowrap ${
                  exploded
                    ? 'bg-emerald-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                {exploded ? 'Assemble View' : 'Explode View'}
              </button>
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-pressed={paused}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 whitespace-nowrap"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                {paused ? 'Resume' : 'Pause'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setExploded(false);
                  setCameraResetTick((t) => t + 1);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Angle
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

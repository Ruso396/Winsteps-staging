import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, RefreshCw } from 'lucide-react';
import * as THREE from 'three';
import { VerifiedSeal } from '../common/VerifiedSeal';

interface ImpactStage {
  letter: string;
  name: string;
  description: string;
  deliverable: string;
}

const IMPACT_STAGES: ImpactStage[] = [
  {
    letter: 'I',
    name: 'Identify',
    description: 'Understand institutional objectives, learner profiles and operational context.',
    deliverable: 'Discovery report',
  },
  {
    letter: 'M',
    name: 'Map',
    description: 'Define competency gaps, priorities and intended outcomes.',
    deliverable: 'Needs and outcome mapping',
  },
  {
    letter: 'P',
    name: 'Plan',
    description: 'Design customised interventions, delivery schedules and evaluation criteria.',
    deliverable: 'Development plan',
  },
  {
    letter: 'A',
    name: 'Activate',
    description: 'Implement agreed initiatives through relevant professional expertise.',
    deliverable: 'Implementation records',
  },
  {
    letter: 'C',
    name: 'Capture',
    description: 'Collect appropriate evidence, feedback and progress indicators.',
    deliverable: 'Progress report',
  },
  {
    letter: 'T',
    name: 'Transform',
    description: 'Review findings, refine delivery and establish the next development priorities.',
    deliverable: 'Impact and improvement report',
  },
];

function createNodeFaceTexture(letter: string, indexLabel: string, isActive: boolean): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    // Crisp radial surface fill
    const bg = ctx.createRadialGradient(size * 0.35, size * 0.28, 12, size * 0.5, size * 0.5, size * 0.55);
    if (isActive) {
      bg.addColorStop(0, '#0645ff');
      bg.addColorStop(0.65, '#042ea8');
      bg.addColorStop(1, '#02195c');
    } else {
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(0.8, '#f1f5ff');
      bg.addColorStop(1, '#dbe6ff');
    }
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.fill();

    // Subtle inner hairline ring
    ctx.strokeStyle = isActive ? 'rgba(255,255,255,0.28)' : 'rgba(4,46,168,0.18)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 14, 0, Math.PI * 2);
    ctx.stroke();

    // Small stage code above letter
    ctx.fillStyle = isActive ? 'rgba(255,255,255,0.78)' : 'rgba(4,46,168,0.68)';
    ctx.font = '700 26px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(indexLabel, size / 2, size * 0.28);

    // Bold primary stage letter
    ctx.fillStyle = isActive ? '#ffffff' : '#10263e';
    ctx.font = '800 104px Manrope, Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, size / 2, size * 0.58);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createPulseSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.28, 'rgba(56, 189, 248, 0.92)');
    g.addColorStop(0.62, 'rgba(6, 69, 255, 0.45)');
    g.addColorStop(1, 'rgba(6, 69, 255, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(c);
}

function createStudioEnvTexture(renderer: THREE.WebGLRenderer): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.35, '#eef4ff');
    g.addColorStop(0.65, '#c7d9ff');
    g.addColorStop(1, '#e2e8f0');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);

    // Soft studio keybox highlights
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillRect(28, 12, 64, 24);
    ctx.fillStyle = 'rgba(6,69,255,0.22)';
    ctx.fillRect(160, 46, 56, 20);
  }
  const srcTex = new THREE.CanvasTexture(c);
  srcTex.mapping = THREE.EquirectangularReflectionMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromEquirectangular(srcTex);
  srcTex.dispose();
  pmrem.dispose();
  return envTarget.texture;
}

export function ImpactDiagram() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [webglReady, setWebglReady] = useState(true);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef(0);
  const autoCycleRef = useRef(true);
  const hoveredNodeRef = useRef(-1);
  const onSelectRef = useRef<(idx: number) => void>(() => {});

  activeIndexRef.current = activeIndex;
  autoCycleRef.current = autoCycle;

  const handleSelectStage = (idx: number, pauseAuto = true) => {
    setActiveIndex(idx);
    if (pauseAuto) setAutoCycle(false);
  };
  onSelectRef.current = (idx: number) => handleSelectStage(idx, true);

  useEffect(() => {
    const mq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    if (!mq) return;
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Subtle auto-cycle stepping I -> M -> P -> A -> C -> T -> I
  useEffect(() => {
    if (!autoCycle || reducedMotion) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % IMPACT_STAGES.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [autoCycle, reducedMotion]);

  // Interactive Three.js 3D closed-loop pipeline stage
  useEffect(() => {
    const host = hostRef.current;
    if (!host || reducedMotion) {
      setWebglReady(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    setWebglReady(true);
    const canvas = renderer.domElement;
    canvas.setAttribute('aria-label', 'Interactive 3D WINSTEPS IMPACT closed-loop pipeline');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'none';
    canvas.style.cursor = 'grab';
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const envTex = createStudioEnvTexture(renderer);
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(36, 1.25, 0.1, 100);
    camera.position.set(0, 0.85, 11.8);
    camera.lookAt(0, 0, 0);

    // Studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xc7d9ff, 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.85);
    fillLight.position.set(-6, 3, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x0645ff, 1.5);
    rimLight.position.set(-1, 2, -6);
    scene.add(rimLight);

    const disposables: { dispose: () => void }[] = [envTex];

    // Main orbitable assembly group
    const assembly = new THREE.Group();
    assembly.rotation.x = 0.24;
    scene.add(assembly);

    // 1. Sculpted 3D closed-loop spline starting at TOP (12 o'clock) clockwise: I -> M -> P -> A -> C -> T -> I
    const loopRadius = 2.55;
    const splinePoints: THREE.Vector3[] = [];
    const sampleCount = 24;
    for (let i = 0; i < sampleCount; i++) {
      const t = i / sampleCount;
      // +PI/2 puts t=0 at 12 o'clock (top); subtracting t*2PI walks clockwise
      const angle = Math.PI / 2 - t * Math.PI * 2;
      const x = Math.cos(angle) * loopRadius;
      const y = Math.sin(angle) * loopRadius * 0.96;
      const z = Math.sin(t * Math.PI * 6) * 0.2;
      splinePoints.push(new THREE.Vector3(x, y, z));
    }
    const loopCurve = new THREE.CatmullRomCurve3(splinePoints, true, 'centripetal');

    // Outer translucent frosted-glass conduit
    const tubeGeo = new THREE.TubeGeometry(loopCurve, 128, 0.14, 20, true);
    const tubeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6efff,
      roughness: 0.18,
      metalness: 0.12,
      transmission: 0.35,
      transparent: true,
      opacity: 0.72,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    assembly.add(tubeMesh);
    disposables.push(tubeGeo, tubeMat);

    // Structural inner energy core filament
    const coreTubeGeo = new THREE.TubeGeometry(loopCurve, 128, 0.036, 12, true);
    const coreTubeMat = new THREE.MeshStandardMaterial({
      color: 0x042ea8,
      emissive: 0x0645ff,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.5,
    });
    const coreTubeMesh = new THREE.Mesh(coreTubeGeo, coreTubeMat);
    assembly.add(coreTubeMesh);
    disposables.push(coreTubeGeo, coreTubeMat);

    // Subtle outer architectural orbit ring
    const outerRingGeo = new THREE.TorusGeometry(3.22, 0.013, 8, 120);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x042ea8,
      transparent: true,
      opacity: 0.14,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    assembly.add(outerRing);
    disposables.push(outerRingGeo, outerRingMat);

    // 2. Central cycle core hub (sculpted icosahedron + dual orbital gimbals)
    const hubGroup = new THREE.Group();
    assembly.add(hubGroup);

    const hubCoreGeo = new THREE.IcosahedronGeometry(0.68, 1);
    const hubCoreMat = new THREE.MeshStandardMaterial({
      color: 0x042ea8,
      emissive: 0x032380,
      emissiveIntensity: 0.35,
      roughness: 0.24,
      metalness: 0.65,
    });
    const hubCore = new THREE.Mesh(hubCoreGeo, hubCoreMat);
    hubGroup.add(hubCore);

    const hubWireGeo = new THREE.EdgesGeometry(hubCoreGeo);
    const hubWireMat = new THREE.LineBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.48,
    });
    const hubWire = new THREE.LineSegments(hubWireGeo, hubWireMat);
    hubWire.scale.setScalar(1.03);
    hubGroup.add(hubWire);

    const gimbalGeo1 = new THREE.TorusGeometry(1.04, 0.02, 12, 72);
    const gimbalMat1 = new THREE.MeshStandardMaterial({
      color: 0x0645ff,
      roughness: 0.22,
      metalness: 0.72,
    });
    const gimbal1 = new THREE.Mesh(gimbalGeo1, gimbalMat1);
    gimbal1.rotation.set(Math.PI * 0.34, Math.PI * 0.18, 0);
    hubGroup.add(gimbal1);

    const gimbalGeo2 = new THREE.TorusGeometry(1.24, 0.015, 12, 84);
    const gimbalMat2 = new THREE.MeshStandardMaterial({
      color: 0x042ea8,
      roughness: 0.28,
      metalness: 0.68,
      transparent: true,
      opacity: 0.75,
    });
    const gimbal2 = new THREE.Mesh(gimbalGeo2, gimbalMat2);
    gimbal2.rotation.set(-Math.PI * 0.26, Math.PI * 0.36, 0.25);
    hubGroup.add(gimbal2);

    disposables.push(
      hubCoreGeo,
      hubCoreMat,
      hubWireGeo,
      hubWireMat,
      gimbalGeo1,
      gimbalMat1,
      gimbalGeo2,
      gimbalMat2
    );

    // 3. Six smooth beveled 3D circular stage nodes along the closed loop (seamless anodized rim fit)
    const discShape = new THREE.Shape();
    discShape.absarc(0, 0, 0.52, 0, Math.PI * 2, false);

    const puckGeo = new THREE.ExtrudeGeometry(discShape, {
      depth: 0.2,
      curveSegments: 48,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.055,
      bevelSegments: 5,
    });
    puckGeo.center();

    const rimCollarGeo = new THREE.TorusGeometry(0.585, 0.032, 16, 64);
    const haloRingGeo = new THREE.TorusGeometry(0.75, 0.02, 12, 64);
    const faceGeo = new THREE.CircleGeometry(0.47, 48);
    const hitGeo = new THREE.SphereGeometry(0.78, 16, 16);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });

    disposables.push(puckGeo, rimCollarGeo, haloRingGeo, faceGeo, hitGeo, hitMat);

    interface NodePack {
      idx: number;
      group: THREE.Group;
      puckMat: THREE.MeshStandardMaterial;
      rimMat: THREE.MeshStandardMaterial;
      haloMesh: THREE.Mesh;
      haloMat: THREE.MeshBasicMaterial;
      faceMat: THREE.MeshBasicMaterial;
      activeTex: THREE.CanvasTexture;
      idleTex: THREE.CanvasTexture;
      hitMesh: THREE.Mesh;
      basePos: THREE.Vector3;
      curScale: number;
    }

    const hitTargets: THREE.Object3D[] = [];
    const nodePacks: NodePack[] = IMPACT_STAGES.map((stage, idx) => {
      // Spline already walks clockwise starting at I (u=0 top) -> M -> P -> A -> C -> T
      const u = idx / IMPACT_STAGES.length;
      const pos = loopCurve.getPointAt(u);

      const group = new THREE.Group();
      group.position.copy(pos);
      assembly.add(group);

      const puckMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.24,
        metalness: 0.18,
      });
      const puck = new THREE.Mesh(puckGeo, puckMat);
      group.add(puck);

      const rimMat = new THREE.MeshStandardMaterial({
        color: 0x042ea8,
        emissive: 0x0645ff,
        emissiveIntensity: 0.12,
        roughness: 0.25,
        metalness: 0.72,
      });
      const rim = new THREE.Mesh(rimCollarGeo, rimMat);
      rim.position.z = 0.04;
      group.add(rim);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0x0645ff,
        transparent: true,
        opacity: 0,
      });
      const haloMesh = new THREE.Mesh(haloRingGeo, haloMat);
      haloMesh.position.z = 0.02;
      group.add(haloMesh);

      const activeTex = createNodeFaceTexture(stage.letter, `0${idx + 1}`, true);
      const idleTex = createNodeFaceTexture(stage.letter, `0${idx + 1}`, false);
      const faceMat = new THREE.MeshBasicMaterial({ map: idleTex });
      const frontFace = new THREE.Mesh(faceGeo, faceMat);
      frontFace.position.z = 0.175;
      group.add(frontFace);

      const backFace = new THREE.Mesh(faceGeo, faceMat);
      backFace.rotation.y = Math.PI;
      backFace.position.z = -0.175;
      group.add(backFace);

      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData = { stageIndex: idx };
      group.add(hitMesh);
      hitTargets.push(hitMesh);

      disposables.push(puckMat, rimMat, haloMat, faceMat, activeTex, idleTex);

      return {
        idx,
        group,
        puckMat,
        rimMat,
        haloMesh,
        haloMat,
        faceMat,
        activeTex,
        idleTex,
        hitMesh,
        basePos: pos.clone(),
        curScale: 1,
      };
    });

    // 4. Animated luminous energy pulses traveling along the spline (I -> M -> P -> A -> C -> T -> I)
    const pulseTex = createPulseSpriteTexture();
    const pulseGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    disposables.push(pulseTex, pulseGeo, pulseMat);

    const pulseCount = 5;
    const pulses: { bead: THREE.Mesh; halo: THREE.Sprite; offset: number; speed: number }[] = [];
    for (let i = 0; i < pulseCount; i++) {
      const bead = new THREE.Mesh(pulseGeo, pulseMat);
      const haloMat = new THREE.SpriteMaterial({
        map: pulseTex,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(0.62, 0.62, 1);
      assembly.add(bead);
      assembly.add(halo);
      disposables.push(haloMat);
      pulses.push({
        bead,
        halo,
        offset: i / pulseCount,
        speed: 0.085,
      });
    }

    // Subtle pointer drag + hover orbit state
    let isDragging = false;
    let movedDuringDrag = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let targetRotY = -0.18;
    let targetRotX = 0.24;
    let hoverOffsetY = 0;
    let hoverOffsetX = 0;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-9, -9);

    const updatePointerNdc = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      movedDuringDrag = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointerNdc(e.clientX, e.clientY);
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.hypot(dx, dy) > 4) {
          movedDuringDrag = true;
          setAutoCycle(false);
        }
        targetRotY += dx * 0.007;
        targetRotX = Math.max(-0.55, Math.min(0.8, targetRotX + dy * 0.006));
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        return;
      }

      hoverOffsetY = pointerNdc.x * 0.16;
      hoverOffsetX = -pointerNdc.y * 0.1;

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      hoveredNodeRef.current = hits.length > 0 ? (hits[0].object.userData.stageIndex as number) : -1;
      canvas.style.cursor = hoveredNodeRef.current >= 0 ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      canvas.style.cursor = hoveredNodeRef.current >= 0 ? 'pointer' : 'grab';
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if capture was already released
      }

      if (!movedDuringDrag) {
        updatePointerNdc(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        if (hits.length > 0) {
          const idx = hits[0].object.userData.stageIndex as number;
          onSelectRef.current(idx);
        }
      }
    };

    const onPointerLeave = () => {
      hoveredNodeRef.current = -1;
      hoverOffsetX = 0;
      hoverOffsetY = 0;
      if (!isDragging) canvas.style.cursor = 'grab';
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Fit the entire 3D ring with generous top/bottom margin across 360px, 768px, and 1440px
      camera.position.z = w < 420 ? 15.8 : w < 640 ? 14.0 : w < 900 ? 12.2 : 12.0;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    let contextLost = false;
    let rafId = 0;

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
      setWebglReady(false);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('webglcontextlost', onContextLost, false);

    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;
      if (contextLost || !inView) return;
      elapsed += dt;

      // Subtle continuous breathing motion when auto-cycle is enabled
      const idleSwayY = autoCycleRef.current && !isDragging ? Math.sin(elapsed * 0.42) * 0.22 : 0;
      const desiredY = targetRotY + hoverOffsetY + idleSwayY;
      const desiredX = targetRotX + hoverOffsetX;
      assembly.rotation.y += (desiredY - assembly.rotation.y) * 0.06;
      assembly.rotation.x += (desiredX - assembly.rotation.x) * 0.06;

      // Rotate central hub & gimbals
      hubCore.rotation.y = elapsed * 0.28;
      hubCore.rotation.x = elapsed * 0.16;
      hubWire.rotation.y = -elapsed * 0.22;
      gimbal1.rotation.z = elapsed * 0.45;
      gimbal2.rotation.z = -elapsed * 0.34;
      outerRing.rotation.z = -elapsed * 0.06;

      // Move energy pulses clockwise (I -> M -> P -> A -> C -> T -> I)
      pulses.forEach((p) => {
        const u = (((elapsed * p.speed + p.offset) % 1) + 1) % 1;
        const pt = loopCurve.getPointAt(Math.min(0.999999, Math.max(0, u)));
        p.bead.position.copy(pt);
        p.halo.position.copy(pt);
        const s = 0.54 + Math.sin(elapsed * 4 + p.offset * 12) * 0.1;
        p.halo.scale.set(s, s, 1);
      });

      const currentActive = activeIndexRef.current;
      const currentHover = hoveredNodeRef.current;

      // Update node elevation, color state, and selection halo
      nodePacks.forEach((pack) => {
        const isActive = pack.idx === currentActive;
        const isHovered = pack.idx === currentHover;
        const desiredScale = isActive ? 1.18 : isHovered ? 1.09 : 1;
        pack.curScale += (desiredScale - pack.curScale) * 0.12;
        pack.group.scale.setScalar(pack.curScale);

        // Bring active node gently forward in 3D space
        const targetZ = pack.basePos.z + (isActive ? 0.38 : isHovered ? 0.18 : 0);
        pack.group.position.z += (targetZ - pack.group.position.z) * 0.12;

        // Keep nodes subtly billboarded toward the viewer while preserving 3D perspective
        pack.group.rotation.y = -assembly.rotation.y * 0.48;
        pack.group.rotation.x = -assembly.rotation.x * 0.48;

        const targetTex = isActive ? pack.activeTex : pack.idleTex;
        if (pack.faceMat.map !== targetTex) {
          pack.faceMat.map = targetTex;
          pack.faceMat.needsUpdate = true;
        }
        pack.puckMat.color.setHex(isActive ? 0x042ea8 : 0xffffff);
        pack.rimMat.color.setHex(isActive ? 0x0645ff : isHovered ? 0x032380 : 0x042ea8);
        pack.rimMat.emissiveIntensity = isActive ? 0.85 : isHovered ? 0.42 : 0.08;

        if (isActive) {
          const pulse = (Math.sin(elapsed * 3.2) + 1) * 0.5;
          pack.haloMat.opacity = 0.28 + pulse * 0.38;
          pack.haloMesh.scale.setScalar(1.0 + pulse * 0.12);
        } else {
          pack.haloMat.opacity *= 0.86;
        }
      });

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);

      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentNode === host) {
        host.removeChild(canvas);
      }
    };
  }, [reducedMotion]);

  const active = IMPACT_STAGES[activeIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start [overflow-x:clip]">
      {/* Left / Main Stage — Interactive Three.js 3D Closed-Loop Pipeline */}
      <div className="lg:col-span-7 space-y-4">
        <div
          className="relative w-full min-h-[390px] sm:min-h-[480px] lg:min-h-[540px] rounded-3xl border border-slate-200/80 overflow-hidden"
          style={{
            background:
              'radial-gradient(68% 62% at 50% 48%, rgba(6,69,255,0.06) 0%, rgba(248,250,255,0.92) 55%, #FFFFFF 100%)',
          }}
          role="region"
          aria-label="WINSTEPS IMPACT six-stage continuous improvement cycle"
        >
          {/* Subtle top control strip */}
          <div className="relative z-20 flex items-center justify-between px-4 sm:px-5 pt-4 sm:pt-5 pointer-events-none">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-slate-200/80 text-[11px] font-semibold tracking-[0.14em] text-[#042ea8] backdrop-blur-sm">
              <RefreshCw className="w-3 h-3" aria-hidden="true" />
              <span>I → M → P → A → C → T → I</span>
            </span>

            {!reducedMotion && webglReady && (
              <button
                type="button"
                onClick={() => setAutoCycle((prev) => !prev)}
                className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-slate-200/80 text-[11px] font-semibold text-slate-700 hover:text-[#032380] hover:border-[#042ea8]/30 transition-colors backdrop-blur-sm"
                aria-pressed={autoCycle}
              >
                {autoCycle ? (
                  <>
                    <Pause className="w-3 h-3 text-[#042ea8]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-[#042ea8]" aria-hidden="true" />
                    <span>Auto</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Live Three.js WebGL Stage */}
          {!reducedMotion && (
            <div ref={hostRef} className="absolute inset-x-0 top-11 bottom-11 z-10" />
          )}

          {/* Static / Reduced-Motion / WebGL-Unavailable Fallback Orbital Diagram */}
          {(reducedMotion || !webglReady) && (
            <div className="relative z-10 flex items-center justify-center py-8 px-4">
              <div className="relative w-full max-w-[360px] aspect-square rounded-full border border-slate-200/90 bg-white/90 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-8 rounded-full border-2 border-dashed border-[#042ea8]/30 pointer-events-none"
                />
                <div className="w-32 h-32 rounded-full bg-[#042ea8] text-white flex flex-col items-center justify-center text-center p-3 shadow-card">
                  <RefreshCw className="w-4 h-4 text-white/85 mb-1" aria-hidden="true" />
                  <p className="font-heading text-sm font-bold leading-tight">
                    {active.letter} — {active.name}
                  </p>
                  <p className="text-[10px] text-white/75 mt-1 leading-tight">
                    Transform returns to Identify
                  </p>
                </div>
                {IMPACT_STAGES.map((stage, idx) => {
                  const angleDeg = idx * 60 - 90;
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const leftPct = 50 + 42 * Math.cos(angleRad);
                  const topPct = 50 + 42 * Math.sin(angleRad);
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={stage.name}
                      type="button"
                      onClick={() => handleSelectStage(idx, true)}
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      aria-pressed={isSelected}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-[78px] sm:w-[88px] py-2 px-1.5 rounded-xl border text-center transition-colors ${
                        isSelected
                          ? 'bg-[#042ea8] text-white border-[#042ea8]'
                          : 'bg-white text-[#10263E] border-slate-200 hover:border-[#042ea8]/40'
                      }`}
                    >
                      <span
                        className={`block font-heading text-xs font-extrabold ${
                          isSelected ? 'text-white' : 'text-[#042ea8]'
                        }`}
                      >
                        {stage.letter}
                      </span>
                      <span className="block text-[11px] font-semibold leading-tight mt-0.5">
                        {stage.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Subtle bottom gesture hint */}
          {!reducedMotion && webglReady && (
            <div className="pointer-events-none absolute bottom-4 inset-x-0 z-20 flex justify-center">
              <span className="px-3 py-1 rounded-full bg-white/85 border border-slate-200/70 text-[11px] font-medium text-slate-500 backdrop-blur-sm">
                Drag to orbit · Click any node
              </span>
            </div>
          )}
        </div>

        <p className="text-xs text-slate-600 text-center max-w-md mx-auto leading-relaxed">
          Select any stage node to inspect its scope and internal deliverable. Transform feeds directly back
          into Identify.
        </p>
      </div>

      {/* Right Column — Synchronized Editorial Stage Inspector */}
      <div className="lg:col-span-5 space-y-6">
        {/* Quick-Jump Stage Pills (I–T) */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="IMPACT stages">
          {IMPACT_STAGES.map((stage, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={stage.letter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Stage ${stage.letter}: ${stage.name}`}
                onClick={() => handleSelectStage(idx, true)}
                className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-heading text-sm font-bold border transition-all duration-200 ${
                  isSelected
                    ? 'text-white border-transparent shadow-[0_6px_16px_-4px_rgba(4,46,168,0.45)]'
                    : 'bg-white text-[#10263E] border-slate-200 hover:border-[#032380]/40 hover:text-[#032380] active:bg-[#02195c] active:text-white'
                }`}
                style={
                  isSelected
                    ? {
                        background:
                          'linear-gradient(135deg, #032380 0%, #042ea8 58%, #0645ff 100%)',
                      }
                    : undefined
                }
              >
                {stage.letter}
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspector Detail (Pure Editorial Hairline Framing) */}
        <div
          key={active.letter}
          className="border-t-2 border-[#042ea8] pt-5 pb-6 border-b border-slate-200/80 pillar-panel-fade"
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#042ea8]">
              <VerifiedSeal variant="teal" size="sm" />
              <span>Stage 0{activeIndex + 1} of 06</span>
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-[#042ea8]/[0.06] border border-[#042ea8]/15 text-[#042ea8] font-medium">
              Internal deliverable: {active.deliverable}
            </span>
          </div>

          <h3 className="font-heading text-2xl sm:text-[1.85rem] font-bold text-[#10263E] tracking-tight mt-4">
            {active.letter} — {active.name}
          </h3>
          <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-[1.68]">
            {active.description}
          </p>
        </div>

        {/* Minimal Hairline Index of All 6 Stages (Exact Copy Preserved) */}
        <ol className="divide-y divide-slate-200/80" aria-label="IMPACT methodology stages">
          {IMPACT_STAGES.map((stage, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <li key={stage.name}>
                <button
                  type="button"
                  onClick={() => handleSelectStage(idx, true)}
                  className={`group w-full text-left py-3 px-2 rounded-lg transition-colors flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#042ea8]/[0.05]'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className={`font-heading font-bold text-sm transition-colors ${
                        isSelected ? 'text-[#042ea8]' : 'text-[#10263E] group-hover:text-[#032380]'
                      }`}
                    >
                      <span className="text-[#042ea8] mr-1">{stage.letter}</span> — {stage.name}
                    </span>
                    <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-3.5 h-3.5 mt-1 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-[#042ea8] translate-x-0.5'
                        : 'text-slate-400 group-hover:text-[#032380] group-hover:translate-x-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ol>

        <p className="text-xs text-slate-500 italic">
          Proposed internal WINSTEPS methodology; not an externally accredited or standardised certification.
        </p>
      </div>
    </div>
  );
}

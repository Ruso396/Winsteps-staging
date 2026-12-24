import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LucideIcon } from 'lucide-react';
import * as THREE from 'three';
import { SectionHeading } from '../common/SectionHeading';

export interface CapabilityItem {
  code: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

interface CapabilitiesRopeStageProps {
  capabilities: CapabilityItem[];
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function computeTrackProgress(trackEl: HTMLElement | null): number {
  if (!trackEl) return 0;
  const rect = trackEl.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const scrollable = Math.max(trackEl.offsetHeight - vh, 1);
  // Progress is strictly 0 before the sticky section locks at top: 0,
  // advances 0 -> 1 across the entire pinned tall track, and reverses cleanly on scroll up.
  return clamp(-rect.top / scrollable, 0, 1);
}

interface TrainLayout {
  cardW: number;
  cardGap: number;
  ropeLen: number;
  studentSpace: number;
  totalTrainW: number;
  trainStartX: number;
  trainEndX: number;
}

function computeTrainLayout(stageW: number): TrainLayout {
  const cardGap = stageW >= 1280 ? 26 : 20;
  const ropeLen = stageW >= 1280 ? 58 : 44;
  const studentSpace = stageW >= 1280 ? 132 : 114;
  const sidePad = stageW >= 1280 ? 40 : 28;
  const availForCards = stageW - sidePad * 2 - studentSpace - ropeLen - cardGap * 3;
  const cardW = clamp(Math.floor(availForCards / 4), 186, 290);
  const totalTrainW = cardW * 4 + cardGap * 3;
  const trainEndX = sidePad;
  // At progress 0, lead card 01's right edge peeks subtly from the left while the student stands ready to pull.
  const trainStartX = -totalTrainW + 52;
  return { cardW, cardGap, ropeLen, studentSpace, totalTrainW, trainStartX, trainEndX };
}

function buildStudentRig(): {
  root: THREE.Group;
  torsoGroup: THREE.Group;
  headGroup: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  frontArmPivot: THREE.Group;
  pullArmPivot: THREE.Group;
  pullHandAnchor: THREE.Object3D;
  shadowDisc: THREE.Mesh;
} {
  const root = new THREE.Group();
  // Local +Z faces world +X (RIGHT) so the student walks left -> right carrying the glowing laptop in front.
  root.rotation.y = Math.PI / 2;

  const jacketMat = new THREE.MeshStandardMaterial({
    color: '#042ea8',
    roughness: 0.42,
    metalness: 0.08,
  });
  const deepBlueMat = new THREE.MeshStandardMaterial({
    color: '#032380',
    roughness: 0.48,
    metalness: 0.1,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    roughness: 0.65,
    metalness: 0.04,
  });
  const shoeMat = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    roughness: 0.55,
    metalness: 0.12,
  });
  const whiteMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.4,
    metalness: 0.05,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#ecc09f',
    roughness: 0.62,
    metalness: 0.02,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: '#1f2937',
    roughness: 0.72,
    metalness: 0.04,
  });
  const laptopBodyMat = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    roughness: 0.3,
    metalness: 0.6,
  });
  const laptopScreenMat = new THREE.MeshStandardMaterial({
    color: '#3b82f6',
    emissive: '#042ea8',
    emissiveIntensity: 0.85,
    roughness: 0.25,
    metalness: 0.2,
  });
  const shadowMat = new THREE.MeshBasicMaterial({
    color: '#042ea8',
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
  });

  // Grounding ellipse shadow
  const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.48, 28), shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.scale.set(0.85, 1.38, 1);
  shadowDisc.position.y = 0.02;
  root.add(shadowDisc);

  const bodyRoot = new THREE.Group();
  bodyRoot.position.y = 0.96;
  root.add(bodyRoot);

  const buildLeg = (xOffset: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(xOffset, 0, 0);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.36, 6, 12), pantsMat);
    upper.position.y = -0.26;
    pivot.add(upper);

    const lower = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.34, 6, 12), pantsMat);
    lower.position.set(0, -0.62, -0.02);
    pivot.add(lower);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.36), shoeMat);
    shoe.position.set(0, -0.86, 0.08);
    pivot.add(shoe);

    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.38), whiteMat);
    sole.position.set(0, -0.92, 0.08);
    pivot.add(sole);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.035, 0.14), jacketMat);
    stripe.position.set(0, -0.86, 0.12);
    pivot.add(stripe);

    return pivot;
  };

  const leftLegPivot = buildLeg(0.15);
  const rightLegPivot = buildLeg(-0.15);
  bodyRoot.add(leftLegPivot, rightLegPivot);

  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.04;
  bodyRoot.add(torsoGroup);

  const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.2, 16), pantsMat);
  hips.position.y = 0.05;
  torsoGroup.add(hips);

  // Waist harness ring where the rope tethers cleanly behind the student
  const harnessBelt = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.036, 8, 20), deepBlueMat);
  harnessBelt.rotation.x = Math.PI / 2;
  harnessBelt.position.set(0, 0.1, 0);
  torsoGroup.add(harnessBelt);

  const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.42, 8, 16), jacketMat);
  chest.scale.set(1.05, 1, 0.72);
  chest.position.y = 0.45;
  torsoGroup.add(chest);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.04, 8, 20), whiteMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.79, 0.02);
  torsoGroup.add(collar);

  const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.56, 0.24), deepBlueMat);
  backpack.position.set(0, 0.48, -0.28);
  torsoGroup.add(backpack);

  const packPocket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.08), jacketMat);
  packPocket.position.set(0, 0.36, -0.4);
  torsoGroup.add(packPocket);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.04), whiteMat);
  buckle.position.set(0, 0.48, -0.43);
  torsoGroup.add(buckle);

  // Head
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.88, 0.04);
  torsoGroup.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.14, 12), skinMat);
  neck.position.y = 0.02;
  headGroup.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 20, 18), skinMat);
  head.position.y = 0.24;
  headGroup.add(head);

  const hairTop = new THREE.Mesh(
    new THREE.SphereGeometry(0.262, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hairTop.position.set(0, 0.26, -0.02);
  hairTop.rotation.x = -0.18;
  headGroup.add(hairTop);

  const eyeGeo = new THREE.SphereGeometry(0.028, 10, 10);
  const eyeL = new THREE.Mesh(eyeGeo, hairMat);
  eyeL.position.set(0.085, 0.25, 0.22);
  const eyeR = new THREE.Mesh(eyeGeo, hairMat);
  eyeR.position.set(-0.085, 0.25, 0.22);
  headGroup.add(eyeL, eyeR);

  // Camera-side front arm cradling the open glowing laptop
  const frontArmPivot = new THREE.Group();
  frontArmPivot.position.set(-0.32, 0.68, 0.04);
  torsoGroup.add(frontArmPivot);

  const frontSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.34, 6, 10), jacketMat);
  frontSleeve.position.set(0, -0.18, 0.08);
  frontSleeve.rotation.x = -0.45;
  frontArmPivot.add(frontSleeve);

  const frontForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.28, 6, 10), jacketMat);
  frontForearm.position.set(0.06, -0.3, 0.3);
  frontForearm.rotation.x = Math.PI / 2 - 0.15;
  frontArmPivot.add(frontForearm);

  const frontHand = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 12), skinMat);
  frontHand.position.set(0.09, -0.32, 0.48);
  frontArmPivot.add(frontHand);

  const laptopGroup = new THREE.Group();
  laptopGroup.position.set(0.18, -0.26, 0.56);
  laptopGroup.rotation.set(0.08, -0.2, 0);
  frontArmPivot.add(laptopGroup);

  const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.032, 0.32), laptopBodyMat);
  laptopGroup.add(laptopBase);

  const laptopLid = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.3, 0.025), laptopBodyMat);
  laptopLid.position.set(0, 0.14, 0.15);
  laptopLid.rotation.x = -0.24;
  laptopGroup.add(laptopLid);

  const laptopScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.24), laptopScreenMat);
  laptopScreen.position.set(0, 0.14, 0.135);
  laptopScreen.rotation.y = Math.PI;
  laptopScreen.rotation.x = 0.24;
  laptopGroup.add(laptopScreen);

  // Trailing arm reaching backward toward the waist rope knot
  const pullArmPivot = new THREE.Group();
  pullArmPivot.position.set(0.31, 0.64, -0.02);
  torsoGroup.add(pullArmPivot);

  const pullSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.42, 6, 10), jacketMat);
  pullSleeve.position.set(0, -0.18, -0.18);
  pullSleeve.rotation.x = 0.78;
  pullArmPivot.add(pullSleeve);

  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.06, 12), whiteMat);
  cuff.position.set(0, -0.32, -0.34);
  cuff.rotation.x = 0.78;
  pullArmPivot.add(cuff);

  const pullHand = new THREE.Mesh(new THREE.SphereGeometry(0.074, 12, 12), skinMat);
  pullHand.position.set(0, -0.36, -0.38);
  pullArmPivot.add(pullHand);

  // Rope knot anchored at student's back/waist directly behind torso
  const ropeKnot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), deepBlueMat);
  ropeKnot.position.set(0, 0.1, -0.34);
  torsoGroup.add(ropeKnot);

  const pullHandAnchor = new THREE.Object3D();
  pullHandAnchor.position.set(0, 0.1, -0.36);
  torsoGroup.add(pullHandAnchor);

  return {
    root,
    torsoGroup,
    headGroup,
    leftLegPivot,
    rightLegPivot,
    frontArmPivot,
    pullArmPivot,
    pullHandAnchor,
    shadowDisc,
  };
}

function disposeScene(scene: THREE.Scene) {
  scene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose());
      } else {
        mesh.material.dispose();
      }
    }
  });
}

export function CapabilitiesRopeStage({ capabilities }: CapabilitiesRopeStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const ropePathRef = useRef<SVGPathElement>(null);
  const ropeHighlightRef = useRef<SVGPathElement>(null);
  const cardAnchorDotRef = useRef<SVGCircleElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);

  const [isPinnedMode, setIsPinnedMode] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [cardWidth, setCardWidth] = useState(268);
  const [cardGap, setCardGap] = useState(24);

  // Cards ordered [04, 03, 02, 01] left->right so card 01 is the LEAD card attached to the rope
  // and emerges first from the left edge (01 -> 02 -> 03 -> 04) as the student walks right.
  const orderedTrainCards = [...capabilities].reverse();

  // Enable pinned horizontal pull strictly on desktop (>= 1024px) without reduced-motion.
  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setIsPinnedMode(mqDesktop.matches && !mqReduced.matches && !webglFailed);
    };
    sync();
    mqDesktop.addEventListener?.('change', sync);
    mqReduced.addEventListener?.('change', sync);
    return () => {
      mqDesktop.removeEventListener?.('change', sync);
      mqReduced.removeEventListener?.('change', sync);
    };
  }, [webglFailed]);

  // Pinned desktop Three.js horizontal card-pull sequence
  useEffect(() => {
    if (!isPinnedMode) return;
    const trackEl = trackRef.current;
    const stageEl = stageRef.current;
    const canvasEl = canvasRef.current;
    const trainEl = trainRef.current;
    if (!trackEl || !stageEl || !canvasEl || !trainEl) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    canvasEl.addEventListener('webglcontextlost', onContextLost, false);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight('#ffffff', '#bfdbfe', 1.45));

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.35);
    keyLight.position.set(-4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#60a5fa', 0.95);
    rimLight.position.set(5, 3, -3);
    scene.add(rimLight);

    const rig = buildStudentRig();
    scene.add(rig.root);

    let stageW = stageEl.clientWidth || 1440;
    let stageH = stageEl.clientHeight || 340;
    let layout = computeTrainLayout(stageW);

    const camera = new THREE.OrthographicCamera(
      -stageW / 2,
      stageW / 2,
      stageH / 2,
      -stageH / 2,
      0.1,
      200
    );
    camera.position.set(0, 0, 100);
    camera.lookAt(0, 0, 0);

    const handWorld = new THREE.Vector3();
    let targetProgress = computeTrackProgress(trackEl);
    let smoothProgress = targetProgress;
    let rafId: number | null = null;
    let disposed = false;

    const applySize = () => {
      stageW = stageEl.clientWidth || 1280;
      stageH = stageEl.clientHeight || 340;
      layout = computeTrainLayout(stageW);
      setCardWidth(layout.cardW);
      setCardGap(layout.cardGap);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(stageW, stageH, false);

      camera.left = -stageW / 2;
      camera.right = stageW / 2;
      camera.top = stageH / 2;
      camera.bottom = -stageH / 2;
      camera.updateProjectionMatrix();
    };

    const renderFrame = (p: number) => {
      if (disposed) return;
      const { totalTrainW, trainStartX, trainEndX, ropeLen, studentSpace } = layout;

      // Move the 4-card train horizontally left -> right from off-screen left into full view
      const trainX = lerp(trainStartX, trainEndX, p);
      trainEl.style.transform = `translate3d(${trainX.toFixed(2)}px, 0, 0)`;

      // Right edge of lead card (01) — exact rope anchor point on the same horizontal plane
      const leadRightX = trainX + totalTrainW;
      const cardAnchorY = stageH / 2; // Exact vertical center of the card row

      // Student stands just ahead (to the right) of the lead card connected by the taut rope
      const studentCenterPxX = leadRightX + ropeLen + studentSpace * 0.44;
      const studentWorldX = studentCenterPxX - stageW / 2;

      // Scale stylized student generously to stand tall right beside the capability cards
      const charScale = clamp(stageH * 0.255, 72, 92);
      rig.root.scale.setScalar(charScale);

      // Feet align near the bottom baseline of the capability cards
      const groundWorldY = -stageH / 2 + Math.max((stageH - 276) / 2, 20);

      // Scroll-driven walk cycle (6 crisp stride cycles across 0 -> 1; pauses cleanly when scrolling stops)
      const walkPhase = p * Math.PI * 12;
      const stride = Math.sin(walkPhase);
      const bob = Math.abs(Math.sin(walkPhase)) * 0.06 * charScale;

      rig.root.position.set(studentWorldX, groundWorldY + bob, 0);
      rig.shadowDisc.position.y = -bob / charScale + 0.02;
      const shadowScale = 1 - Math.abs(Math.sin(walkPhase)) * 0.14;
      rig.shadowDisc.scale.set(0.85 * shadowScale, 1.38 * shadowScale, 1);

      rig.leftLegPivot.rotation.x = -stride * 0.56;
      rig.rightLegPivot.rotation.x = stride * 0.56;
      rig.frontArmPivot.rotation.x = stride * 0.07;
      rig.pullArmPivot.rotation.x = -0.14 + Math.sin(walkPhase + Math.PI) * 0.12;
      rig.torsoGroup.rotation.x = 0.13 + Math.abs(stride) * 0.025;
      rig.headGroup.rotation.x = -0.06 + stride * 0.03;

      rig.root.updateMatrixWorld(true);
      rig.pullHandAnchor.getWorldPosition(handWorld);
      renderer.render(scene, camera);

      const handPxX = handWorld.x + stageW / 2;
      const handPxY = stageH / 2 - handWorld.y;

      // Taut horizontal #042ea8 rope connecting student waist knot straight to lead card 01's right edge
      const sag = lerp(10, 1.5, p) + Math.sin(walkPhase) * 1.1;
      const ctrlX = (leadRightX + handPxX) / 2;
      const ctrlY = (cardAnchorY + handPxY) / 2 + sag;
      const d = `M ${leadRightX.toFixed(1)} ${cardAnchorY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${handPxX.toFixed(1)} ${handPxY.toFixed(1)}`;
      ropePathRef.current?.setAttribute('d', d);
      ropeHighlightRef.current?.setAttribute('d', d);

      cardAnchorDotRef.current?.setAttribute('cx', leadRightX.toFixed(1));
      cardAnchorDotRef.current?.setAttribute('cy', cardAnchorY.toFixed(1));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      if (progressLabelRef.current) {
        const activeCount = clamp(Math.floor(p * 4) + (p > 0.05 ? 1 : 0), 0, 4);
        progressLabelRef.current.textContent = `${activeCount} / 4 pulled`;
      }
    };

    const tick = () => {
      rafId = null;
      if (disposed) return;
      const diff = targetProgress - smoothProgress;
      if (Math.abs(diff) > 0.0005) {
        smoothProgress += diff * 0.14;
        renderFrame(smoothProgress);
        rafId = window.requestAnimationFrame(tick);
      } else {
        smoothProgress = targetProgress;
        renderFrame(smoothProgress);
      }
    };

    const scheduleRender = () => {
      targetProgress = computeTrackProgress(trackEl);
      if (rafId === null && !disposed) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            applySize();
            renderFrame(smoothProgress);
          })
        : null;
    ro?.observe(stageEl);

    applySize();
    renderFrame(smoothProgress);

    window.addEventListener('scroll', scheduleRender, { passive: true });
    window.addEventListener('resize', scheduleRender, { passive: true });

    return () => {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('scroll', scheduleRender);
      window.removeEventListener('resize', scheduleRender);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      disposeScene(scene);
      renderer.dispose();
    };
  }, [isPinnedMode]);

  // Accessible fallback for mobile/tablet (< 1024px), reduced-motion, or no-WebGL
  if (!isPinnedMode) {
    return (
      <section
        aria-label="Core Capabilities"
        className="pt-20 pb-16 sm:pt-24 sm:pb-24 scroll-mt-32 bg-softgrey bg-editorial-grid border-b border-slate-200/80 [overflow-x:clip]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Four Capabilities. One Strategic Partnership."
            />
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#042ea8]/25 text-sm font-semibold text-navy hover:border-[#032380] hover:text-[#032380] hover:bg-[#032380]/[0.07] hover:shadow-[0_6px_20px_rgba(4,46,168,0.14)] active:border-[#02195c] active:bg-[#02195c]/[0.12] active:text-[#02195c] transition-all duration-200 shadow-subtle shrink-0"
            >
              <span>Explore Our Ecosystem</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Crisp compact SVG banner showing student pulling capabilities */}
          <div className="mb-8 flex items-center gap-3 overflow-hidden" aria-hidden="true">
            <div className="flex-1 h-[3px] rounded-full bg-gradient-to-r from-[#042ea8]/25 via-[#042ea8]/60 to-[#042ea8]" />
            <svg viewBox="0 0 80 96" fill="none" className="w-12 h-14 shrink-0 -scale-x-100">
              <ellipse cx="40" cy="92" rx="22" ry="4" fill="#042ea8" fillOpacity="0.16" />
              <rect x="44" y="34" width="14" height="22" rx="5" fill="#032380" />
              <path d="M35 60 L29 88 M44 60 L51 88" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
              <path d="M23 89 H33 M47 89 H57" stroke="#042ea8" strokeWidth="4" strokeLinecap="round" />
              <rect x="29" y="32" width="22" height="30" rx="10" fill="#042ea8" />
              <circle cx="38" cy="20" r="10" fill="#ecc09f" />
              <path d="M28 19 C28 10, 48 10, 48 18 L44 15 H32 Z" fill="#1f2937" />
              <path d="M33 42 L18 50" stroke="#042ea8" strokeWidth="6" strokeLinecap="round" />
              <path d="M8 50 H22 L25 39 H12 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
              <rect x="13" y="41" width="10" height="7" rx="1" fill="#042ea8" fillOpacity="0.85" />
              <path d="M47 42 L62 52" stroke="#042ea8" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <Link
                  key={cap.title}
                  to={cap.href}
                  className="group h-full bg-white rounded-2xl border border-slate-200/90 p-7 flex flex-col justify-between shadow-subtle hover:shadow-[0_14px_32px_-10px_rgba(4,46,168,0.22)] hover:border-[#032380] active:border-[#02195c] transition-all duration-200 relative overflow-hidden"
                >
                  <span
                    className="absolute top-0 left-0 right-0 h-[3px] bg-[#042ea8] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#EBF0FF] text-[#042ea8] flex items-center justify-center group-hover:bg-[#032380] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <span className="font-heading text-xs font-extrabold tracking-widest text-slate-400 group-hover:text-[#032380] transition-colors">
                        {cap.code}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-navy group-hover:text-[#032380] transition-colors leading-snug">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">{cap.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 inline-flex items-center justify-between text-xs font-semibold text-[#042ea8] group-hover:text-[#032380] transition-colors">
                    <span>Explore capability</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Desktop Pinned Horizontal Card-Pull Sequence (Tall outer track + sticky top-0 h-screen viewport)
  return (
    <section
      ref={trackRef}
      aria-label="Core Capabilities"
      className="relative h-[320vh] bg-softgrey bg-editorial-grid border-b border-slate-200/80 scroll-mt-36 [overflow-x:clip]"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden pt-[128px] pb-6">
        {/* Top Section Heading + Scroll Progress Bar */}
        <div className="max-w-7xl w-full mx-auto px-6 lg:px-8 mb-6 lg:mb-8 shrink-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Four Capabilities. One Strategic Partnership."
            />
            <div className="flex items-center gap-4 shrink-0">
              <div className="hidden xl:flex items-center gap-3">
                <div className="w-28 h-1.5 rounded-full bg-slate-200/90 overflow-hidden">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full bg-[#042ea8] origin-left scale-x-0 rounded-full"
                  />
                </div>
                <span
                  ref={progressLabelRef}
                  className="text-[11px] font-bold uppercase tracking-wider text-[#042ea8] tabular-nums w-20"
                >
                  0 / 4 pulled
                </span>
              </div>
              <Link
                to="/ecosystem"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#042ea8]/25 text-sm font-semibold text-navy hover:border-[#032380] hover:text-[#032380] hover:bg-[#032380]/[0.07] hover:shadow-[0_6px_20px_rgba(4,46,168,0.14)] active:border-[#02195c] active:bg-[#02195c]/[0.12] active:text-[#02195c] transition-all duration-200 shadow-subtle shrink-0"
              >
                <span>Explore Our Ecosystem</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Unified Same-Line Horizontal Pull Arena: [04]—[03]—[02]—[01] ===rope===> [3D Student ->] */}
        <div ref={stageRef} className="relative w-full h-[330px] xl:h-[350px] shrink-0">
          {/* Subtle floor track baseline aligned with student feet & card bottoms */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-6 border-b-2 border-dashed border-[#042ea8]/20"
            aria-hidden="true"
          />

          {/* Horizontal Card Train (pulled from off-screen left on the exact same plane behind student) */}
          <div
            ref={trainRef}
            className="absolute inset-y-0 left-0 z-10 flex items-center will-change-transform"
            style={{ gap: `${cardGap}px` }}
          >
            {orderedTrainCards.map((cap, idx) => {
              const Icon = cap.icon;
              const isLast = idx === orderedTrainCards.length - 1;
              return (
                <div
                  key={cap.code}
                  className="relative shrink-0 h-[268px] xl:h-[282px]"
                  style={{ width: `${cardWidth}px` }}
                >
                  {/* Inter-card taut #042ea8 rope tether connecting adjacent cards */}
                  {!isLast && (
                    <div
                      className="pointer-events-none absolute top-1/2 -translate-y-1/2 flex items-center"
                      style={{
                        left: '100%',
                        width: `${cardGap}px`,
                      }}
                      aria-hidden="true"
                    >
                      <span className="w-2 h-2 -ml-1 rounded-full bg-[#042ea8] ring-2 ring-white shrink-0" />
                      <span className="flex-1 h-[3.5px] bg-[#042ea8]" />
                      <span className="w-2 h-2 -mr-1 rounded-full bg-[#042ea8] ring-2 ring-white shrink-0" />
                    </div>
                  )}

                  <Link
                    to={cap.href}
                    className="group h-full bg-white rounded-2xl border border-slate-200/90 hover:border-[#032380] active:border-[#02195c] p-6 xl:p-7 flex flex-col justify-between shadow-card hover:shadow-[0_16px_36px_-10px_rgba(4,46,168,0.25)] transition-all duration-200 hover:-translate-y-1 relative overflow-hidden"
                  >
                    <span
                      className="absolute top-0 left-0 right-0 h-[3px] bg-[#042ea8] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-xl bg-[#EBF0FF] text-[#042ea8] flex items-center justify-center group-hover:bg-[#032380] group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                        </div>
                        <span className="font-heading text-xs font-extrabold tracking-widest text-slate-400 group-hover:text-[#032380] transition-colors">
                          {cap.code}
                        </span>
                      </div>
                      <h3 className="font-heading text-[1.05rem] xl:text-lg font-bold text-navy group-hover:text-[#032380] transition-colors leading-snug">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-[13px] xl:text-sm text-charcoal/85 leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-100 inline-flex items-center justify-between text-xs font-semibold text-[#042ea8] group-hover:text-[#032380] transition-colors">
                      <span>Explore capability</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Taut #042ea8 Rope Connecting Lead Card 01 Right Edge -> Student Waist Knot */}
          <svg
            className="pointer-events-none absolute inset-0 w-full h-full z-20 overflow-visible"
            aria-hidden="true"
          >
            <path
              ref={ropePathRef}
              fill="none"
              stroke="#042ea8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              ref={ropeHighlightRef}
              fill="none"
              stroke="#93c5fd"
              strokeWidth="1.4"
              strokeDasharray="6 6"
              strokeLinecap="round"
              opacity="0.75"
            />
            <circle
              ref={cardAnchorDotRef}
              r="6"
              fill="#042ea8"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
          </svg>

          {/* Transparent Three.js WebGL Character Canvas (pointer-events-none so cards stay clickable) */}
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 w-full h-full z-30"
            aria-hidden="true"
          />
        </div>

        {/* Subtle scroll cue */}
        {/* <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 mt-4 shrink-0">
          Scroll to pull capabilities
        </p> */}
      </div>
    </section>
  );
}

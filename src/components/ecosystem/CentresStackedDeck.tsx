import { useEffect, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import * as THREE from 'three';
import { VerifiedSeal } from '../common/VerifiedSeal';

type VisualVariant = 'neural' | 'trajectory' | 'prism' | 'orbital';

interface CentreItem {
  code: string;
  fraction: string;
  name: string;
  detail: string;
  panelBg: string;
  accentHex: number;
  variant: VisualVariant;
  pillars: string[];
}

const CENTRES: CentreItem[] = [
  {
    code: '01/04',
    fraction: '1/4',
    name: 'AI & Future Skills Centre',
    detail: 'Responsible AI literacy, digital fluency and emerging technologies.',
    panelBg: '#7FA2C4',
    accentHex: 0x042ea8,
    variant: 'neural',
    pillars: ['Responsible AI literacy', 'Digital fluency', 'Emerging technologies'],
  },
  {
    code: '02/04',
    fraction: '2/4',
    name: 'Career Excellence Centre',
    detail: 'Employability, professional competencies and career readiness.',
    panelBg: '#4B6FD4',
    accentHex: 0x0645ff,
    variant: 'trajectory',
    pillars: ['Employability', 'Professional competencies', 'Career readiness'],
  },
  {
    code: '03/04',
    fraction: '3/4',
    name: 'Educator Excellence Centre',
    detail: 'Faculty development, digital pedagogy and responsible AI adoption.',
    panelBg: '#2E52B8',
    accentHex: 0x93c5fd,
    variant: 'prism',
    pillars: ['Faculty development', 'Digital pedagogy', 'Responsible AI adoption'],
  },
  {
    code: '04/04',
    fraction: '4/4',
    name: 'Innovation & Applied Learning Centre',
    detail: 'Projects, simulations, problem-solving and entrepreneurship.',
    panelBg: '#042ea8',
    accentHex: 0x60a5fa,
    variant: 'orbital',
    pillars: ['Projects & simulations', 'Problem-solving', 'Entrepreneurship'],
  },
];

function StaticFallbackGraphic({ variant }: { variant: VisualVariant }) {
  return (
    <svg
      viewBox="0 0 260 220"
      className="w-full h-full max-w-[260px] max-h-[220px] opacity-90"
      fill="none"
      aria-hidden="true"
    >
      {variant === 'neural' && (
        <g stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.75">
          <line x1="56" y1="62" x2="130" y2="110" />
          <line x1="56" y1="158" x2="130" y2="110" />
          <line x1="130" y1="48" x2="130" y2="172" />
          <line x1="130" y1="110" x2="204" y2="68" />
          <line x1="130" y1="110" x2="204" y2="152" />
          <circle cx="56" cy="62" r="10" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="56" cy="158" r="9" fill="#FFFFFF" fillOpacity="0.65" />
          <circle cx="130" cy="48" r="9" fill="#FFFFFF" fillOpacity="0.7" />
          <circle cx="130" cy="110" r="16" fill="#FFFFFF" fillOpacity="0.95" />
          <circle cx="130" cy="172" r="9" fill="#FFFFFF" fillOpacity="0.7" />
          <circle cx="204" cy="68" r="10" fill="#FFFFFF" fillOpacity="0.85" />
          <circle cx="204" cy="152" r="9" fill="#FFFFFF" fillOpacity="0.75" />
        </g>
      )}
      {variant === 'trajectory' && (
        <g stroke="#FFFFFF" fill="none">
          <ellipse cx="130" cy="112" rx="92" ry="42" strokeWidth="1.6" strokeOpacity="0.55" transform="rotate(-18 130 112)" />
          <ellipse cx="130" cy="112" rx="68" ry="30" strokeWidth="1.6" strokeOpacity="0.78" transform="rotate(-18 130 112)" />
          <ellipse cx="130" cy="112" rx="44" ry="19" strokeWidth="1.8" strokeOpacity="0.9" transform="rotate(-18 130 112)" />
          <circle cx="195" cy="70" r="12" fill="#FFFFFF" />
          <circle cx="130" cy="112" r="11" fill="#FFFFFF" fillOpacity="0.88" />
        </g>
      )}
      {variant === 'prism' && (
        <g stroke="#FFFFFF" strokeWidth="1.5">
          <rect x="64" y="48" width="110" height="122" rx="14" fill="#FFFFFF" fillOpacity="0.16" />
          <rect x="80" y="38" width="110" height="122" rx="14" fill="#FFFFFF" fillOpacity="0.24" />
          <rect x="96" y="28" width="110" height="122" rx="14" fill="#FFFFFF" fillOpacity="0.34" />
        </g>
      )}
      {variant === 'orbital' && (
        <g stroke="#FFFFFF" fill="none">
          <circle cx="130" cy="110" r="76" strokeWidth="1.4" strokeOpacity="0.55" strokeDasharray="6 6" />
          <ellipse cx="130" cy="110" rx="86" ry="38" strokeWidth="1.6" strokeOpacity="0.8" transform="rotate(24 130 110)" />
          <circle cx="130" cy="110" r="22" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="62" cy="80" r="10" fill="#FFFFFF" />
          <circle cx="198" cy="138" r="10" fill="#FFFFFF" />
          <circle cx="144" cy="36" r="8" fill="#FFFFFF" fillOpacity="0.85" />
        </g>
      )}
    </svg>
  );
}

interface CentreVisualCanvasProps {
  variant: VisualVariant;
  reducedMotion: boolean;
}

function CentreVisualCanvas({ variant, reducedMotion }: CentreVisualCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setFallback(true);
      return;
    }
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      setFallback(true);
      return;
    }

    setFallback(false);
    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.pointerEvents = 'none';
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1.2, 0.1, 60);
    camera.position.set(0, 0.25, 6.4);

    // Crisp white/cool studio lighting
    scene.add(new THREE.HemisphereLight(0xffffff, 0x93c5fd, 1.2));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(4, 5, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x93c5fd, 1.1);
    rim.position.set(-4, -2, -4);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    const disposables: { dispose: () => void }[] = [];
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.22,
      metalness: 0.18,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xe6efff,
      roughness: 0.18,
      metalness: 0.25,
      transparent: true,
      opacity: 0.34,
    });
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
    });
    disposables.push(whiteMat, glassMat, lineMat);

    // Domain-specific 3D sculptural assemblies
    const animatedRefs: {
      pulses?: { mesh: THREE.Mesh; speed: number; angle: number; r: number; tilt: number }[];
      planes?: THREE.Mesh[];
      rings?: THREE.Mesh[];
      satellites?: { mesh: THREE.Mesh; angle: number; speed: number; r: number; yAmp: number }[];
      core?: THREE.Mesh;
    } = {};

    if (variant === 'neural') {
      // 3x3x2 lattice neural grid with glowing connecting edges
      const coords: THREE.Vector3[] = [];
      for (let z = -1; z <= 1; z += 2) {
        for (let y = -1; y <= 1; y++) {
          for (let x = -1; x <= 1; x++) {
            coords.push(new THREE.Vector3(x * 1.15, y * 0.92, z * 0.72));
          }
        }
      }
      const nodeGeo = new THREE.SphereGeometry(0.11, 16, 16);
      const centerGeo = new THREE.SphereGeometry(0.24, 24, 24);
      disposables.push(nodeGeo, centerGeo);

      coords.forEach((p, idx) => {
        const mesh = new THREE.Mesh(idx % 5 === 0 ? centerGeo : nodeGeo, whiteMat);
        mesh.position.copy(p);
        root.add(mesh);
      });

      const segPositions: number[] = [];
      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          if (coords[i].distanceTo(coords[j]) < 1.65) {
            segPositions.push(
              coords[i].x,
              coords[i].y,
              coords[i].z,
              coords[j].x,
              coords[j].y,
              coords[j].z
            );
          }
        }
      }
      const segGeo = new THREE.BufferGeometry();
      segGeo.setAttribute('position', new THREE.Float32BufferAttribute(segPositions, 3));
      root.add(new THREE.LineSegments(segGeo, lineMat));
      disposables.push(segGeo);

      const coreGeo = new THREE.OctahedronGeometry(0.56, 0);
      const core = new THREE.Mesh(coreGeo, glassMat);
      root.add(core);
      const coreEdges = new THREE.EdgesGeometry(coreGeo);
      root.add(new THREE.LineSegments(coreEdges, lineMat));
      disposables.push(coreGeo, coreEdges);
      animatedRefs.core = core;
    } else if (variant === 'trajectory') {
      // Three ascending concentric trajectory rings with moving beacon sphere
      const rings: THREE.Mesh[] = [];
      const specs = [
        { r: 1.85, tube: 0.045, rx: 1.08, rz: -0.22 },
        { r: 1.38, tube: 0.045, rx: 0.85, rz: 0.25 },
        { r: 0.92, tube: 0.045, rx: 1.22, rz: -0.1 },
      ];
      specs.forEach((s) => {
        const g = new THREE.TorusGeometry(s.r, s.tube, 14, 72);
        const m = new THREE.Mesh(g, whiteMat);
        m.rotation.set(s.rx, 0, s.rz);
        root.add(m);
        rings.push(m);
        disposables.push(g);
      });
      animatedRefs.rings = rings;

      const coreGeo = new THREE.IcosahedronGeometry(0.42, 1);
      const core = new THREE.Mesh(coreGeo, glassMat);
      root.add(core);
      const coreWire = new THREE.EdgesGeometry(coreGeo);
      root.add(new THREE.LineSegments(coreWire, lineMat));
      disposables.push(coreGeo, coreWire);
      animatedRefs.core = core;

      const bGeo = new THREE.SphereGeometry(0.16, 20, 20);
      disposables.push(bGeo);
      animatedRefs.pulses = specs.map((s, idx) => {
        const mesh = new THREE.Mesh(bGeo, whiteMat);
        root.add(mesh);
        return { mesh, speed: 0.55 + idx * 0.16, angle: idx * 2.1, r: s.r, tilt: s.rx };
      });
    } else if (variant === 'prism') {
      // Layered translucent folio / pedagogy planes fanned gracefully in 3D
      const planes: THREE.Mesh[] = [];
      const pGeo = new THREE.BoxGeometry(2.15, 1.55, 0.08);
      const pEdge = new THREE.EdgesGeometry(pGeo);
      disposables.push(pGeo, pEdge);

      for (let i = 0; i < 4; i++) {
        const layerMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.2,
          metalness: 0.12,
          transparent: true,
          opacity: 0.28 + i * 0.14,
        });
        disposables.push(layerMat);
        const plane = new THREE.Mesh(pGeo, layerMat);
        plane.position.set((i - 1.5) * 0.34, (i - 1.5) * 0.22, (i - 1.5) * 0.44);
        plane.rotation.set(-0.18, -0.35 + i * 0.06, -0.06);
        plane.add(new THREE.LineSegments(pEdge, lineMat));
        root.add(plane);
        planes.push(plane);
      }
      animatedRefs.planes = planes;
    } else {
      // Interconnected orbital innovation nodes around a faceted core
      const coreGeo = new THREE.IcosahedronGeometry(0.68, 0);
      const core = new THREE.Mesh(coreGeo, whiteMat);
      root.add(core);
      const cEdges = new THREE.EdgesGeometry(coreGeo);
      const wire = new THREE.LineSegments(cEdges, lineMat);
      wire.scale.setScalar(1.22);
      root.add(wire);
      disposables.push(coreGeo, cEdges);
      animatedRefs.core = core;

      const orbitGeo = new THREE.TorusGeometry(1.75, 0.025, 10, 84);
      const o1 = new THREE.Mesh(orbitGeo, glassMat);
      o1.rotation.set(1.05, 0.3, 0);
      root.add(o1);
      const o2 = new THREE.Mesh(orbitGeo, glassMat);
      o2.rotation.set(-0.9, 0.55, 0.4);
      root.add(o2);
      disposables.push(orbitGeo);
      animatedRefs.rings = [o1, o2];

      const satGeo = new THREE.SphereGeometry(0.16, 18, 18);
      disposables.push(satGeo);
      const satellites: { mesh: THREE.Mesh; angle: number; speed: number; r: number; yAmp: number }[] = [];
      for (let i = 0; i < 6; i++) {
        const mesh = new THREE.Mesh(satGeo, whiteMat);
        root.add(mesh);
        satellites.push({
          mesh,
          angle: (i * Math.PI * 2) / 6,
          speed: 0.42 + (i % 2) * 0.16,
          r: 1.55 + (i % 2) * 0.35,
          yAmp: 0.68 + (i % 3) * 0.2,
        });
      }
      animatedRefs.satellites = satellites;
    }

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 360 ? 7.2 : 6.2;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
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
      setFallback(true);
    };
    canvas.addEventListener('webglcontextlost', onContextLost, false);

    let last = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      if (contextLost || !inView) return;
      elapsed += dt;

      const targetY = elapsed * 0.22 + pointerRef.current.x * 0.32;
      const targetX = Math.sin(elapsed * 0.35) * 0.12 - pointerRef.current.y * 0.22;
      root.rotation.y += (targetY - root.rotation.y) * 0.08;
      root.rotation.x += (targetX - root.rotation.x) * 0.08;

      if (animatedRefs.core) {
        animatedRefs.core.rotation.y = -elapsed * 0.38;
        animatedRefs.core.rotation.x = elapsed * 0.24;
      }
      if (animatedRefs.rings) {
        animatedRefs.rings.forEach((r, idx) => {
          r.rotation.z = elapsed * (idx % 2 === 0 ? 0.35 : -0.28);
        });
      }
      if (animatedRefs.pulses) {
        animatedRefs.pulses.forEach((p) => {
          const a = elapsed * p.speed + p.angle;
          p.mesh.position.set(
            Math.cos(a) * p.r,
            Math.sin(a) * Math.cos(p.tilt) * p.r,
            Math.sin(a) * Math.sin(p.tilt) * p.r
          );
        });
      }
      if (animatedRefs.planes) {
        animatedRefs.planes.forEach((pl, idx) => {
          pl.position.y = (idx - 1.5) * 0.22 + Math.sin(elapsed * 0.9 + idx * 0.7) * 0.08;
        });
      }
      if (animatedRefs.satellites) {
        animatedRefs.satellites.forEach((s) => {
          const a = elapsed * s.speed + s.angle;
          s.mesh.position.set(Math.cos(a) * s.r, Math.sin(a * 1.4) * s.yAmp, Math.sin(a) * s.r);
        });
      }

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentNode === host) {
        host.removeChild(canvas);
      }
    };
  }, [variant, reducedMotion]);

  if (fallback) {
    return (
      <div className="w-full h-full flex items-center justify-center p-4">
        <StaticFallbackGraphic variant={variant} />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className="w-full h-full"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
        pointerRef.current.y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      }}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
    />
  );
}

export function CentresStackedDeck() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [viewportTier, setViewportTier] = useState<'mobile' | 'tablet' | 'desktop'>(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth >= 1024) return 'desktop';
    if (window.innerWidth >= 768) return 'tablet';
    return 'mobile';
  });

  useEffect(() => {
    const mq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq?.addEventListener('change', onMq);

    const onResize = () => {
      if (window.innerWidth >= 1024) setViewportTier('desktop');
      else if (window.innerWidth >= 768) setViewportTier('tablet');
      else setViewportTier('mobile');
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      mq?.removeEventListener('change', onMq);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Scroll-linked subtle recess/scale depth on earlier cards as newer cards stack on top
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const updateDepth = () => {
      rafId = 0;
      const cards = cardRefs.current;
      cards.forEach((card, i) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        // Count how far subsequent cards have scrolled up to overlap this card
        let coveredAmount = 0;
        for (let j = i + 1; j < cards.length; j++) {
          const next = cards[j];
          if (!next) continue;
          const nextRect = next.getBoundingClientRect();
          const overlap = Math.max(0, Math.min(1, (rect.bottom - nextRect.top) / Math.max(rect.height, 1)));
          coveredAmount += overlap * 0.52;
        }
        const scale = Math.max(0.92, 1 - coveredAmount * 0.052);
        const brightness = Math.max(0.88, 1 - coveredAmount * 0.075);
        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateDepth);
    };

    updateDepth();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion, viewportTier]);

  return (
    <div className="space-y-8 sm:space-y-10 [overflow-x:clip]">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#042ea8]">
            Proposed Engagement Models
          </p>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#10263E] mt-1 tracking-tight">
            Proposed Centres of Excellence
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-950 border border-amber-200">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
          <span>Proposed models only — scoped individually</span>
        </span>
      </div>

      {/* Sticky Stacked Split-Card Deck */}
      <div className="max-w-[1020px] xl:max-w-[1060px] mx-auto space-y-8 lg:space-y-14 pb-20 lg:pb-24">
        {CENTRES.map((centre, idx) => (
          <div
            key={centre.name}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{
              top:
                viewportTier === 'desktop'
                  ? `${152 + idx * 10}px`
                  : viewportTier === 'tablet'
                    ? `${136 + idx * 12}px`
                    : `${88 + idx * 10}px`,
              zIndex: 10 + idx,
            }}
            className={`${
              reducedMotion ? 'relative' : 'sticky'
            } origin-top rounded-[26px] sm:rounded-[30px] overflow-hidden bg-white border border-slate-200/80 shadow-[0_24px_60px_-28px_rgba(16,38,62,0.24)] grid grid-cols-1 lg:grid-cols-2 min-h-[400px] lg:h-[min(500px,calc(100vh-224px))] lg:min-h-[360px] will-change-transform`}
          >
            {/* Left White Copy Column */}
            <div className="bg-white p-6 lg:p-7 flex flex-col justify-between min-h-0">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-base sm:text-lg font-extrabold tracking-tight text-[#042ea8]">
                      {centre.fraction}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {centre.code}
                    </span>
                  </div>
                  <VerifiedSeal variant="navy" size="md" />
                </div>

                <div>
                  <h4 className="font-heading text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-[#10263E] tracking-[-0.02em] leading-[1.14]">
                    {centre.name}
                  </h4>
                  <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-[1.55] max-w-md">
                    {centre.detail}
                  </p>
                </div>
              </div>

              {/* Clean Hairline Focus List (derived strictly from exact Centre copy) */}
              <ul className="mt-4 lg:mt-5 divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {centre.pillars.map((item) => (
                  <li
                    key={item}
                    className="py-2 lg:py-2.5 flex items-center gap-2.5 text-[13px] sm:text-sm font-medium text-[#10263E] leading-snug"
                  >
                    <span
                      className="w-2 h-2 rounded-sm shrink-0"
                      style={{ backgroundColor: centre.panelBg }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Colored Surface + Interactive 3D Three.js Stage */}
            <div
              className="p-4 sm:p-5 lg:p-6 flex items-center justify-center min-h-0"
              style={{ backgroundColor: centre.panelBg }}
            >
              <div className="relative w-full h-[240px] sm:h-[270px] lg:h-full lg:min-h-0 rounded-2xl bg-white/[0.12] border border-white/25 backdrop-blur-[2px] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 left-3.5 z-10 text-[11px] font-bold uppercase tracking-[0.16em] text-white/80"
                >
                  {centre.code}
                </span>
                <CentreVisualCanvas variant={centre.variant} reducedMotion={reducedMotion} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Exact Bottom Scope Note */}
      <div className="max-w-[1020px] xl:max-w-[1060px] mx-auto">
        <p className="text-xs sm:text-[13px] text-slate-600 pt-3 border-t border-slate-200/80 leading-relaxed max-w-4xl">
          Proposed Centres of Excellence are customised engagement models rather than pre-built operational
          facilities. Infrastructure, staffing, safeguarding, commercial terms and renewal are scoped
          separately with each institution.
        </p>
      </div>
    </div>
  );
}

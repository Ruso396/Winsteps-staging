import { useEffect, useRef, useState } from 'react';
import { Compass, Sparkles, Target } from 'lucide-react';
import * as THREE from 'three';

const PILLARS = [
  {
    code: '01',
    title: 'Vision',
    description:
      'To contribute to a future-ready education ecosystem where institutions empower learners, strengthen educators and embrace purposeful innovation.',
    icon: Compass,
  },
  {
    code: '02',
    title: 'Mission',
    description:
      'To translate institutional ambitions into meaningful progress through customised learning, career development, digital intelligence and strategic partnerships.',
    icon: Target,
  },
  {
    code: '03',
    title: 'Human-led. AI-enabled. Outcome-driven.',
    description:
      'Human expertise guides educational decisions, facilitation and stakeholder relationships. Appropriate AI and digital tools support learning, assessment and insight. Agreed outcomes and transparent evaluation inform continuous improvement.',
    icon: Sparkles,
  },
] as const;

interface CardTransform {
  rx: number;
  ry: number;
  tz: number;
  gx: number;
  gy: number;
}

const NEUTRAL_TRANSFORM: CardTransform = { rx: 0, ry: 0, tz: 0, gx: 50, gy: 20 };

/**
 * Interactive 3-card editorial pillars block ("Vision", "Mission", "Human-led. AI-enabled. Outcome-driven.")
 * on a pure white surface backed by a single shared lightweight Three.js WebGL depth canvas.
 * Adds subtle perspective shift, #042ea8 / #0645ff rim-light glow planes, and connecting architectural hairlines
 * without compromising text contrast or legibility.
 */
export function PillarsDepthStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([null, null, null]);

  const activeIndexRef = useRef<number>(-1);
  const pointerWorldRef = useRef({ nx: 0, ny: 0, inside: false });

  const [hoveredIdx, setHoveredIdx] = useState<number>(-1);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [revealed, setRevealed] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [webglActive, setWebglActive] = useState(true);
  const [transforms, setTransforms] = useState<CardTransform[]>([
    NEUTRAL_TRANSFORM,
    NEUTRAL_TRANSFORM,
    NEUTRAL_TRANSFORM,
  ]);

  useEffect(() => {
    const mq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    if (!mq) return;
    setReducedMotion(mq.matches);
    if (mq.matches) setRevealed(true);
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setRevealed(true);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Trigger-once scroll reveal for the glass-frost unveil + ink-line sequence
  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }
    const stage = stageRef.current;
    if (!stage || revealed) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(stage);
    return () => io.disconnect();
  }, [reducedMotion, revealed]);

  useEffect(() => {
    const stage = stageRef.current;
    const host = canvasHostRef.current;
    if (!stage || !host || reducedMotion) {
      setWebglActive(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglActive(false);
      return;
    }

    setWebglActive(true);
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
    const camera = new THREE.PerspectiveCamera(34, 1, 1, 3000);
    camera.position.set(0, 0, 1200);

    // Build a soft radial glow texture for subtle #042ea8 / #0645ff rim-light depth planes
    const makeGlowTexture = (innerRgba: string, midRgba: string) => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      if (ctx) {
        const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 128);
        g.addColorStop(0, innerRgba);
        g.addColorStop(0.5, midRgba);
        g.addColorStop(1, 'rgba(6, 69, 255, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
      }
      return new THREE.CanvasTexture(c);
    };

    const primaryGlowTex = makeGlowTexture('rgba(4, 46, 168, 0.24)', 'rgba(6, 69, 255, 0.08)');
    const accentGlowTex = makeGlowTexture('rgba(6, 69, 255, 0.22)', 'rgba(4, 46, 168, 0.07)');

    const disposables: { dispose: () => void }[] = [primaryGlowTex, accentGlowTex];

    interface CardMeshPack {
      group: THREE.Group;
      frameMat: THREE.LineBasicMaterial;
      glowMat: THREE.MeshBasicMaterial;
      curRotX: number;
      curRotY: number;
      curZ: number;
      curGlow: number;
      curFrameOpacity: number;
      baseX: number;
      baseY: number;
      w: number;
      h: number;
    }

    const packs: CardMeshPack[] = PILLARS.map((_, idx) => {
      const group = new THREE.Group();
      scene.add(group);

      // Soft ambient rim glow plane behind each card
      const glowGeo = new THREE.PlaneGeometry(1.36, 1.32);
      const glowMat = new THREE.MeshBasicMaterial({
        map: idx === 1 ? accentGlowTex : primaryGlowTex,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
      });
      const glowMesh = new THREE.Mesh(glowGeo, glowMat);
      glowMesh.position.z = -18;
      group.add(glowMesh);

      // Subtle architectural wireframe offset plate tightly framed behind card edges
      const frameGeo = new THREE.PlaneGeometry(1.015, 1.015);
      const frameEdges = new THREE.EdgesGeometry(frameGeo);
      const frameMat = new THREE.LineBasicMaterial({
        color: idx === 2 ? 0x0645ff : 0x042ea8,
        transparent: true,
        opacity: 0.09,
      });
      const frameLines = new THREE.LineSegments(frameEdges, frameMat);
      frameLines.position.set(0, 0, -10);
      group.add(frameLines);

      disposables.push(glowGeo, glowMat, frameGeo, frameEdges, frameMat);

      return {
        group,
        frameMat,
        glowMat,
        curRotX: 0,
        curRotY: 0,
        curZ: 0,
        curGlow: 0.18,
        curFrameOpacity: 0.09,
        baseX: 0,
        baseY: 0,
        w: 320,
        h: 360,
      };
    });

    // Subtle connecting hairline bridging the 3 card centers across depth
    const linkCoords = new Float32Array(2 * 6);
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute('position', new THREE.BufferAttribute(linkCoords, 3));
    const linkMat = new THREE.LineBasicMaterial({
      color: 0x042ea8,
      transparent: true,
      opacity: 0.14,
    });
    const linkLines = new THREE.LineSegments(linkGeo, linkMat);
    scene.add(linkLines);
    disposables.push(linkGeo, linkMat);

    // Subtle corner nodes drifting softly behind the cards
    const nodeCount = 24;
    const nodeBase = new Float32Array(nodeCount * 3);
    const nodeLive = new Float32Array(nodeCount * 3);
    const nodePhase = new Float32Array(nodeCount);
    for (let i = 0; i < nodeCount; i++) {
      nodeBase[i * 3] = (Math.random() - 0.5) * 1.1;
      nodeBase[i * 3 + 1] = (Math.random() - 0.5) * 1.2;
      nodeBase[i * 3 + 2] = -40 - Math.random() * 50;
      nodePhase[i] = Math.random() * Math.PI * 2;
    }
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodeLive, 3));
    const nodeMat = new THREE.PointsMaterial({
      color: 0x042ea8,
      size: 4.5,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    scene.add(nodePoints);
    disposables.push(nodeGeo, nodeMat);

    let stageW = 1;
    let stageH = 1;
    let scrollTilt = 0;
    let smoothScrollTilt = 0;
    let inView = true;
    let contextLost = false;
    let rafId = 0;

    const updateCardAnchors = () => {
      const sRect = stage.getBoundingClientRect();
      stageW = Math.max(sRect.width, 1);
      stageH = Math.max(sRect.height, 1);

      packs.forEach((pack, i) => {
        const el = cardRefs.current[i];
        if (!el) return;
        const cRect = el.getBoundingClientRect();
        const cx = cRect.left - sRect.left + cRect.width / 2 - stageW / 2;
        const cy = stageH / 2 - (cRect.top - sRect.top + cRect.height / 2);
        pack.baseX = cx;
        pack.baseY = cy;
        pack.w = cRect.width;
        pack.h = cRect.height;
        pack.group.scale.set(pack.w, pack.h, 1);
        pack.group.position.x = cx;
        pack.group.position.y = cy;
      });
    };

    const syncLayout = () => {
      const sRect = stage.getBoundingClientRect();
      stageW = Math.max(sRect.width, 1);
      stageH = Math.max(sRect.height, 1);
      renderer.setSize(stageW, stageH, false);

      // Fit camera Z so 1 world unit equals 1 CSS pixel at z = 0
      const fovRad = (camera.fov * Math.PI) / 180;
      camera.aspect = stageW / stageH;
      camera.position.z = stageH / (2 * Math.tan(fovRad / 2));
      camera.updateProjectionMatrix();

      updateCardAnchors();
    };

    const resizeObserver = new ResizeObserver(syncLayout);
    resizeObserver.observe(stage);
    syncLayout();

    const onScroll = () => {
      const sRect = stage.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Normalized -1..1 as section traverses viewport
      const center = sRect.top + sRect.height / 2;
      const norm = (center - vh / 2) / Math.max(vh, 1);
      scrollTilt = Math.max(-1, Math.min(1, norm));
      updateCardAnchors();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
      setWebglActive(false);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(stage);

    window.addEventListener('scroll', onScroll, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost, false);
    onScroll();

    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (contextLost || !inView) return;

      const t = clock.getElapsedTime();
      smoothScrollTilt += (scrollTilt - smoothScrollTilt) * 0.06;

      const activeIdx = activeIndexRef.current;
      const ptr = pointerWorldRef.current;

      packs.forEach((pack, i) => {
        const isActive = activeIdx === i;
        const tRotY = isActive
          ? ptr.nx * 0.12
          : ptr.inside
            ? ptr.nx * 0.035
            : Math.sin(t * 0.45 + i * 1.4) * 0.015;
        const tRotX = isActive
          ? -ptr.ny * 0.1
          : smoothScrollTilt * 0.03 + Math.cos(t * 0.4 + i * 1.2) * 0.012;
        const tZ = isActive ? 22 : 0;
        const tGlow = isActive ? 0.52 : activeIdx >= 0 ? 0.14 : 0.2;
        const tFrameOp = isActive ? 0.26 : 0.09;

        pack.curRotX += (tRotX - pack.curRotX) * 0.09;
        pack.curRotY += (tRotY - pack.curRotY) * 0.09;
        pack.curZ += (tZ - pack.curZ) * 0.09;
        pack.curGlow += (tGlow - pack.curGlow) * 0.08;
        pack.curFrameOpacity += (tFrameOp - pack.curFrameOpacity) * 0.08;

        pack.group.position.x = pack.baseX + (ptr.inside ? ptr.nx * 2.5 : 0);
        pack.group.position.y = pack.baseY;
        pack.group.position.z = pack.curZ;
        pack.group.rotation.x = pack.curRotX;
        pack.group.rotation.y = pack.curRotY;

        pack.glowMat.opacity = pack.curGlow;
        pack.frameMat.opacity = pack.curFrameOpacity;
      });

      // Keep subtle horizontal hairline connecting cards 01 -> 02 -> 03 on desktop only
      linkLines.visible = stageW >= 768;
      if (linkLines.visible) {
        const lAttr = linkGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < 2; i++) {
          const a = packs[i];
          const b = packs[i + 1];
          const idx = i * 6;
          linkCoords[idx] = a.group.position.x;
          linkCoords[idx + 1] = a.group.position.y;
          linkCoords[idx + 2] = -26;
          linkCoords[idx + 3] = b.group.position.x;
          linkCoords[idx + 4] = b.group.position.y;
          linkCoords[idx + 5] = -26;
        }
        lAttr.needsUpdate = true;
      }

      // Drift subtle background nodes
      const nAttr = nodeGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < nodeCount; i++) {
        const ph = nodePhase[i];
        nodeLive[i * 3] = nodeBase[i * 3] * stageW + Math.sin(t * 0.4 + ph) * 16;
        nodeLive[i * 3 + 1] =
          nodeBase[i * 3 + 1] * stageH + Math.cos(t * 0.35 + ph) * 12 - smoothScrollTilt * 14;
        nodeLive[i * 3 + 2] = nodeBase[i * 3 + 2];
      }
      nAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      canvas.removeEventListener('webglcontextlost', onContextLost);

      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentNode === host) {
        host.removeChild(canvas);
      }
    };
  }, [reducedMotion]);

  const handleCardPointerMove = (idx: number, e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    const gx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const gy = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;

    activeIndexRef.current = idx;
    pointerWorldRef.current = { nx, ny: -ny, inside: true };

    setTransforms((prev) =>
      prev.map((item, i) =>
        i === idx
          ? {
              rx: -ny * 4.5,
              ry: nx * 5.2,
              tz: 10,
              gx,
              gy,
            }
          : item
      )
    );
  };

  const handleCardPointerEnter = (idx: number, e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    activeIndexRef.current = idx;
    setHoveredIdx(idx);
  };

  const handleCardPointerLeave = (idx: number) => {
    if (activeIndexRef.current === idx) {
      activeIndexRef.current = -1;
      pointerWorldRef.current = { nx: 0, ny: 0, inside: false };
    }
    setHoveredIdx((prev) => (prev === idx ? -1 : prev));
    setTransforms((prev) =>
      prev.map((item, i) => (i === idx ? NEUTRAL_TRANSFORM : item))
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative py-6 sm:py-8"
      style={{ perspective: '1400px' }}
    >
      {/* Shared lightweight Three.js depth & rim-light layer behind all 3 cards */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -inset-y-8 sm:-inset-x-8 sm:-inset-y-10 overflow-hidden"
      />

      {/* Clean fallback rim wash when WebGL is unavailable or reduced motion is preferred */}
      {!webglActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-4 -inset-y-4 rounded-[2rem] opacity-60"
          style={{
            background:
              'radial-gradient(60% 50% at 50% 50%, rgba(4,46,168,0.06) 0%, rgba(255,255,255,0) 75%)',
          }}
        />
      )}

      {/* 3 Tall Editorial White Pillar Cards */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          const isHovered = hoveredIdx === idx;
          const tr = transforms[idx];
          const delayMs = idx * 120;
          const isShown = reducedMotion || revealed;

          return (
            <article
              key={pillar.code}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onPointerEnter={(e) => handleCardPointerEnter(idx, e)}
              onPointerMove={(e) => handleCardPointerMove(idx, e)}
              onPointerLeave={() => handleCardPointerLeave(idx)}
              className="group relative flex flex-col justify-between overflow-hidden min-h-[320px] sm:min-h-[360px] lg:min-h-[390px] rounded-3xl bg-white/95 backdrop-blur-[2px] border border-slate-200/80 p-8 sm:p-9 lg:p-10 will-change-[opacity,filter]"
              style={{
                opacity: isShown ? 1 : 0,
                filter: reducedMotion ? 'none' : isShown ? 'blur(0px)' : 'blur(6px)',
                transform: reducedMotion
                  ? undefined
                  : `perspective(1200px) rotateX(${tr.rx.toFixed(2)}deg) rotateY(${tr.ry.toFixed(2)}deg)`,
                borderColor: isHovered ? 'rgba(4, 46, 168, 0.22)' : undefined,
                boxShadow: isHovered
                  ? '0 20px 44px -22px rgba(4, 46, 168, 0.22), 0 4px 14px -4px rgba(16, 38, 62, 0.08)'
                  : '0 10px 30px -18px rgba(16, 38, 62, 0.12)',
                transition: reducedMotion
                  ? 'border-color 220ms ease, box-shadow 240ms ease'
                  : `opacity 680ms cubic-bezier(0.22, 1, 0.36, 1) ${isShown ? delayMs : 0}ms, filter 720ms cubic-bezier(0.22, 1, 0.36, 1) ${isShown ? delayMs : 0}ms, border-color 220ms ease, box-shadow 240ms ease, transform 220ms ease-out`,
              }}
            >
              {/* Soft frosted glass sheen wiping away once on scroll reveal */}
              {!reducedMotion && revealed && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-3/4 opacity-0 pillar-sheen-wipe"
                  style={{
                    animationDelay: `${delayMs + 60}ms`,
                    background:
                      'linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.72) 48%, rgba(255,255,255,0) 100%)',
                  }}
                />
              )}

              {/* Subtle pointer-tracking rim highlight */}
              {!reducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
                  style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(280px circle at ${tr.gx}% ${tr.gy}%, rgba(6, 69, 255, 0.06), rgba(4, 46, 168, 0.018) 45%, transparent 72%)`,
                  }}
                />
              )}

              {/* Card Top Metadata + Icon */}
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-heading text-xs font-bold tracking-[0.18em]"
                      style={{
                        color: isShown ? '#042ea8' : '#94a3b8',
                        transition: reducedMotion
                          ? 'none'
                          : `color 520ms ease ${delayMs + 180}ms`,
                      }}
                    >
                      {pillar.code}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-[1.5px] bg-[#042ea8]/55 origin-left block"
                      style={{
                        transform: isShown ? 'scaleX(1)' : 'scaleX(0)',
                        transition: reducedMotion
                          ? 'none'
                          : `transform 620ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs + 240}ms`,
                      }}
                    />
                  </div>
                  <div className="relative">
                    {/* Single subtle halo pulse ring on settle */}
                    {!reducedMotion && revealed && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-2xl border border-[#042ea8]/45 opacity-0 pillar-icon-halo"
                        style={{ animationDelay: `${delayMs + 320}ms` }}
                      />
                    )}
                    <div className="relative w-11 h-11 rounded-2xl bg-[#042ea8]/[0.06] border border-[#042ea8]/15 text-[#042ea8] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#032380] group-hover:border-[#032380] group-hover:text-white">
                      <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <h2 className="mt-7 font-heading text-2xl sm:text-[1.6rem] font-bold text-[#10263E] tracking-[-0.02em] leading-[1.2] transition-colors duration-200 group-hover:text-[#042ea8]">
                  {pillar.title}
                </h2>

                <p className="mt-4 text-sm sm:text-[0.975rem] text-slate-600 leading-[1.72]">
                  {pillar.description}
                </p>
              </div>

              {/* Minimal Editorial Footer Line */}
              <div className="relative z-10 pt-8 mt-auto flex items-center justify-between">
                <span className="h-[1px] flex-1 bg-slate-200/80 transition-colors duration-300 group-hover:bg-[#042ea8]/35" />
                <span
                  aria-hidden="true"
                  className="ml-3 w-2 h-2 rounded-full bg-[#042ea8]/30 transition-all duration-300 group-hover:bg-[#042ea8] group-hover:scale-125"
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

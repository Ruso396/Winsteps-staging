import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface RoadmapPhase {
  code: string;
  phaseLabel: string;
  step: string;
  caption: string;
  accentBg: string;
  pillText: string;
}

const ROADMAP_STEPS: RoadmapPhase[] = [
  {
    code: '01',
    phaseLabel: 'Phase 01',
    step: 'Discover',
    caption: 'Institutional discovery & baseline assessment',
    accentBg: '#8FAEC4',
    pillText: '#496880',
  },
  {
    code: '02',
    phaseLabel: 'Phase 02',
    step: 'Pilot',
    caption: 'Focused validation & stakeholder alignment',
    accentBg: '#F2BC73',
    pillText: '#8A5B1A',
  },
  {
    code: '03',
    phaseLabel: 'Phase 03',
    step: 'Deliver',
    caption: 'Term-wise structured implementation',
    accentBg: '#9AB49A',
    pillText: '#456045',
  },
  {
    code: '04',
    phaseLabel: 'Phase 04',
    step: 'Review',
    caption: 'Periodic progress & end-of-year evaluation',
    accentBg: '#6E8EE6',
    pillText: '#24459E',
  },
  {
    code: '05',
    phaseLabel: 'Phase 05',
    step: 'Renew',
    caption: 'Refined next-year roadmap by agreement',
    accentBg: '#8C9EC6',
    pillText: '#3E517B',
  },
];

const STEP_ANGLE_DEG = 34;
const CARD_TOP_HEIGHT = 172;
const TICK_COUNT = 128;

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function RoadmapCard({ phase }: { phase: RoadmapPhase }) {
  return (
    <article className="w-full select-none">
      {/* Top Pastel Header Band with Oversized Cropped Numeral */}
      <div
        className="relative h-[172px] rounded-2xl overflow-hidden flex items-center justify-center shadow-[0_6px_22px_-12px_rgba(16,38,62,0.22)]"
        style={{ backgroundColor: phase.accentBg }}
      >
        <span
          aria-hidden="true"
          className="font-heading font-black text-white leading-none tracking-[-0.07em] text-[12.25rem] -mt-1 pointer-events-none"
        >
          {phase.code}
        </span>

        {/* Tiny left PHASE label */}
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.14)]">
          PHASE
        </span>

        {/* Subtle right white pill showing phase name */}
        <span
          className="absolute right-3.5 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-white text-[11px] font-bold tracking-wide shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
          style={{ color: phase.pillText }}
        >
          {phase.step}
        </span>
      </div>

      {/* Bottom Pure White Body Block */}
      <div className="bg-white rounded-2xl border border-slate-200/75 px-6 py-6 shadow-[0_18px_40px_-22px_rgba(16,38,62,0.2)] -mt-0.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-[11px] font-bold uppercase tracking-[0.16em]"
            style={{ color: phase.pillText }}
          >
            {phase.phaseLabel}
          </span>
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: phase.accentBg }}
            aria-hidden="true"
          />
        </div>
        <h4 className="font-heading text-xl font-bold text-[#10263E] mt-2 leading-snug">
          {phase.step}
        </h4>
        <div className="border-t border-slate-200/80 my-3.5" aria-hidden="true" />
        <p className="text-sm sm:text-[0.95rem] text-slate-700 leading-relaxed">
          {phase.caption}
        </p>
      </div>
    </article>
  );
}

export function AnnualRoadmap() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const smoothProgressRef = useRef(0);
  const targetProgressRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [arcRadius, setArcRadius] = useState(900);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq?.addEventListener('change', onMqChange);

    const onResize = () => {
      const w = window.innerWidth;
      setIsDesktop(w >= 768);
      setArcRadius(w >= 1280 ? 920 : w >= 1024 ? 840 : 760);
    };
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      mq?.removeEventListener('change', onMqChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Scroll-driven damped clock-arc animation (desktop + motion enabled)
  useEffect(() => {
    if (!isDesktop || reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;

    const maxIdx = ROADMAP_STEPS.length - 1;
    let rafId = 0;

    const updateTarget = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      const p = clamp(-rect.top / scrollable, 0, 1);
      targetProgressRef.current = p * maxIdx;
    };

    const applyTransforms = (prog: number) => {
      const nearest = Math.round(prog);
      setActiveIndex((prev) => (prev === nearest ? prev : nearest));

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const delta = idx - prog;
        const angleDeg = delta * STEP_ANGLE_DEG;
        const absDelta = Math.abs(delta);
        const zIndex = 20 - Math.round(absDelta * 5);
        const opacity = absDelta > 2.25 ? 0 : absDelta > 1.7 ? 1 - (absDelta - 1.7) / 0.55 : 1;

        el.style.transform = `translate3d(-50%, 0, 0) rotate(${angleDeg.toFixed(3)}deg)`;
        el.style.zIndex = String(zIndex);
        el.style.opacity = opacity.toFixed(3);
      });
    };

    const loop = () => {
      const diff = targetProgressRef.current - smoothProgressRef.current;
      if (Math.abs(diff) > 0.0005) {
        smoothProgressRef.current += diff * 0.14;
      } else {
        smoothProgressRef.current = targetProgressRef.current;
      }
      applyTransforms(smoothProgressRef.current);
      rafId = requestAnimationFrame(loop);
    };

    updateTarget();
    smoothProgressRef.current = targetProgressRef.current;
    applyTransforms(smoothProgressRef.current);

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
    };
  }, [isDesktop, reducedMotion, arcRadius]);

  const jumpToPhase = (idx: number) => {
    const track = trackRef.current;
    if (!track || !isDesktop || reducedMotion) {
      setActiveIndex(idx);
      return;
    }
    const maxIdx = ROADMAP_STEPS.length - 1;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
    const targetScrollY = trackTop + (idx / maxIdx) * scrollable;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  // Precompute crisp radial SVG clock-tick marks along the upper half-circle
  const tickLines = useMemo(() => {
    const rOuter = arcRadius + 10;
    const rInner = arcRadius - 10;
    const startDeg = -78;
    const endDeg = 78;
    const items: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = [];

    for (let i = 0; i <= TICK_COUNT; i++) {
      const deg = startDeg + ((endDeg - startDeg) * i) / TICK_COUNT;
      const rad = ((deg - 90) * Math.PI) / 180;
      const major = i % 8 === 0;
      const r0 = major ? rInner - 4 : rInner;
      const r1 = major ? rOuter + 4 : rOuter;
      items.push({
        x1: Math.cos(rad) * r0,
        y1: Math.sin(rad) * r0,
        x2: Math.cos(rad) * r1,
        y2: Math.sin(rad) * r1,
        major,
      });
    }
    return items;
  }, [arcRadius]);

  const useInteractiveArc = isDesktop && !reducedMotion;

  return (
    <section
      aria-label="Annual Partnership Roadmap"
      className="bg-roadmap-grid border-t border-slate-200/80 [overflow-x:clip]"
    >
      {/* Top Centered Header Band (Exact Copy Preserved) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10 sm:pb-12 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-subtle">
          <span className="w-2 h-2 rounded-full bg-[#042ea8]" aria-hidden="true" />
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#042ea8]">
            Annual Partnership Roadmap
          </p>
        </div>

        <h3 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#10263E] tracking-[-0.025em] leading-[1.1]">
          A Partnership That Evolves With Your Institution.
        </h3>

        <p className="text-sm sm:text-base lg:text-[1.05rem] text-slate-600 max-w-3xl mx-auto leading-[1.7]">
          Discovery and baseline assessment lead to a jointly agreed annual roadmap. Term-wise
          delivery, periodic progress reviews and an end-of-year evaluation inform the next academic
          year&apos;s priorities.
        </p>

        <div className="pt-1 flex justify-center">
          <Link
            to="/contact?requirement=annual"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#042ea8] text-white text-sm font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shadow-[0_6px_18px_-4px_rgba(4,46,168,0.38)] hover:shadow-[0_10px_24px_-4px_rgba(4,46,168,0.44)]"
          >
            <span>Explore an Annual Institutional Partnership</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="pt-3 flex flex-col items-center gap-2.5">
          <p className="font-heading text-sm sm:text-base font-bold text-[#10263E] tracking-tight">
            Discover → Pilot → Deliver → Review → Renew
          </p>
          <span className="text-xs px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200 text-slate-600 font-medium shadow-subtle">
            Renewal &amp; commercial terms agreed separately
          </span>
        </div>
      </div>

      {/* Scroll-Driven Half-Circle Clock-Arc Stage (Desktop & Motion Enabled) */}
      {useInteractiveArc ? (
        <div ref={trackRef} className="relative h-[380vh]">
          <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-end">
            {/* Arc Coordinate Frame — Seam Sits ~52% Down Viewport Below Fixed Header */}
            <div
              className="relative w-full h-full"
              role="region"
              aria-label="Scroll-driven partnership phase dial"
            >
              {/* Sweeping Half-Circle Dashed Clock-Tick Arc SVG */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 overflow-visible z-0"
                style={{
                  top: `calc(50% + ${CARD_TOP_HEIGHT - 122}px)`,
                  width: '1px',
                  height: '1px',
                }}
                viewBox="0 0 1 1"
              >
                <g transform={`translate(0, ${arcRadius})`}>
                  {tickLines.map((ln, idx) => (
                    <line
                      key={idx}
                      x1={ln.x1}
                      y1={ln.y1}
                      x2={ln.x2}
                      y2={ln.y2}
                      stroke={ln.major ? '#10263E' : '#334155'}
                      strokeWidth={ln.major ? '1.6' : '1.1'}
                      strokeOpacity={ln.major ? '0.8' : '0.52'}
                    />
                  ))}
                </g>
              </svg>

              {/* 5 Clock-Arc Phase Cards Gliding Along the Arc Perimeter */}
              {ROADMAP_STEPS.map((phase, idx) => (
                <div
                  key={phase.code}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="absolute left-1/2 w-[320px] lg:w-[356px] will-change-transform"
                  style={{
                    top: `calc(50% - 122px)`,
                    transformOrigin: `50% ${CARD_TOP_HEIGHT + arcRadius}px`,
                    transform: `translate3d(-50%, 0, 0) rotate(${idx * STEP_ANGLE_DEG}deg)`,
                  }}
                >
                  <RoadmapCard phase={phase} />
                </div>
              ))}

              {/* Clickable Phase-Dot Jump Indicator (01–05) */}
              <div className="absolute bottom-7 sm:bottom-9 inset-x-0 z-30 flex justify-center px-4">
                <div
                  role="tablist"
                  aria-label="Roadmap phase selector"
                  className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_24px_-12px_rgba(16,38,62,0.22)]"
                >
                  {ROADMAP_STEPS.map((phase, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={phase.code}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Jump to ${phase.phaseLabel}: ${phase.step}`}
                        onClick={() => jumpToPhase(idx)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                          isActive
                            ? 'bg-[#042ea8] text-white shadow-sm'
                            : 'text-slate-600 hover:bg-[#032380]/[0.08] hover:text-[#032380]'
                        }`}
                      >
                        <span>{phase.code}</span>
                        {isActive && (
                          <span className="hidden sm:inline font-semibold">{phase.step}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mobile (< 768px) & Reduced-Motion Clean Static Fallback */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {ROADMAP_STEPS.map((phase) => (
              <li key={phase.code}>
                <RoadmapCard phase={phase} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

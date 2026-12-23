import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { VerifiedSeal } from '../common/VerifiedSeal';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { FALLBACK_MEDIA } from '../../config/fallbackMedia';

const ROPE_PATH =
  'M -60 140 C 175 188, 398 292, 408 505 C 420 740, 108 758, 104 882 C 100 1002, 272 1034, 382 918 C 495 798, 635 642, 868 726 C 1042 788, 1148 938, 1308 848';

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function ContactRopeHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const ropeMainRef = useRef<SVGPathElement | null>(null);
  const ropeGlowRef = useRef<SVGPathElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);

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
    if (!mq) return;
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const ropeMain = ropeMainRef.current;
    const ropeGlow = ropeGlowRef.current;
    const mediaWrap = mediaWrapRef.current;
    if (!hero || !ropeMain || !ropeGlow) return;

    if (reducedMotion) {
      ropeMain.style.strokeDashoffset = '0';
      ropeMain.style.strokeOpacity = '1';
      ropeMain.style.strokeLinecap = 'round';
      ropeGlow.style.strokeDashoffset = '0';
      ropeGlow.style.strokeOpacity = '0.14';
      ropeGlow.style.strokeLinecap = 'round';
      if (mediaWrap) {
        mediaWrap.style.transform = 'scale(1)';
        mediaWrap.style.opacity = '1';
      }
      return;
    }

    let smoothDraw = 0;
    let targetDraw = 0;
    let rafId = 0;

    const computeProgress = () => {
      const rect = hero.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Strictly 0 at scrollY === 0 / initial load (rect.top >= 0).
      // Smoothly fills 0% -> 100% as the user scrolls down through the hero & image reveal.
      const scrolledPastTop = Math.max(0, -rect.top);
      const totalTravel = Math.max(rect.height - vh * 0.35, vh * 0.55);
      targetDraw = clamp(scrolledPastTop / totalTravel, 0, 1);
    };

    const applyDraw = (d: number) => {
      const offset = (1 - d).toFixed(4);
      const visible = d > 0.01;
      const fade = visible ? Math.min(1, (d - 0.01) / 0.04) : 0;

      ropeMain.style.strokeDashoffset = offset;
      ropeMain.style.strokeOpacity = fade.toFixed(3);
      ropeMain.style.strokeLinecap = visible ? 'round' : 'butt';

      ropeGlow.style.strokeDashoffset = offset;
      ropeGlow.style.strokeOpacity = (fade * 0.14).toFixed(3);
      ropeGlow.style.strokeLinecap = visible ? 'round' : 'butt';

      if (mediaWrap) {
        const settle = clamp((d - 0.08) / 0.52, 0, 1);
        const scale = 0.96 + settle * 0.04;
        const opacity = 0.88 + settle * 0.12;
        mediaWrap.style.transform = `scale(${scale.toFixed(4)})`;
        mediaWrap.style.opacity = opacity.toFixed(3);
      }
    };

    const loop = () => {
      const diff = targetDraw - smoothDraw;
      if (Math.abs(diff) > 0.0004) {
        smoothDraw += diff * 0.12;
      } else {
        smoothDraw = targetDraw;
      }
      applyDraw(smoothDraw);
      rafId = requestAnimationFrame(loop);
    };

    computeProgress();
    smoothDraw = targetDraw;
    applyDraw(smoothDraw);

    window.addEventListener('scroll', computeProgress, { passive: true });
    window.addEventListener('resize', computeProgress, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', computeProgress);
      window.removeEventListener('resize', computeProgress);
    };
  }, [reducedMotion]);

  const scrollToForm = () => {
    const target = document.getElementById('contact-form');
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative bg-gradient-to-b from-[#F7F9FF] via-[#F7F9FF] to-white text-slate-950 pt-[108px] sm:pt-[124px] md:pt-[152px] pb-24 sm:pb-32 lg:pb-44 overflow-hidden"
    >
      {/* Minimalist Top Crosshair Scroll Strip (Lusion Reference) */}
      <div
        aria-hidden="true"
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 mb-12 sm:mb-16 lg:mb-20 flex items-center justify-between text-slate-900/80 select-none"
      >
        <span className="text-lg font-light leading-none">+</span>
        <span className="hidden sm:inline text-lg font-light leading-none">+</span>
        <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-700">
          SCROLL TO EXPLORE
        </span>
        <span className="hidden sm:inline text-lg font-light leading-none">+</span>
        <span className="text-lg font-light leading-none">+</span>
      </div>

      {/* Continuous Scroll-Driven WINSTEPS Blue-Gradient Rope (Behind Typography & Media) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 1080"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-x-0 top-[110px] sm:top-[130px] w-full h-[calc(100%-80px)] z-0 overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="winsteps-rope-grad" x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#02195c" />
            <stop offset="32%" stopColor="#032380" />
            <stop offset="68%" stopColor="#042ea8" />
            <stop offset="100%" stopColor="#0645ff" />
          </linearGradient>
          <filter id="winsteps-rope-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" />
          </filter>
        </defs>

        {/* Soft Ambient Depth Halo */}
        <path
          ref={ropeGlowRef}
          d={ROPE_PATH}
          pathLength={1}
          stroke="#042ea8"
          strokeWidth={46}
          strokeLinecap={reducedMotion ? 'round' : 'butt'}
          strokeLinejoin="round"
          strokeOpacity={reducedMotion ? 0.14 : 0}
          strokeDasharray={1}
          strokeDashoffset={reducedMotion ? 0 : 1}
          filter="url(#winsteps-rope-shadow)"
        />

        {/* Crisp Primary Blue-Gradient Rope */}
        <path
          ref={ropeMainRef}
          d={ROPE_PATH}
          pathLength={1}
          stroke="url(#winsteps-rope-grad)"
          strokeWidth={34}
          strokeLinecap={reducedMotion ? 'round' : 'butt'}
          strokeLinejoin="round"
          strokeOpacity={reducedMotion ? 1 : 0}
          strokeDasharray={1}
          strokeDashoffset={reducedMotion ? 0 : 1}
        />
      </svg>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24 lg:space-y-28">
        {/* Top/Left Asymmetric Display Typography */}
        <div className="space-y-6 sm:space-y-7 max-w-5xl">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/95 border border-slate-200/90 shadow-subtle backdrop-blur-sm">
            <VerifiedSeal variant="teal" size="sm" />
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#042ea8]">
              Connect With WINSTEPS
            </p>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.65rem] xl:text-[5.25rem] font-bold tracking-[-0.03em] leading-[0.98] text-slate-950">
            Meaningful Partnerships Begin with a Conversation.
          </h1>
        </div>

        {/* Lower Split — Left Rounded Media Card + Right Editorial Copy & Scroll CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div
              ref={mediaWrapRef}
              className="rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-[0_28px_64px_-24px_rgba(4,46,168,0.22),0_6px_20px_-8px_rgba(16,38,62,0.12)] origin-center will-change-transform"
              style={{
                transform: reducedMotion ? 'scale(1)' : 'scale(0.955)',
                opacity: reducedMotion ? 1 : 0.86,
              }}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src={null}
                  fallbackSrc={FALLBACK_MEDIA.contactHero.url}
                  alt={FALLBACK_MEDIA.contactHero.alt}
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4 space-y-7">
            <p className="text-lg sm:text-xl text-slate-700 leading-[1.65] max-w-xl font-medium">
              Explore new possibilities for learner development, institutional advancement and
              educational innovation through a customised WINSTEPS partnership.
            </p>

            <div>
              <button
                type="button"
                onClick={scrollToForm}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white border border-slate-200/90 text-slate-950 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] shadow-[0_8px_24px_-12px_rgba(16,38,62,0.18)] hover:bg-[#042ea8] hover:border-[#042ea8] hover:text-white active:bg-[#02195c] transition-all duration-200"
              >
                <span className="w-2 h-2 rounded-full bg-[#042ea8] group-hover:bg-white transition-colors" aria-hidden="true" />
                <span>Request an Institutional Discovery Session</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

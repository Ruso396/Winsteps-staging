import { useEffect, useRef, useState } from 'react';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { SectionHeading } from '../common/SectionHeading';
import { VerifiedSeal } from '../common/VerifiedSeal';
import { getCaseStudyFallback } from '../../config/fallbackMedia';
import { PostMediaItem } from '../../types';

interface CaseStudiesRollStripProps {
  caseStudies: PostMediaItem[];
}

const SCROLL_SPEED_PX_PER_SEC = 42;
const CARD_GAP_PX = 24;

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function CaseStudiesRollStrip({ caseStudies }: CaseStudiesRollStripProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const offsetRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const safeCaseStudies = Array.isArray(caseStudies) ? caseStudies : [];

  // Repeat at least 2 full sets (or 3 if fewer than 3 cards) for a completely seamless infinite loop.
  const repeatCount = safeCaseStudies.length <= 2 ? 4 : 3;
  const repeatedIndices = Array.from({ length: repeatCount }, (_, i) => i);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    const firstSetEl = firstSetRef.current;
    if (!viewportEl || !trackEl || !firstSetEl || safeCaseStudies.length === 0) return;

    if (reducedMotion) {
      trackEl.style.transform = '';
      cardRefs.current.forEach((el) => {
        if (el) el.style.transform = '';
      });
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let singleSetW = firstSetEl.offsetWidth + CARD_GAP_PX;

    const measure = () => {
      singleSetW = Math.max(firstSetEl.offsetWidth + CARD_GAP_PX, 1);
    };

    const applyCylinderTransforms = () => {
      const vpRect = viewportEl.getBoundingClientRect();
      const vpCenter = vpRect.left + vpRect.width / 2;
      const halfSpan = Math.max(vpRect.width * 0.56, 260);
      const isCompact = vpRect.width < 640;

      cardRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // Skip heavy style writes for cards completely far offscreen
        if (rect.right < vpRect.left - 320 || rect.left > vpRect.right + 320) return;

        const cardCenter = rect.left + rect.width / 2;
        const rawD = (cardCenter - vpCenter) / halfSpan;
        const d = clamp(rawD, -1.35, 1.35);
        const absD = Math.abs(d);

        // Concave panoramic cylinder matching the reference silhouette:
        // outer cards tilt gently inward facing center and rise slightly into perspective.
        const maxAngle = isCompact ? 11 : 19;
        const rotateY = -d * maxAngle;
        const translateZ = Math.min(absD * absD, 1.5) * (isCompact ? 20 : 52);
        const translateY = -Math.min(absD * absD, 1.4) * (isCompact ? 3 : 8);
        const scale = 1 + Math.min(absD * absD, 1.4) * (isCompact ? 0.015 : 0.042);

        el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      });
    };

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !draggingRef.current) {
        offsetRef.current += SCROLL_SPEED_PX_PER_SEC * dt;
      }

      // Seamless loop wrap modulo exact width of one full set
      if (offsetRef.current >= singleSetW) {
        offsetRef.current -= singleSetW;
      } else if (offsetRef.current < 0) {
        offsetRef.current += singleSetW;
      }

      trackEl.style.transform = `translate3d(${(-offsetRef.current).toFixed(2)}px, 0, 0)`;
      applyCylinderTransforms();

      rafId = window.requestAnimationFrame(step);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(firstSetEl);
    ro.observe(viewportEl);

    measure();
    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [safeCaseStudies.length, reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.button !== 0) return;
    draggingRef.current = true;
    pausedRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    offsetRef.current = dragStartOffsetRef.current - dx;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    pausedRef.current = false;
  };

  return (
    <section
      className="relative w-full py-20 sm:py-24 [overflow-x:clip] border-b border-slate-200/70"
      style={{
        background:
          'linear-gradient(180deg, #EAF0FF 0%, #F1F5FF 42%, #F8FAFF 74%, #FFFFFF 100%)',
      }}
    >
      {/* Subtle #042ea8 ambient radial depth glow behind center strip */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/3 w-[680px] max-w-[90vw] h-[300px] rounded-full bg-[#042ea8]/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Centered Section Heading (matches reference composition) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12 sm:mb-14">
        <SectionHeading
          eyebrow="Initiatives & Case Perspectives"
          title="Transformation in Action"
          subtitle="Explore how structured educational initiatives can connect institutional requirements with practical implementation, learner participation and documented progress."
          align="center"
        />
      </div>

      {/* Curved Panoramic Film-Strip Viewport */}
      <div
        ref={viewportRef}
        className={`relative z-10 w-full py-8 sm:py-10 ${
          reducedMotion
            ? 'overflow-x-auto px-4 sm:px-6 lg:px-8'
            : 'overflow-x-clip cursor-grab active:cursor-grabbing select-none'
        }`}
        style={reducedMotion ? undefined : { perspective: '1250px' }}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          if (!draggingRef.current) pausedRef.current = false;
        }}
        onFocusCapture={() => {
          pausedRef.current = true;
        }}
        onBlurCapture={() => {
          if (!draggingRef.current) pausedRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Subtle left/right mist vignette edge fades */}
        {!reducedMotion && (
          <>
            <div
              className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-28 z-20"
              style={{
                background:
                  'linear-gradient(90deg, rgba(241, 245, 255, 0.92) 0%, rgba(241, 245, 255, 0) 100%)',
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-28 z-20"
              style={{
                background:
                  'linear-gradient(270deg, rgba(241, 245, 255, 0.92) 0%, rgba(241, 245, 255, 0) 100%)',
              }}
              aria-hidden="true"
            />
          </>
        )}

        {/* Seamless Scrolling Track */}
        <div
          ref={trackRef}
          className="flex items-stretch will-change-transform"
          style={{
            gap: `${CARD_GAP_PX}px`,
            transformStyle: reducedMotion ? undefined : 'preserve-3d',
            width: 'max-content',
          }}
        >
          {(reducedMotion ? [0] : repeatedIndices).map((setIdx) => {
            const isClone = setIdx > 0;
            return (
              <div
                key={setIdx}
                ref={setIdx === 0 ? firstSetRef : undefined}
                aria-hidden={isClone || undefined}
                className="flex items-stretch shrink-0"
                style={{
                  gap: `${CARD_GAP_PX}px`,
                  transformStyle: reducedMotion ? undefined : 'preserve-3d',
                }}
              >
                {safeCaseStudies.map((study, idx) => {
                  const studyFallback = getCaseStudyFallback(study.title, study.metric_label, idx);
                  const flatIndex = setIdx * safeCaseStudies.length + idx;
                  return (
                    <article
                      key={`${setIdx}-${study.id}`}
                      ref={(el) => {
                        cardRefs.current[flatIndex] = el;
                      }}
                      className="group w-[300px] sm:w-[356px] lg:w-[392px] shrink-0 rounded-2xl border border-[#042ea8]/15 hover:border-[#032380] bg-white overflow-hidden flex flex-col shadow-[0_18px_42px_-18px_rgba(4,46,168,0.22)] hover:shadow-[0_24px_52px_-16px_rgba(4,46,168,0.32)] transition-all duration-200 will-change-transform"
                    >
                      {/* Top Film-Strip Image Frame */}
                      <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden border-b border-[#042ea8]/10 shrink-0">
                        <ImageWithFallback
                          src={study.image_url}
                          fallbackSrc={studyFallback.url}
                          alt={study.alt_text || studyFallback.alt}
                          loading="lazy"
                          draggable={false}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#10263E]/35 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                        {study.metric_label && (
                          <span className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-white/95 text-[#042ea8] border border-[#042ea8]/20 shadow-sm text-[11px] font-bold uppercase tracking-wider">
                            {study.metric_label}
                          </span>
                        )}
                      </div>

                      {/* Readable Content Footer (full existing copy preserved) */}
                      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                        <div>
                          <h3 className="font-heading text-lg font-bold text-[#10263E] leading-snug group-hover:text-[#032380] transition-colors">
                            {study.title}
                          </h3>
                          <p className="mt-2.5 text-sm text-charcoal/85 leading-[1.65]">
                            {study.summary}
                          </p>
                        </div>

                        {study.attribution && (
                          <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center gap-2 text-xs text-charcoal/70">
                            <VerifiedSeal variant="teal" size="sm" />
                            <span>{study.attribution}</span>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

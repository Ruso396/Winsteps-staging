import { ReactNode, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PublicLayout } from '../layout/PublicLayout';
import { SeoHead } from '../common/SeoHead';
import { VerifiedSeal } from '../common/VerifiedSeal';

export interface LegalClause {
  id: string;
  number: string;
  heading: string;
  body: ReactNode;
}

interface LegalEditorialPageProps {
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  eyebrow: string;
  eyebrowSublabel: string;
  title: string;
  metadataNote: string;
  companionLabel: string;
  companionHref: string;
  clauses: LegalClause[];
}

function ClauseBlock({
  clause,
  reducedMotion,
  registerRef,
}: {
  clause: LegalClause;
  reducedMotion: boolean;
  registerRef: (el: HTMLElement | null) => void;
}) {
  const localRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    const el = localRef.current;
    if (!el) {
      setVisible(true);
      return;
    }

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top < vh + 24 && rect.bottom > -24) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    io.observe(el);
    window.addEventListener('popstate', checkVisible);
    return () => {
      io.disconnect();
      window.removeEventListener('popstate', checkVisible);
    };
  }, [reducedMotion]);

  return (
    <article
      id={clause.id}
      ref={(el) => {
        localRef.current = el;
        registerRef(el);
      }}
      className="py-8 sm:py-10 first:pt-0 scroll-mt-36"
      style={{
        opacity: reducedMotion || visible ? 1 : 0,
        filter: reducedMotion ? 'none' : visible ? 'blur(0px)' : 'blur(4px)',
        transition: reducedMotion
          ? 'none'
          : 'opacity 580ms cubic-bezier(0.22, 1, 0.36, 1), filter 620ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="font-heading text-xs font-bold tracking-[0.18em] text-[#042ea8]">
          {clause.number}
        </span>
        <span className="w-8 h-[1.5px] bg-[#042ea8]/40" aria-hidden="true" />
      </div>
      <h2 className="font-heading text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em] text-[#10263E] leading-snug">
        {clause.heading}
      </h2>
      <div className="mt-4 text-base sm:text-[1.0625rem] text-slate-700 leading-[1.78] max-w-[66ch]">
        {clause.body}
      </div>
    </article>
  );
}

export function LegalEditorialPage({
  seoTitle,
  seoDescription,
  canonicalPath,
  eyebrow,
  eyebrowSublabel,
  title,
  metadataNote,
  companionLabel,
  companionHref,
  clauses,
}: LegalEditorialPageProps) {
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const clauseRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeId, setActiveId] = useState(clauses[0]?.id || '');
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
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Top reading-progress hairline (#042ea8)
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  // Active TOC scroll spy
  useEffect(() => {
    const els = clauseRefs.current.filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-150px 0px -55% 0px', threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [clauses]);

  return (
    <PublicLayout>
      <SeoHead title={seoTitle} description={seoDescription} canonicalPath={canonicalPath} />

      {/* Subtle Top Reading-Progress Hairline */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="fixed top-0 md:top-9 inset-x-0 h-[3px] z-50 pointer-events-none bg-transparent"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full bg-[#042ea8] origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      )}

      {/* Bold Editorial Legal Hero — Pure White Canvas */}
      <section className="bg-white pt-[116px] pb-12 sm:pt-[136px] sm:pb-16 md:pt-[176px] border-b border-slate-200/80 [overflow-x:clip]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-subtle">
              <VerifiedSeal variant="teal" size="sm" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#042ea8]">
                {eyebrow}
              </span>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              {eyebrowSublabel}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06] text-slate-950 max-w-4xl">
            {title}
          </h1>

          <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{metadataNote}</p>
            <Link
              to={companionHref}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#042ea8] hover:border-[#032380] hover:bg-[#042ea8]/[0.05] hover:text-[#032380] active:bg-[#02195c] active:text-white transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>{companionLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content — Sticky Left TOC + Editorial Right Clauses */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white [overflow-x:clip]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Sticky Left Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 mb-4">
                Contents
              </p>

              <nav aria-label={`${title} contents`}>
                {/* Horizontal scrollable pills on mobile/tablet; crisp vertical index on desktop */}
                <ul className="no-scrollbar flex flex-row lg:flex-col gap-2 lg:gap-0 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:border-l lg:border-slate-200">
                  {clauses.map((clause) => {
                    const isActive = activeId === clause.id;
                    return (
                      <li key={clause.id} className="shrink-0 lg:shrink">
                        <a
                          href={`#${clause.id}`}
                          onClick={() => setActiveId(clause.id)}
                          aria-current={isActive ? 'location' : undefined}
                          className={`group relative flex items-center gap-2.5 px-3.5 py-2 lg:px-5 lg:py-3 rounded-full lg:rounded-none border lg:border-0 text-xs sm:text-sm transition-colors whitespace-nowrap lg:whitespace-normal ${
                            isActive
                              ? 'bg-[#042ea8]/[0.07] border-[#042ea8]/25 text-[#042ea8] font-semibold lg:bg-transparent'
                              : 'bg-white border-slate-200 text-slate-600 hover:text-[#032380] lg:bg-transparent'
                          }`}
                        >
                          {/* Desktop left active indicator bar */}
                          <span
                            aria-hidden="true"
                            className={`hidden lg:block absolute left-[-1px] top-2 bottom-2 w-[2px] rounded-full transition-colors ${
                              isActive ? 'bg-[#042ea8]' : 'bg-transparent group-hover:bg-slate-300'
                            }`}
                          />
                          <span
                            className={`font-heading text-[11px] font-bold tracking-[0.1em] ${
                              isActive ? 'text-[#042ea8]' : 'text-slate-400'
                            }`}
                          >
                            {clause.number}
                          </span>
                          <span>{clause.heading.replace(/^\d+\.\s*/, '')}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>

            {/* Right Editorial Clauses */}
            <div className="lg:col-span-8 divide-y divide-slate-200/80">
              {clauses.map((clause, idx) => (
                <ClauseBlock
                  key={clause.id}
                  clause={clause}
                  reducedMotion={reducedMotion}
                  registerRef={(el) => {
                    clauseRefs.current[idx] = el;
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

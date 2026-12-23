import { KeyboardEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Cpu,
  GraduationCap,
  Layers,
  Lightbulb,
  MessageSquare,
  School,
  ShieldCheck,
} from 'lucide-react';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { SectionHeading } from '../common/SectionHeading';
import { FALLBACK_MEDIA } from '../../config/fallbackMedia';
import { PostMediaItem } from '../../types';

interface PathwaysCarouselProps {
  schoolCard: PostMediaItem;
  higherEdCard: PostMediaItem;
}

const SCHOOL_HIGHLIGHTS = [
  { label: 'Communication', icon: MessageSquare },
  { label: 'Digital fluency', icon: Cpu },
  { label: 'Critical thinking', icon: Lightbulb },
  { label: 'Responsible AI literacy', icon: ShieldCheck },
];

const HIGHER_ED_HIGHLIGHTS = [
  { label: 'Graduate competencies', icon: Award },
  { label: 'Applied learning', icon: Layers },
  { label: 'Career readiness', icon: Briefcase },
  { label: 'Industry alignment', icon: Building2 },
];

const DECORATIVE_DOTS = [
  { top: '8%', left: '58%', size: 6, opacity: 0.35 },
  { top: '16%', left: '70%', size: 4, opacity: 0.42 },
  { top: '10%', left: '84%', size: 5, opacity: 0.3 },
  { top: '24%', left: '93%', size: 7, opacity: 0.25 },
  { top: '42%', left: '96%', size: 5, opacity: 0.32 },
  { top: '78%', left: '52%', size: 5, opacity: 0.16 },
  { top: '88%', left: '34%', size: 4, opacity: 0.14 },
];

export function PathwaysCarousel({ schoolCard, higherEdCard }: PathwaysCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      id: 'school',
      card: schoolCard,
      tabLabel: schoolCard.title || 'School Education',
      eyebrow: schoolCard.metric_label || 'K-12 & Senior Secondary',
      icon: School,
      highlights: SCHOOL_HIGHLIGHTS,
      ctaLabel: 'Discuss School Priorities',
      ctaHref: '/contact?requirement=learning',
      fallbackUrl: FALLBACK_MEDIA.schoolEducation.url,
      fallbackAlt: FALLBACK_MEDIA.schoolEducation.alt,
      rotation: 'rotateY(0deg)',
    },
    {
      id: 'higher-ed',
      card: higherEdCard,
      tabLabel: higherEdCard.title || 'Higher Education',
      eyebrow: higherEdCard.metric_label || 'Colleges, Polytechnics & Universities',
      icon: GraduationCap,
      highlights: HIGHER_ED_HIGHLIGHTS,
      ctaLabel: 'Discuss Higher Education Priorities',
      ctaHref: '/contact?requirement=career',
      fallbackUrl: FALLBACK_MEDIA.higherEducation.url,
      fallbackAlt: FALLBACK_MEDIA.higherEducation.alt,
      rotation: 'rotateY(180deg)',
    },
  ];

  const slideCount = slides.length;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slideCount);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Institutional Pathways"
      onKeyDown={handleKeyDown}
      className="relative w-full bg-white border-b border-slate-200/80 overflow-hidden"
    >
      {/* Full-Bleed Layered #042ea8 Curved Wave Canopy (Desktop edge-to-edge) */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="pathwayFullWaveDeep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#02195c" />
            <stop offset="55%" stopColor="#032380" />
            <stop offset="100%" stopColor="#042ea8" />
          </linearGradient>
          <linearGradient id="pathwayFullWaveMid" x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#042ea8" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.72" />
          </linearGradient>
        </defs>
        {/* Outer soft translucent blue wash */}
        <path
          d="M520 0 C740 165, 960 95, 1140 280 C1265 405, 1345 495, 1440 570 L1440 0 Z"
          fill="#dbeafe"
          fillOpacity="0.6"
        />
        {/* Mid royal blue sweeping wave */}
        <path
          d="M610 0 C820 145, 1020 75, 1190 250 C1305 365, 1375 445, 1440 510 L1440 0 Z"
          fill="url(#pathwayFullWaveMid)"
        />
        {/* Deep rich #042ea8 -> #02195c crest */}
        <path
          d="M720 0 C915 120, 1090 50, 1245 215 C1345 318, 1395 385, 1440 440 L1440 0 Z"
          fill="url(#pathwayFullWaveDeep)"
        />
      </svg>

      {/* Mobile/Tablet Full-Bleed Top Wave Canopy */}
      <svg
        viewBox="0 0 800 180"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none lg:hidden absolute top-0 inset-x-0 w-full h-24 sm:h-32"
      >
        <path
          d="M0 0 L800 0 L800 124 C640 164, 420 62, 220 108 C110 132, 40 96, 0 78 Z"
          fill="#dbeafe"
          fillOpacity="0.7"
        />
        <path
          d="M0 0 L800 0 L800 92 C620 132, 410 38, 200 84 C95 106, 35 72, 0 54 Z"
          fill="#042ea8"
          fillOpacity="0.9"
        />
        <path
          d="M0 0 L800 0 L800 62 C600 98, 390 20, 180 58 C80 78, 25 48, 0 34 Z"
          fill="#02195c"
        />
      </svg>

      {/* Subtle Floating Blue Dots */}
      <div className="pointer-events-none hidden sm:block absolute inset-0" aria-hidden="true">
        {DECORATIVE_DOTS.map((dot, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#60a5fa]"
            style={{
              top: dot.top,
              left: dot.left,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              opacity: dot.opacity,
            }}
          />
        ))}
      </div>

      {/* Inner Content Container (Full-bleed section, no boxed inner card wrapper) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20 lg:py-24">
        {/* Section Header + Pathway Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="Institutional Pathways"
            title="One Vision. Every Stage of Education."
          />
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#042ea8] border border-[#042ea8]/25 hover:border-[#032380] hover:bg-[#EBF0FF] hover:text-[#032380] hover:shadow-[0_6px_20px_rgba(4,46,168,0.16)] active:border-[#02195c] active:bg-[#dbeafe] active:text-[#02195c] text-sm font-semibold transition-all duration-200 shadow-subtle shrink-0 self-start md:self-auto"
          >
            <span>Discuss Your Institutional Priorities</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Interactive Pathway Flip Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div
            role="tablist"
            aria-label="Select institutional pathway"
            className="inline-flex items-center gap-1 rounded-full bg-white border border-[#042ea8]/20 p-1 shadow-subtle"
          >
            {slides.map((slide, idx) => {
              const TabIcon = slide.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  id={`pathway-tab-${slide.id}`}
                  aria-selected={isActive}
                  aria-controls={`pathway-slide-${slide.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#042ea8] hover:bg-[#032380] hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)] active:bg-[#02195c] text-white shadow-[0_6px_16px_-4px_rgba(4,46,168,0.45)]'
                      : 'text-slate-700 hover:text-[#032380] hover:bg-[#032380]/[0.07]'
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  <span>{slide.tabLabel}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/95 border border-slate-200/80 text-xs font-semibold tracking-wider uppercase text-slate-600 shadow-subtle">
            0{activeIndex + 1} <span className="text-slate-300 mx-1.5">/</span> 0{slideCount}
          </span>
        </div>

        {/* True 3D Flip Container (perspective + preserve-3d + backface-hidden) */}
        <div className="w-full" style={{ perspective: '1400px' }}>
          <div
            className="grid transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              transformStyle: 'preserve-3d',
              transform: activeIndex === 1 ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {slides.map((slide, idx) => {
              const EyebrowIcon = slide.icon;
              const isCurrent = idx === activeIndex;
              return (
                <div
                  key={slide.id}
                  id={`pathway-slide-${slide.id}`}
                  role="tabpanel"
                  aria-labelledby={`pathway-tab-${slide.id}`}
                  aria-hidden={!isCurrent}
                  className={`col-start-1 row-start-1 w-full ${
                    isCurrent ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: slide.rotation,
                  }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    {/* Left Column: High-Contrast Pathway Tag, Heading, Copy, Highlights & CTA */}
                    <div className="lg:col-span-6 space-y-6">
                      <div className="space-y-3.5">
                        {/* High-contrast solid white pill badge — crisp legibility anywhere over white or wave */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#042ea8] border border-[#042ea8]/25 shadow-sm text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em]">
                          <EyebrowIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{slide.eyebrow}</span>
                        </div>

                        <h3 className="font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#10263E] tracking-[-0.025em] leading-[1.12]">
                          {slide.card.title}
                        </h3>
                      </div>

                      <p className="text-base sm:text-[1.0625rem] text-charcoal/85 leading-[1.7] max-w-xl">
                        {slide.card.summary}
                      </p>

                      {/* 2x2 Highlight Icon Rows (verbatim phrases from slide description) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        {slide.highlights.map((item) => {
                          const ItemIcon = item.icon;
                          return (
                            <div key={item.label} className="flex items-center gap-3 min-w-0">
                              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#042ea8] to-[#032380] text-white flex items-center justify-center shrink-0 shadow-[0_8px_18px_-4px_rgba(4,46,168,0.42)]">
                                <ItemIcon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.85} aria-hidden="true" />
                              </div>
                              <span
                                className="hidden sm:block w-4 border-b border-dotted border-[#042ea8]/40 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="font-heading text-sm font-bold text-[#10263E] leading-snug">
                                {item.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Primary Pathway CTA */}
                      <div className="pt-2">
                        <Link
                          to={slide.ctaHref}
                          tabIndex={isCurrent ? undefined : -1}
                          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#042ea8] text-white text-sm sm:text-base font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shadow-[0_4px_14px_rgba(4,46,168,0.28)] hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)] hover:-translate-y-0.5 group"
                        >
                          <span>{slide.ctaLabel}</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>

                    {/* Right Column: Clean Framed Pathway Photograph */}
                    <div className="lg:col-span-6 relative">
                      <div className="relative max-w-[560px] mx-auto lg:ml-auto lg:mr-0">
                        <div
                          className="pointer-events-none absolute -inset-x-4 -bottom-5 h-16 rounded-[100%] bg-[#042ea8]/20 blur-xl"
                          aria-hidden="true"
                        />
                        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-100 shadow-[0_24px_56px_-16px_rgba(16,38,62,0.3)] ring-4 ring-white/95">
                          <div className="aspect-[16/11] w-full overflow-hidden">
                            <ImageWithFallback
                              src={slide.card.image_url}
                              fallbackSrc={slide.fallbackUrl}
                              alt={slide.card.alt_text || slide.fallbackAlt}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

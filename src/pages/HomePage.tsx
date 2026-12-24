import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Cpu,
  TrendingUp,
} from 'lucide-react';
import { PublicLayout } from '../components/layout/PublicLayout';
import { SeoHead } from '../components/common/SeoHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { VerifiedSeal } from '../components/common/VerifiedSeal';
import { Reveal } from '../components/common/Reveal';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { PathwaysCarousel } from '../components/home/PathwaysCarousel';
import { CapabilitiesRopeStage } from '../components/home/CapabilitiesRopeStage';
import { CaseStudiesRollStrip } from '../components/home/CaseStudiesRollStrip';
import { FALLBACK_MEDIA } from '../config/fallbackMedia';
import { publicApi } from '../services/api';
import { BannerItem, HomeContentResponse, PostMediaItem, SiteSettings } from '../types';

const CAPABILITIES = [
  {
    code: '01',
    title: 'Learning & Future Skills',
    description: 'Develop adaptable competencies and practical understanding.',
    href: '/ecosystem#learning',
    icon: BookOpen,
  },
  {
    code: '02',
    title: 'Career & Industry Connect',
    description: 'Connect educational journeys with meaningful future opportunities.',
    href: '/ecosystem#career',
    icon: Briefcase,
  },
  {
    code: '03',
    title: 'Digital Learning & Intelligence',
    description: 'Support informed decisions through relevant digital technology.',
    href: '/ecosystem#digital',
    icon: Cpu,
  },
  {
    code: '04',
    title: 'Institutional Growth & Innovation',
    description: 'Strengthen academic relevance and long-term institutional development.',
    href: '/ecosystem#growth',
    icon: TrendingUp,
  },
];

const OUTCOME_PILLARS = [
  'Future-ready learners',
  'Empowered educators',
  'Career-ready graduates',
  'Informed decisions',
  'Stronger institutional positioning',
  'Continuous improvement',
];

const IMPACT_WORDMARKS = [
  { code: '01', letter: 'I', label: 'Identify', src: '/assets/impact/01-identify.svg' },
  { code: '02', letter: 'M', label: 'Map', src: '/assets/impact/02-map.svg' },
  { code: '03', letter: 'P', label: 'Plan', src: '/assets/impact/03-plan.svg' },
  { code: '04', letter: 'A', label: 'Activate', src: '/assets/impact/04-activate.svg' },
  { code: '05', letter: 'C', label: 'Capture', src: '/assets/impact/05-capture.svg' },
  { code: '06', letter: 'T', label: 'Transform', src: '/assets/impact/06-transform.svg' },
];

const FALLBACK_SCHOOL_CARD: PostMediaItem = {
  id: 0,
  category: 'school_card',
  title: 'School Education',
  summary:
    'Build age-appropriate foundations in communication, digital fluency, critical thinking and responsible AI literacy while supporting educator development.',
  image_url: FALLBACK_MEDIA.schoolEducation.url,
  alt_text: FALLBACK_MEDIA.schoolEducation.alt,
  metric_label: 'K-12 & Senior Secondary',
  attribution: 'WINSTEPS Institutional Track',
  display_order: 1,
  is_published: 1,
};

const FALLBACK_HIGHER_ED_CARD: PostMediaItem = {
  id: 0,
  category: 'higher_ed_card',
  title: 'Higher Education',
  summary:
    'Advance graduate competencies, applied learning, career readiness and industry alignment through customised academic partnerships.',
  image_url: FALLBACK_MEDIA.higherEducation.url,
  alt_text: FALLBACK_MEDIA.higherEducation.alt,
  metric_label: 'Colleges, Polytechnics & Universities',
  attribution: 'WINSTEPS Institutional Track',
  display_order: 2,
  is_published: 1,
};

const FALLBACK_CASE_STUDIES: PostMediaItem[] = [
  {
    id: -1,
    category: 'case_study',
    title: 'Campus Employability Initiative',
    summary:
      'Challenge: Bridging academic theory and workplace readiness for final-year learners. Approach: Diagnostic profiling paired with structured communication and interview-readiness sprints.',
    image_url: FALLBACK_MEDIA.caseEmployability.url,
    alt_text: FALLBACK_MEDIA.caseEmployability.alt,
    metric_label: 'Career & Industry Connect',
    attribution: 'Founding-team delivery experience (Metrics subject to verification)',
    display_order: 1,
    is_published: 1,
  },
  {
    id: -2,
    category: 'case_study',
    title: 'English Essentials Programme',
    summary:
      'Challenge: Building confident workplace and academic communication across diverse learner cohorts. Approach: Contextual speaking, listening and professional writing modules tailored to cohort baselines.',
    image_url: FALLBACK_MEDIA.caseCommunication.url,
    alt_text: FALLBACK_MEDIA.caseCommunication.alt,
    metric_label: 'Learning & Future Skills',
    attribution: 'Founding-team delivery experience (Metrics subject to verification)',
    display_order: 2,
    is_published: 1,
  },
  {
    id: -3,
    category: 'case_study',
    title: 'Applied Innovation Hackathon',
    summary:
      'Challenge: Encouraging interdisciplinary problem-solving beyond standard coursework. Approach: Guided design-thinking sprints and mentor-supported prototype demonstrations.',
    image_url: FALLBACK_MEDIA.caseHackathon.url,
    alt_text: FALLBACK_MEDIA.caseHackathon.alt,
    metric_label: 'Applied Learning & Innovation',
    attribution: 'Founding-team delivery experience (Metrics subject to verification)',
    display_order: 3,
    is_published: 1,
  },
  {
    id: -4,
    category: 'case_study',
    title: 'Faculty Development Programme (FDP)',
    summary:
      'Challenge: Equipping educators to adopt digital pedagogy and responsible AI practices thoughtfully. Approach: Hands-on facilitation labs, rubric design and peer-reviewed teaching clinics.',
    image_url: FALLBACK_MEDIA.caseFdp.url,
    alt_text: FALLBACK_MEDIA.caseFdp.alt,
    metric_label: 'Educator & Faculty Development',
    attribution: 'Founding-team delivery experience (Metrics subject to verification)',
    display_order: 4,
    is_published: 1,
  },
];

export function HomePage() {
  const [data, setData] = useState<HomeContentResponse | null>(null);
  const [settings, setSettings] = useState<SiteSettings | undefined>(undefined);

  useEffect(() => {
    let mounted = true;
    publicApi
      .getHomeContent()
      .then((res) => {
        if (!mounted || !res || !Array.isArray(res.banners)) return;
        setData(res);
        if (res.settings) setSettings(res.settings);
      })
      .catch(() => {
        // Fallback editorial copy stays active if backend is unreachable
      });
    return () => {
      mounted = false;
    };
  }, []);

  const findBanner = (sectionKey: string): BannerItem | undefined =>
    Array.isArray(data?.banners) ? data.banners.find((b) => b.section_key === sectionKey) : undefined;

  const heroBanner = findBanner('hero');
  const discoveryBanner = findBanner('discovery_cta');

  const schoolCard = data?.school_cards?.[0] || FALLBACK_SCHOOL_CARD;
  const higherEdCard = data?.higher_ed_cards?.[0] || FALLBACK_HIGHER_ED_CARD;
  const caseStudies =
    Array.isArray(data?.case_studies) && data.case_studies.length > 0
      ? data.case_studies
      : FALLBACK_CASE_STUDIES;
  const evidenceCards =
    data?.settings?.show_evidence_module && Array.isArray(data?.evidence_cards)
      ? data.evidence_cards
      : [];

  return (
    <PublicLayout settingsOverride={settings}>
      <SeoHead
        title="WINSTEPS | Education Technology & Institutional Development"
        description="An integrated education ecosystem advancing learner capabilities, institutional performance and future readiness through customised school and higher education partnerships."
        canonicalPath="/"
        includeOrgSchema
      />

      {/* 1. Light Split Institutional Hero Banner */}
      <section className="relative overflow-hidden bg-hero-canvas border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[116px] pb-14 sm:pt-[136px] sm:pb-20 md:pt-[172px] lg:pt-[188px] lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-16 items-center">
            {/* Left Column: Editorial Content */}
            <div className="lg:col-span-6 space-y-6 relative z-10">
              <div className="group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#042ea8]/25 hover:border-[#032380] hover:bg-[#032380]/[0.05] shadow-subtle transition-all duration-200">
                <VerifiedSeal variant="teal" size="sm" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#042ea8] group-hover:text-[#032380] transition-colors duration-200">
                  {heroBanner?.eyebrow || 'YOUR INSTITUTIONAL SUCCESS PARTNER'}
                </p>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.15rem] xl:text-[3.35rem] font-extrabold text-navy leading-[1.12] tracking-[-0.025em]">
                {heroBanner?.title || 'Beyond Learning. Towards Transformation.'}
              </h1>

              <p className="text-base sm:text-lg text-charcoal/80 leading-[1.68] max-w-xl">
                {heroBanner?.subtitle ||
                  'An integrated education ecosystem advancing learner capabilities, institutional performance and future readiness through purposeful partnerships.'}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
                <Link
                  to={heroBanner?.cta_link || '/contact'}
                  className="inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 rounded-full bg-[#042ea8] text-white font-semibold text-sm sm:text-base hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shadow-[0_4px_14px_rgba(4,46,168,0.28)] hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)] hover:-translate-y-0.5 group"
                >
                  <span>{heroBanner?.cta_label || 'Partner With Us'}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/ecosystem"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full border border-[#042ea8]/25 bg-white/90 text-navy font-semibold text-sm sm:text-base hover:border-[#032380] hover:bg-[#032380]/[0.07] hover:text-[#032380] hover:shadow-[0_6px_20px_rgba(4,46,168,0.14)] active:border-[#02195c] active:bg-[#02195c]/[0.12] active:text-[#02195c] transition-all duration-200"
                >
                  <span>Explore Our Ecosystem</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Institutional Scope Strip */}
              <div className="pt-5 mt-2 border-t border-slate-200/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
                <span className="font-semibold text-navy">Customised Institutional Partnerships</span>
                <span className="text-slate-300" aria-hidden="true">
                  •
                </span>
                <span>School Education</span>
                <span className="text-slate-300" aria-hidden="true">
                  •
                </span>
                <span>Higher Education</span>
              </div>
            </div>

            {/* Right Column: Framed Hero Image + #042ea8 Decorative Accents */}
            <div className="lg:col-span-6 relative z-10">
              <div className="w-full max-w-[600px] mx-auto lg:ml-auto lg:mr-0">
                <div className="relative pr-2.5 pb-2.5 sm:pr-3.5 sm:pb-3.5">
                  {/* Subtle dotted grid accent behind top-left edge */}
                  <div
                    className="pointer-events-none hidden sm:block absolute -top-5 -left-10 w-32 h-40 bg-hero-dots opacity-80"
                    aria-hidden="true"
                  />
                  {/* Subtle dotted grid accent behind bottom-left edge */}
                  <div
                    className="pointer-events-none hidden sm:block absolute -bottom-4 -left-8 w-28 h-28 bg-hero-dots opacity-80"
                    aria-hidden="true"
                  />
                  {/* Decorative circular ring peeking behind top-right corner */}
                  <div
                    className="pointer-events-none absolute -top-5 -right-3 sm:-top-8 sm:-right-6 lg:-top-9 lg:-right-8 w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full border-[10px] sm:border-[14px] lg:border-[16px] border-[#042ea8]/20 transition-colors duration-200"
                    aria-hidden="true"
                  />
                  {/* Offset solid #042ea8 backing layer peeking behind bottom-right edges */}
                  <div
                    className="pointer-events-none absolute top-6 sm:top-9 left-4 sm:left-6 right-0 bottom-0 rounded-[24px] sm:rounded-[28px] bg-[#042ea8] shadow-card"
                    aria-hidden="true"
                  />
                  {/* Clean rounded framed hero image */}
                  <div className="relative z-10 rounded-[24px] sm:rounded-[28px] overflow-hidden bg-white shadow-card ring-1 ring-slate-200/80">
                    <div className="aspect-[16/11] w-full overflow-hidden">
                      <ImageWithFallback
                        src={heroBanner?.image_url}
                        fallbackSrc={FALLBACK_MEDIA.homeHero.url}
                        alt={heroBanner?.alt_text || FALLBACK_MEDIA.homeHero.alt}
                        loading="eager"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
                <p className="mt-4 sm:mt-5 text-xs font-medium tracking-wide text-slate-500 text-center lg:text-right">
                  Human-led. AI-enabled. Outcome-driven.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Education Context Chapter */}
      <section className="py-18 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Institutional Context"
                  title="Education is evolving. Institutional priorities are evolving with it."
                />
              </div>
              <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-slate-200 space-y-5 text-base sm:text-[1.0625rem] text-charcoal/90 leading-[1.7] max-w-prose">
                <p>
                  Emerging technologies, changing workforce expectations and new learner aspirations demand
                  more than conventional academic delivery. Practical competencies, confident educators and
                  meaningful progression are becoming essential priorities.
                </p>
                <p>
                  WINSTEPS connects these needs through customised development initiatives designed around
                  each institution&apos;s academic goals, learner profile and long-term ambitions.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Four Capabilities — Pinned Horizontal 3D Rope Card-Pull Sequence */}
      <CapabilitiesRopeStage capabilities={CAPABILITIES} />

      {/* 4. Institutional Pathways Full-Bleed 3D Flip Section */}
      <PathwaysCarousel schoolCard={schoolCard} higherEdCard={higherEdCard} />

      {/* 5. Outcomes & Credibility + Bespoke Scalloped Seals + Toggleable Evidence Module */}
      <section className="py-18 sm:py-24 bg-softgrey border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Outcomes & Credibility"
                title="Progress That Matters."
                subtitle="Institutional success extends beyond attendance and programme completion. Defined objectives and relevant evidence help leadership teams understand progress and identify the next development priorities."
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OUTCOME_PILLARS.map((item) => (
                <div
                  key={item}
                  className="group bg-white rounded-xl border border-slate-200/90 px-5 py-4 flex items-center gap-3.5 shadow-subtle hover:border-[#032380] hover:bg-[#032380]/[0.04] hover:shadow-[0_10px_24px_-8px_rgba(4,46,168,0.2)] transition-all duration-200"
                >
                  <VerifiedSeal variant="teal" size="md" className="transition-transform duration-200 group-hover:scale-105" />
                  <span className="text-sm sm:text-[0.9375rem] font-semibold text-navy group-hover:text-[#032380] transition-colors duration-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-10 shadow-subtle">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="max-w-3xl space-y-2.5">
                  <div className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#042ea8] hover:text-[#032380] transition-colors duration-200">
                    <VerifiedSeal variant="teal" size="sm" />
                    <span>Institutional Readiness</span>
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                    Experience That Creates Confidence.
                  </h3>
                  <p className="text-sm sm:text-base text-charcoal/85 leading-[1.65]">
                    Relevant programme delivery experience informs the WINSTEPS approach to institutional
                    coordination, learner development and educator engagement.
                  </p>
                </div>
              </div>

              {/* Evidence Metrics Module — strictly rendered when enabled & published in DB */}
              {evidenceCards.length > 0 && (
                <div className="mt-9 pt-8 border-t border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <span className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#042ea8] hover:text-[#032380] transition-colors duration-200">
                      <VerifiedSeal variant="teal" size="sm" />
                      <span>Verified Relevant Delivery Experience</span>
                    </span>
                    <span className="text-xs text-charcoal/70 font-medium">
                      Founding-team / attributed delivery records
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {evidenceCards.map((card) => (
                      <div
                        key={card.id}
                        className="group rounded-xl bg-softgrey border border-slate-200 p-6 flex flex-col justify-between border-t-2 border-t-[#042ea8] hover:border-[#032380] hover:border-t-[#032380] hover:shadow-[0_12px_28px_-10px_rgba(4,46,168,0.2)] transition-all duration-200"
                      >
                        <div>
                          <p className="font-heading text-3xl font-extrabold text-navy tracking-tight">
                            {card.metric_label || card.title}
                          </p>
                          <p className="text-sm font-semibold text-[#042ea8] group-hover:text-[#032380] transition-colors duration-200 mt-1.5">{card.title}</p>
                          <p className="text-xs text-charcoal/80 mt-2.5 leading-relaxed">{card.summary}</p>
                        </div>
                        {card.attribution && (
                          <p className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-charcoal/70">
                            {card.attribution}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Transformation in Action — Curved Panoramic Film-Strip Roll */}
      {caseStudies.length > 0 && (
        <CaseStudiesRollStrip caseStudies={caseStudies} />
      )}

      {/* 7. WINSTEPS IMPACT Preview — Blue Top Band + Elevated White Logo-Grid Card */}
      <section className="relative bg-white pb-16 sm:pb-24 [overflow-x:clip]">
        {/* Rich #042ea8 Blue Gradient Top Band */}
        <div
          className="relative w-full text-white pt-16 sm:pt-20 lg:pt-24 pb-32 sm:pb-36"
          style={{
            background: 'linear-gradient(135deg, #02195c 0%, #042ea8 55%, #032380 100%)',
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 bg-institutional-grid opacity-80"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold uppercase tracking-[0.16em] text-white">
              <span className="w-4 h-[2px] rounded-full bg-white" aria-hidden="true" />
              <span>WINSTEPS IMPACT</span>
            </div>

            <h2 className="font-heading text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white leading-[1.14] tracking-[-0.025em]">
              Strategic Design. Structured Delivery. Measurable Progress.
            </h2>

            <p className="text-base sm:text-lg text-blue-100 leading-[1.65] max-w-2xl mx-auto">
              A continuous improvement methodology connects institutional discovery with purposeful design,
              implementation and evaluation.
            </p>

            <div className="pt-2">
              <Link
                to="/ecosystem#impact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#042ea8] text-sm sm:text-base font-semibold hover:bg-[#032380] hover:text-white active:bg-[#02195c] active:text-white transition-all duration-200 shadow-elevated hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)] ring-1 ring-white/40 group"
              >
                <span>Discover the IMPACT Framework</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Elevated White Logo-Grid Card Overlapping Lower Edge of Blue Band */}
        <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24">
          <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 shadow-[0_24px_64px_-20px_rgba(16,38,62,0.16)] px-6 py-9 sm:px-12 sm:py-12">
            {/* Subtle Flow Indicator Line (matches reference centered heading inside card) */}
            <p className="text-center text-xs sm:text-sm font-semibold tracking-wide text-slate-600 mb-8 sm:mb-10">
              Identify <span className="text-[#042ea8] mx-1">→</span> Map{' '}
              <span className="text-[#042ea8] mx-1">→</span> Plan{' '}
              <span className="text-[#042ea8] mx-1">→</span> Activate{' '}
              <span className="text-[#042ea8] mx-1">→</span> Capture{' '}
              <span className="text-[#042ea8] mx-1">→</span> Transform
            </p>

            {/* 3x2 Desktop / 2x3 Mobile Brand Wordmark Emblem Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-6 sm:gap-y-10 sm:gap-x-10 items-center justify-items-center">
              {IMPACT_WORDMARKS.map((stage) => (
                <div
                  key={stage.code}
                  className="w-full max-w-[230px] flex items-center justify-center p-2.5 sm:p-3.5 rounded-xl border border-transparent hover:border-[#032380] hover:bg-[#032380]/[0.05] hover:shadow-[0_10px_26px_-10px_rgba(4,46,168,0.22)] active:border-[#02195c] active:bg-[#02195c]/[0.09] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <img
                    src={stage.src}
                    alt={`${stage.code} ${stage.letter} — ${stage.label}`}
                    width={280}
                    height={92}
                    loading="lazy"
                    className="w-full h-auto max-h-14 sm:max-h-16 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Final Discovery Session CTA */}
      <section className="py-16 sm:py-24 bg-white border-0 [overflow-x:clip]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-subtle text-xs font-semibold text-slate-700">
                <span className="w-2 h-2 rounded-full bg-[#042ea8]" aria-hidden="true" />
                <span>{discoveryBanner?.eyebrow || 'Institutional Discovery'}</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
                {discoveryBanner?.title || 'Shape the Next Chapter of Your Institution.'}
              </h2>

              <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed">
                {discoveryBanner?.subtitle ||
                  'A focused discovery session can help identify development priorities, suitable partnership models and practical next steps for the academic year ahead.'}
              </p>

              <div className="pt-3">
                <Link
                  to={discoveryBanner?.cta_link || '/contact'}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#042ea8] text-white font-semibold text-sm sm:text-base hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shadow-[0_4px_14px_rgba(4,46,168,0.28)] hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)] hover:-translate-y-0.5 group"
                >
                  <span>{discoveryBanner?.cta_label || 'Request an Institutional Discovery Session'}</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}

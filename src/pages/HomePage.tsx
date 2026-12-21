import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Cpu,
  TrendingUp,
  School,
  GraduationCap,
} from 'lucide-react';
import { PublicLayout } from '../components/layout/PublicLayout';
import { SeoHead } from '../components/common/SeoHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { VerifiedSeal } from '../components/common/VerifiedSeal';
import { Reveal } from '../components/common/Reveal';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { FALLBACK_MEDIA, getCaseStudyFallback } from '../config/fallbackMedia';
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

const IMPACT_PREVIEW_STEPS = ['Identify', 'Map', 'Plan', 'Activate', 'Capture', 'Transform'];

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
        if (!mounted) return;
        setData(res);
        setSettings(res.settings);
      })
      .catch(() => {
        // Fallback editorial copy stays active if backend is unreachable
      });
    return () => {
      mounted = false;
    };
  }, []);

  const findBanner = (sectionKey: string): BannerItem | undefined =>
    data?.banners.find((b) => b.section_key === sectionKey);

  const heroBanner = findBanner('hero');
  const discoveryBanner = findBanner('discovery_cta');

  const schoolCard = data?.school_cards?.[0] || FALLBACK_SCHOOL_CARD;
  const higherEdCard = data?.higher_ed_cards?.[0] || FALLBACK_HIGHER_ED_CARD;
  const caseStudies = data ? data.case_studies : FALLBACK_CASE_STUDIES;
  const evidenceCards = data?.settings?.show_evidence_module ? data.evidence_cards : [];

  return (
    <PublicLayout settingsOverride={settings}>
      <SeoHead
        title="WINSTEPS | Education Technology & Institutional Development"
        description="An integrated education ecosystem advancing learner capabilities, institutional performance and future readiness through customised school and higher education partnerships."
        canonicalPath="/"
        includeOrgSchema
      />

      {/* 1. Asymmetric Institutional Hero Banner */}
      <section className="bg-navy bg-institutional-grid text-white relative overflow-hidden border-b border-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
                <VerifiedSeal variant="onDark" size="sm" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-slate-100">
                  {heroBanner?.eyebrow || 'YOUR INSTITUTIONAL SUCCESS PARTNER'}
                </p>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white leading-[1.09] tracking-[-0.025em]">
                {heroBanner?.title || 'Beyond Learning. Towards Transformation.'}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-[1.65] max-w-2xl">
                {heroBanner?.subtitle ||
                  'An integrated education ecosystem advancing learner capabilities, institutional performance and future readiness through purposeful partnerships.'}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to={heroBanner?.cta_link || '/contact'}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-teal-accessible text-white font-semibold text-sm sm:text-base hover:bg-teal transition-colors shadow-elevated group"
                >
                  <span>{heroBanner?.cta_label || 'Partner With Us'}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/ecosystem"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 bg-white/5 text-white font-semibold text-sm sm:text-base hover:bg-white/15 transition-colors"
                >
                  <span>Explore Our Ecosystem</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Institutional Scope Strip */}
              <div className="pt-5 mt-2 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <span className="font-medium text-white">Customised Institutional Partnerships</span>
                <span className="text-white/25" aria-hidden="true">
                  •
                </span>
                <span>School Education</span>
                <span className="text-white/25" aria-hidden="true">
                  •
                </span>
                <span>Higher Education</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-navy-dark shadow-elevated">
                <div className="aspect-[16/11] overflow-hidden bg-navy-light/30">
                  <ImageWithFallback
                    src={heroBanner?.image_url}
                    fallbackSrc={FALLBACK_MEDIA.homeHero.url}
                    alt={heroBanner?.alt_text || FALLBACK_MEDIA.homeHero.alt}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-5 py-3.5 bg-navy-dark/90 border-t border-white/10 flex items-center justify-between gap-3 text-xs text-slate-200">
                  <span className="font-medium">Human-led. AI-enabled. Outcome-driven.</span>
                  {/* <span className="text-teal font-semibold shrink-0">WINSTEPS v2.0</span> */}
                </div>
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

      {/* 3. Four Capabilities — Numbered Editorial Cards */}
      <section className="py-18 sm:py-24 bg-softgrey bg-editorial-grid border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Four Capabilities. One Strategic Partnership."
            />
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-sm font-semibold text-navy hover:border-teal-accessible hover:text-teal-accessible transition-colors shadow-subtle shrink-0"
            >
              <span>Explore Our Ecosystem</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delayMs={idx * 60}>
                  <Link
                    to={cap.href}
                    className="group h-full bg-white rounded-2xl border border-slate-200/90 p-7 flex flex-col justify-between shadow-subtle hover:shadow-card hover:border-teal-accessible transition-all duration-200 hover:-translate-y-0.5 relative overflow-hidden"
                  >
                    <span
                      className="absolute top-0 left-0 right-0 h-[3px] bg-teal-accessible scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-11 h-11 rounded-xl bg-teal-soft text-teal-accessible flex items-center justify-center group-hover:bg-navy group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                        </div>
                        <span className="font-heading text-xs font-extrabold tracking-widest text-slate-400 group-hover:text-teal-accessible transition-colors">
                          {cap.code}
                        </span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-navy group-hover:text-teal-accessible transition-colors leading-snug">
                        {cap.title}
                      </h3>
                      <p className="mt-3 text-sm text-charcoal/85 leading-relaxed">{cap.description}</p>
                    </div>
                    <div className="mt-7 pt-4 border-t border-slate-100 inline-flex items-center justify-between text-xs font-semibold text-teal-accessible">
                      <span>Explore capability</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. School Education vs Higher Education Asymmetric Split Showcase */}
      <section className="py-18 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Institutional Pathways"
              title="One Vision. Every Stage of Education."
            />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-accessible hover:text-navy transition-colors shrink-0"
            >
              <span>Discuss Your Institutional Priorities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* School Education Card (Light Editorial Contrast) */}
            <Reveal>
              <article className="h-full rounded-2xl border border-slate-200 bg-softgrey overflow-hidden flex flex-col shadow-subtle hover:shadow-card transition-shadow">
                <div className="aspect-[16/10] bg-white overflow-hidden border-b border-slate-200">
                  <ImageWithFallback
                    src={schoolCard.image_url}
                    fallbackSrc={FALLBACK_MEDIA.schoolEducation.url}
                    alt={schoolCard.alt_text || FALLBACK_MEDIA.schoolEducation.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-teal-accessible mb-4">
                      <School className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{schoolCard.metric_label || 'School Sector'}</span>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-navy">{schoolCard.title}</h3>
                    <p className="mt-3 text-sm sm:text-base text-charcoal/85 leading-[1.65]">
                      {schoolCard.summary}
                    </p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-slate-200">
                    <Link
                      to="/contact?requirement=learning"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal-accessible transition-colors"
                    >
                      <span>Discuss School Priorities</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Higher Education Card (Midnight Navy Authority Contrast) */}
            <Reveal delayMs={80}>
              <article className="h-full rounded-2xl border border-navy-light bg-navy text-white overflow-hidden flex flex-col shadow-card">
                <div className="aspect-[16/10] bg-navy-dark overflow-hidden border-b border-white/10">
                  <ImageWithFallback
                    src={higherEdCard.image_url}
                    fallbackSrc={FALLBACK_MEDIA.higherEducation.url}
                    alt={higherEdCard.alt_text || FALLBACK_MEDIA.higherEducation.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-wider text-teal mb-4">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{higherEdCard.metric_label || 'Higher Education Sector'}</span>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-white">{higherEdCard.title}</h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-200 leading-[1.65]">
                      {higherEdCard.summary}
                    </p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-white/10">
                    <Link
                      to="/contact?requirement=career"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-teal transition-colors"
                    >
                      <span>Discuss Higher Education Priorities</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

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
                  className="bg-white rounded-xl border border-slate-200/90 px-5 py-4 flex items-center gap-3.5 shadow-subtle hover:border-teal-accessible/60 transition-colors"
                >
                  <VerifiedSeal variant="teal" size="md" />
                  <span className="text-sm sm:text-[0.9375rem] font-semibold text-navy">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-10 shadow-subtle">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="max-w-3xl space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible">
                    <VerifiedSeal variant="navy" size="sm" />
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
                    <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible">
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
                        className="rounded-xl bg-softgrey border border-slate-200 p-6 flex flex-col justify-between border-t-2 border-t-teal-accessible"
                      >
                        <div>
                          <p className="font-heading text-3xl font-extrabold text-navy tracking-tight">
                            {card.metric_label || card.title}
                          </p>
                          <p className="text-sm font-semibold text-teal-accessible mt-1.5">{card.title}</p>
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

      {/* 6. Transformation in Action (Dynamic Case Studies / Posters) */}
      {caseStudies.length > 0 && (
        <section className="py-18 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Initiatives & Case Perspectives"
              title="Transformation in Action"
              subtitle="Explore how structured educational initiatives can connect institutional requirements with practical implementation, learner participation and documented progress."
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
              {caseStudies.map((study, idx) => {
                const studyFallback = getCaseStudyFallback(study.title, study.metric_label, idx);
                return (
                <Reveal key={study.id} delayMs={idx * 60}>
                  <article className="h-full rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col sm:flex-row shadow-subtle hover:shadow-card hover:border-slate-300 transition-all duration-200">
                    <div className="aspect-[16/10] sm:aspect-auto sm:w-48 shrink-0 bg-softgrey overflow-hidden border-b sm:border-b-0 sm:border-r border-slate-200">
                      <ImageWithFallback
                        src={study.image_url}
                        fallbackSrc={studyFallback.url}
                        alt={study.alt_text || studyFallback.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                      <div>
                        {study.metric_label && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-teal-soft text-[11px] font-semibold uppercase tracking-wider text-teal-accessible mb-2.5">
                            {study.metric_label}
                          </span>
                        )}
                        <h3 className="font-heading text-lg font-bold text-navy leading-snug">
                          {study.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-charcoal/85 leading-[1.65]">{study.summary}</p>
                      </div>
                      {study.attribution && (
                        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-charcoal/70">
                          <VerifiedSeal variant="navy" size="sm" />
                          <span>{study.attribution}</span>
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. WINSTEPS IMPACT Preview */}
      <section className="py-18 sm:py-24 bg-navy bg-institutional-grid text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <SectionHeading
                eyebrow="WINSTEPS IMPACT"
                title="Strategic Design. Structured Delivery. Measurable Progress."
                subtitle="A continuous improvement methodology connects institutional discovery with purposeful design, implementation and evaluation."
                dark
              />
              <div className="pt-2">
                <Link
                  to="/ecosystem#impact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-teal-accessible text-white text-sm font-semibold hover:bg-teal transition-colors shadow-subtle"
                >
                  <span>Discover the IMPACT Framework</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {IMPACT_PREVIEW_STEPS.map((step, idx) => (
                  <div
                    key={step}
                    className="rounded-xl bg-white/[0.07] border border-white/15 px-5 py-5 flex flex-col justify-between hover:bg-white/[0.12] transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-xs font-bold text-teal">0{idx + 1}</span>
                      <span className="font-heading text-xs font-extrabold text-white/40">
                        {step.charAt(0)}
                      </span>
                    </div>
                    <span className="font-heading text-base sm:text-lg font-bold text-white mt-3">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-300 tracking-wide">
                Identify → Map → Plan → Activate → Capture → Transform
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Final Discovery Session CTA */}
      <section className="py-18 sm:py-24 bg-softgrey border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <SectionHeading
              eyebrow={discoveryBanner?.eyebrow || 'Institutional Discovery'}
              title={discoveryBanner?.title || 'Shape the Next Chapter of Your Institution.'}
              subtitle={
                discoveryBanner?.subtitle ||
                'A focused discovery session can help identify development priorities, suitable partnership models and practical next steps for the academic year ahead.'
              }
              align="center"
            />
            <div className="mt-9">
              <Link
                to={discoveryBanner?.cta_link || '/contact'}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-navy text-white font-semibold text-sm sm:text-base hover:bg-teal-accessible transition-colors shadow-card group"
              >
                <span>{discoveryBanner?.cta_label || 'Request an Institutional Discovery Session'}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-teal group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronRight,
  Cpu,
  LucideIcon,
  TrendingUp,
} from 'lucide-react';
import { VerifiedSeal } from '../common/VerifiedSeal';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { FALLBACK_MEDIA } from '../../config/fallbackMedia';

export type PillarId = 'learning' | 'career' | 'digital' | 'growth';

interface PillarCardData {
  title: string;
  description: string;
  imageUrl: string;
  fallbackSvg: string;
  imageAlt: string;
  imagePosition?: string;
}

interface PillarData {
  id: PillarId;
  code: string;
  tabLabel: string;
  eyebrow: string;
  heading: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  icon: LucideIcon;
  outcomes: string;
  disclaimer?: string;
  cards: PillarCardData[];
}

export const ECOSYSTEM_PILLARS: PillarData[] = [
  {
    id: 'learning',
    code: '01',
    tabLabel: 'Learning & Future Skills',
    eyebrow: 'Pillar 01 — Learning & Future Skills',
    heading: 'Developing Capabilities for a Changing World.',
    summary:
      'Academic knowledge gains relevance when learners can apply it confidently in unfamiliar situations. Customised experiences connect foundational skills with practical challenges and emerging technologies.',
    ctaLabel: 'Discuss Learning & Future Skills',
    ctaHref: '/contact?requirement=learning',
    icon: BookOpen,
    outcomes:
      'Stronger practical competencies, greater confidence in applying knowledge, enhanced educator capabilities and a culture of innovation.',
    cards: [
      {
        title: 'Future Skills & Emerging Technologies',
        description:
          'Age-appropriate AI literacy, digital fluency, communication, critical thinking, leadership and emerging technology competencies aligned with educational needs.',
        imageUrl: FALLBACK_MEDIA.higherEducation.url,
        fallbackSvg: '/assets/images/higher-education.svg',
        imageAlt: FALLBACK_MEDIA.higherEducation.alt,
        imagePosition: 'object-top',
      },
      {
        title: 'Applied Learning & Innovation',
        description:
          'Project-based learning, simulations, design thinking, collaborative challenges, hackathons and interdisciplinary problem-solving connect academic concepts with practical application. Activities are adapted to age, discipline and institutional context.',
        imageUrl: FALLBACK_MEDIA.caseHackathon.url,
        fallbackSvg: '/assets/images/case-hackathon.svg',
        imageAlt: FALLBACK_MEDIA.caseHackathon.alt,
        imagePosition: 'object-top',
      },
      {
        title: 'Educator & Faculty Development',
        description:
          'Professional learning focused on contemporary pedagogy, responsible AI use, digital teaching practices, learner engagement and effective assessment.',
        imageUrl: FALLBACK_MEDIA.caseFdp.url,
        fallbackSvg: '/assets/images/case-fdp.svg',
        imageAlt: FALLBACK_MEDIA.caseFdp.alt,
        imagePosition: 'object-top',
      },
    ],
  },
  {
    id: 'career',
    code: '02',
    tabLabel: 'Career & Industry',
    eyebrow: 'Pillar 02 — Career & Industry Connect',
    heading: 'Connecting Potential with Opportunity.',
    summary:
      'Informed educational choices, professional preparedness and meaningful exposure to industry support successful learner progression. Structured pathways connect individual aspirations with academic and professional opportunities.',
    ctaLabel: 'Discuss Career & Industry Connect',
    ctaHref: '/contact?requirement=career',
    icon: Briefcase,
    outcomes:
      'Greater clarity in career pathways, stronger workplace preparedness, improved industry-academia connectivity and better visibility into career readiness.',
    disclaimer:
      'Internship and employment opportunities depend on availability, eligibility and independent employer selection. Training participation does not guarantee selection or require purchase to access recruitment opportunities.',
    cards: [
      {
        title: 'Career Guidance & Employability',
        description:
          'Career exploration, interest-based guidance, academic pathway awareness, professional communication, workplace competencies and interview readiness tailored to learner needs.',
        imageUrl: FALLBACK_MEDIA.caseEmployability.url,
        fallbackSvg: '/assets/images/case-employability.svg',
        imageAlt: FALLBACK_MEDIA.caseEmployability.alt,
        imagePosition: 'object-top',
      },
      {
        title: 'Internships & Industry Engagement',
        description:
          'Age-appropriate industry awareness, mentorship, industry-led projects and preparation for internships. Eligible higher education learners may access employer opportunities through separately coordinated industry partnerships.',
        imageUrl: FALLBACK_MEDIA.caseCommunication.url,
        fallbackSvg: '/assets/images/case-communication.svg',
        imageAlt: FALLBACK_MEDIA.caseCommunication.alt,
        imagePosition: 'object-top',
      },
      {
        title: 'Campus Placement Enablement',
        description:
          'Competency development, recruitment readiness, institutional placement planning and progress insights support higher education career objectives. Employer-side internship sourcing and campus recruitment may be coordinated through RK INFOWORK under separate arrangements.',
        imageUrl: FALLBACK_MEDIA.contactHero.url,
        fallbackSvg: '/assets/images/company-governance.svg',
        imageAlt: FALLBACK_MEDIA.contactHero.alt,
        imagePosition: 'object-top',
      },
    ],
  },
  {
    id: 'digital',
    code: '03',
    tabLabel: 'Digital Intelligence',
    eyebrow: 'Pillar 03 — Digital Learning & Intelligence',
    heading: 'Turning Educational Information into Meaningful Insights.',
    summary:
      'Accessible resources, structured assessments and relevant learning records can support informed institutional decisions. Responsible technology integration complements educator expertise rather than replacing it.',
    ctaLabel: 'Discuss Digital Learning & Intelligence',
    ctaHref: '/contact?requirement=digital',
    icon: Cpu,
    outcomes:
      'Earlier identification of competency gaps, greater visibility into learner development, more informed interventions and transparent programme evaluation.',
    cards: [
      {
        title: 'AI-Enabled Learning Systems',
        description:
          'Relevant digital tools, AI-assisted learning experiences and personalised support selected according to educational objectives, age suitability and appropriate human oversight.',
        imageUrl: FALLBACK_MEDIA.ecosystemHero.url,
        fallbackSvg: '/assets/images/ecosystem-architecture.svg',
        imageAlt: FALLBACK_MEDIA.ecosystemHero.alt,
        imagePosition: 'object-top',
      },
      {
        title: 'Assessment & Competency Profiling',
        description:
          'Diagnostic, formative and outcome-based assessments designed to identify strengths, development requirements and competency progression. Assessment methods and rubrics are agreed before delivery.',
        imageUrl:
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        fallbackSvg: '/assets/images/ecosystem-architecture.svg',
        imageAlt: 'Laptop displaying diagnostic assessment metrics and structured competency profiling charts',
        imagePosition: 'object-center',
      },
      {
        title: 'Progress & Performance Analytics',
        description:
          'Organised learning records, cohort-level insights and development reports support programme evaluation and academic planning. Reporting scope depends on available data and agreed delivery arrangements.',
        imageUrl:
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        fallbackSvg: '/assets/images/ecosystem-architecture.svg',
        imageAlt: 'Cohort progress charts and institutional performance analytics dashboard displayed on screen',
        imagePosition: 'object-center',
      },
    ],
  },
  {
    id: 'growth',
    code: '04',
    tabLabel: 'Institutional Growth',
    eyebrow: 'Pillar 04 — Institutional Growth & Innovation',
    heading: 'Strengthening Institutional Relevance and Strategic Development.',
    summary:
      'Long-term institutional success requires a balance of academic innovation, stakeholder confidence and strategic development. Purposeful initiatives can help institutions respond to changing educational expectations.',
    ctaLabel: 'Discuss Institutional Growth & Innovation',
    ctaHref: '/contact?requirement=growth',
    icon: TrendingUp,
    outcomes:
      'Stronger stakeholder engagement, relevant academic enrichment, clearer strategic priorities and a foundation for continuous institutional improvement.',
    cards: [
      {
        title: 'Institutional Branding & Outreach',
        description:
          'Strategic positioning, stakeholder communication, parent engagement and responsible admission outreach aligned with institutional identity. Specialist digital marketing execution may be supported by RK INFOWORK where separately agreed.',
        imageUrl:
          'https://images.unsplash.com/photo-1758270704080-e3556e6794a7?auto=format&fit=crop&w=1200&q=80',
        fallbackSvg: '/assets/images/company-governance.svg',
        imageAlt: 'Faculty leader engaging stakeholders and learners inside a contemporary university lecture hall',
        imagePosition: 'object-top',
      },
      {
        title: 'Academic Enrichment & Strategy',
        description:
          'Customised enrichment initiatives, academic innovation and development planning aligned with institutional priorities and existing curricula.',
        imageUrl: FALLBACK_MEDIA.schoolEducation.url,
        fallbackSvg: '/assets/images/school-education.svg',
        imageAlt: FALLBACK_MEDIA.schoolEducation.alt,
        imagePosition: 'object-top',
      },
      {
        title: 'Strategic Partnerships',
        description:
          'Collaborative development models connecting educational expertise, industry perspectives and technology capabilities. Annual partnerships and proposed Centres of Excellence provide a structure for sustained institutional development.',
        imageUrl: FALLBACK_MEDIA.homeHero.url,
        fallbackSvg: '/assets/images/hero-institution.svg',
        imageAlt: FALLBACK_MEDIA.homeHero.alt,
        imagePosition: 'object-top',
      },
    ],
  },
];

interface EcosystemPillarsShowcaseProps {
  activePillarId: PillarId;
  onSelectPillar: (id: PillarId) => void;
}

export function EcosystemPillarsShowcase({
  activePillarId,
  onSelectPillar,
}: EcosystemPillarsShowcaseProps) {
  const activePillar =
    ECOSYSTEM_PILLARS.find((p) => p.id === activePillarId) || ECOSYSTEM_PILLARS[0];
  const ActiveIcon = activePillar.icon;

  // Keep hash URL anchors (#learning, #career, #digital, #growth) synced if opened directly
  useEffect(() => {
    const syncHash = () => {
      const h = window.location.hash.replace('#', '') as PillarId;
      if (ECOSYSTEM_PILLARS.some((p) => p.id === h)) {
        onSelectPillar(h);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [onSelectPillar]);

  return (
    <section
      id="ecosystem-pillars"
      aria-label="Four Capability Pillars"
      className="relative py-14 sm:py-18 lg:py-22 bg-white border-b border-slate-200/80 scroll-mt-40 [overflow-x:clip]"
    >
      {/* Lightweight anchor targets preserving deep-link IDs (#learning, #career, #digital, #growth) */}
      <span id="learning" className="absolute -top-32 left-0 w-px h-px pointer-events-none" aria-hidden="true" />
      <span id="career" className="absolute -top-32 left-0 w-px h-px pointer-events-none" aria-hidden="true" />
      <span id="digital" className="absolute -top-32 left-0 w-px h-px pointer-events-none" aria-hidden="true" />
      <span id="growth" className="absolute -top-32 left-0 w-px h-px pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
          {/* Left Selector Panel — 4 Pillars Only */}
          <aside className="w-full lg:w-80 lg:shrink-0 lg:sticky lg:top-[140px] lg:self-start">
            <div
              role="tablist"
              aria-label="Ecosystem Pillars"
              aria-orientation="vertical"
              className="no-scrollbar flex flex-row lg:flex-col gap-2.5 lg:gap-0 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 lg:rounded-2xl lg:border lg:border-slate-200 lg:bg-white lg:divide-y lg:divide-slate-200/80 lg:shadow-[0_10px_28px_-18px_rgba(16,38,62,0.14)]"
            >
              {ECOSYSTEM_PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillar.id;
                const Icon = pillar.icon;

                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    id={`tab-${pillar.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${pillar.id}`}
                    onClick={() => onSelectPillar(pillar.id)}
                    className={`group shrink-0 lg:shrink flex items-center justify-between gap-3 px-4 py-3.5 lg:px-5 lg:py-4 text-left transition-all duration-200 rounded-xl lg:rounded-none border lg:border-0 ${
                      isActive
                        ? 'text-white border-transparent shadow-[0_10px_24px_-8px_rgba(4,46,168,0.45)]'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-[#032380]/[0.05] hover:text-[#032380]'
                    }`}
                    style={
                      isActive
                        ? {
                            background:
                              'linear-gradient(135deg, #032380 0%, #042ea8 60%, #0645ff 100%)',
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-white/15 text-white'
                            : 'bg-[#042ea8]/[0.07] text-[#042ea8] group-hover:bg-[#032380]/10 group-hover:text-[#032380]'
                        }`}
                      >
                        <Icon className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-[0.16em] leading-tight ${
                            isActive ? 'text-white/80' : 'text-[#042ea8]'
                          }`}
                        >
                          {pillar.code}
                        </span>
                        <span className="block font-heading text-sm font-semibold whitespace-nowrap lg:whitespace-normal leading-snug">
                          {pillar.tabLabel}
                        </span>
                      </div>
                    </div>

                    <ChevronRight
                      className={`hidden lg:block w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isActive
                          ? 'text-white translate-x-0.5'
                          : 'text-slate-400 group-hover:text-[#032380] group-hover:translate-x-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Panel — Active Pillar Summary + 3-Card Image Grid + Outcomes */}
          <div
            key={activePillar.id}
            id={`panel-${activePillar.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activePillar.id}`}
            className="flex-1 min-w-0 space-y-8 pillar-panel-fade"
          >
            {/* Active Pillar Heading & CTA */}
            <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 pb-6 border-b border-slate-200/80">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#042ea8] mb-2">
                  <ActiveIcon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>{activePillar.eyebrow}</span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10263E] tracking-tight leading-[1.15]">
                  {activePillar.heading}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-[1.68]">
                  {activePillar.summary}
                </p>
              </div>
              <Link
                to={activePillar.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#042ea8] text-white text-sm font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-colors shrink-0 shadow-[0_6px_18px_-6px_rgba(4,46,168,0.4)]"
              >
                <span>{activePillar.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Responsive Cards Grid — Image Above Exact Existing Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
              {activePillar.cards.map((card) => (
                <article
                  key={card.title}
                  className="group flex flex-col bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-[0_14px_34px_-18px_rgba(4,46,168,0.22)] hover:border-[#042ea8]/25 transition-all duration-200"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={card.imageUrl}
                      fallbackSrc={card.fallbackSvg}
                      alt={card.imageAlt}
                      className={`w-full h-full object-cover ${card.imagePosition || 'object-top'} transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                  </div>

                  <div className="flex flex-col flex-1 p-5 sm:p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#042ea8] mb-2">
                      {activePillar.code} · {activePillar.tabLabel}
                    </p>
                    <h3 className="font-heading text-lg font-bold text-[#10263E] leading-snug group-hover:text-[#042ea8] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                      {card.description}
                    </p>

                    <div className="pt-5 mt-5 border-t border-slate-100">
                      <Link
                        to={activePillar.ctaHref}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-[#042ea8] hover:bg-[#042ea8] hover:border-[#042ea8] hover:text-white active:bg-[#032380] transition-colors duration-200"
                      >
                        <span>{activePillar.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Intended Outcomes (Preserved Verbatim) */}
            <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 px-6 py-5 space-y-3">
              <div className="flex items-start gap-3.5">
                <VerifiedSeal variant="teal" size="md" className="mt-0.5" />
                <div>
                  <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#10263E]">
                    Intended Outcomes
                  </h3>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                    {activePillar.outcomes}
                  </p>
                </div>
              </div>
              {activePillar.disclaimer && (
                <p className="text-xs text-slate-600 pt-3 border-t border-slate-200/70">
                  {activePillar.disclaimer}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

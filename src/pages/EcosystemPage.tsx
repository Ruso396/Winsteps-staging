import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Cpu,
  TrendingUp,
  Layers,
  AlertTriangle,
} from 'lucide-react';
import { PublicLayout } from '../components/layout/PublicLayout';
import { SeoHead } from '../components/common/SeoHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { VerifiedSeal } from '../components/common/VerifiedSeal';
import { Reveal } from '../components/common/Reveal';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { ImpactDiagram } from '../components/diagrams/ImpactDiagram';
import { AnnualRoadmap } from '../components/diagrams/AnnualRoadmap';
import { IntelligenceMockup } from '../components/diagrams/IntelligenceMockup';
import { FALLBACK_MEDIA } from '../config/fallbackMedia';
import { publicApi } from '../services/api';
import { EcosystemContentResponse, SiteSettings } from '../types';

const PROPOSED_CENTRES = [
  {
    name: 'AI & Future Skills Centre',
    detail: 'Responsible AI literacy, digital fluency and emerging technologies.',
  },
  {
    name: 'Career Excellence Centre',
    detail: 'Employability, professional competencies and career readiness.',
  },
  {
    name: 'Educator Excellence Centre',
    detail: 'Faculty development, digital pedagogy and responsible AI adoption.',
  },
  {
    name: 'Innovation & Applied Learning Centre',
    detail: 'Projects, simulations, problem-solving and entrepreneurship.',
  },
];

const ECOSYSTEM_NAV_LINKS = [
  { href: '#learning', label: '01 Learning & Future Skills' },
  { href: '#career', label: '02 Career & Industry' },
  { href: '#digital', label: '03 Digital Intelligence' },
  { href: '#growth', label: '04 Institutional Growth' },
  { href: '#impact', label: 'WINSTEPS IMPACT' },
  { href: '#partnerships', label: 'Partnership Models' },
  { href: '#intelligence', label: 'Technology Vision' },
];

export function EcosystemPage() {
  const [data, setData] = useState<EcosystemContentResponse | null>(null);
  const [settings, setSettings] = useState<SiteSettings | undefined>(undefined);
  const [activeSection, setActiveSection] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const matched = ECOSYSTEM_NAV_LINKS.find((link) => link.href === window.location.hash);
      if (matched) return matched.href;
    }
    return ECOSYSTEM_NAV_LINKS[0].href;
  });

  useEffect(() => {
    let mounted = true;
    publicApi
      .getEcosystemContent()
      .then((res) => {
        if (!mounted) return;
        setData(res);
        setSettings(res.settings);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const ids = ECOSYSTEM_NAV_LINKS.map((link) => link.href.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-180px 0px -55% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const heroBanner = data?.banners.find((b) => b.section_key === 'hero');

  return (
    <PublicLayout settingsOverride={settings}>
      <SeoHead
        title="Institutional Education Solutions & WINSTEPS IMPACT"
        description="Explore the four WINSTEPS capability pillars, the WINSTEPS IMPACT methodology, proposed Centres of Excellence, annual partnership models and WINSTEPS Intelligence."
        canonicalPath="/ecosystem"
      />

      {/* Hero */}
      <section className="bg-navy bg-institutional-grid text-white pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24 scroll-mt-24 md:scroll-mt-[120px] border-b border-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
                <VerifiedSeal variant="onDark" size="sm" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-slate-100">
                  {heroBanner?.eyebrow || 'OUR ECOSYSTEM'}
                </p>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white leading-[1.12] tracking-[-0.025em]">
                {heroBanner?.title || 'An Integrated Ecosystem for Institutional Success.'}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-[1.65] max-w-2xl">
                {heroBanner?.subtitle ||
                  'A connected architecture of educational capabilities, industry opportunities, digital intelligence and strategic development, designed around evolving institutional priorities.'}
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-teal-accessible text-white font-semibold hover:bg-teal transition-colors shadow-elevated"
                >
                  <span>{heroBanner?.cta_label || 'Explore a Strategic Partnership'}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-navy-dark shadow-elevated ring-1 ring-white/5">
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-dark">
                  <ImageWithFallback
                    src={heroBanner?.image_url}
                    fallbackSrc={FALLBACK_MEDIA.ecosystemHero.url}
                    alt={heroBanner?.alt_text || FALLBACK_MEDIA.ecosystemHero.alt}
                    loading="eager"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-navy/55 via-navy/15 to-teal/20"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-navigation anchors */}
      <nav
        className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-16 sm:top-[76px] md:top-[113px] z-30 shadow-subtle"
        aria-label="Ecosystem section links"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex items-center gap-1 sm:gap-2 overflow-x-auto scroll-smooth text-xs sm:text-sm font-medium">
            {ECOSYSTEM_NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveSection(link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-3.5 whitespace-nowrap transition-colors shrink-0 ${
                    isActive
                      ? 'text-navy font-semibold'
                      : 'text-charcoal/80 hover:text-teal-accessible'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-3 right-3 bottom-0 h-[2px] rounded-full bg-teal transition-all duration-200 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Pillar 1: Learning & Future Skills */}
      <section id="learning" className="py-18 sm:py-24 bg-white scroll-mt-36 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible mb-2.5">
                <BookOpen className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Pillar 01 — Learning &amp; Future Skills</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Developing Capabilities for a Changing World.
              </h2>
              <p className="mt-3 text-base text-charcoal/85 leading-[1.65]">
                Academic knowledge gains relevance when learners can apply it confidently in unfamiliar
                situations. Customised experiences connect foundational skills with practical challenges and
                emerging technologies.
              </p>
            </div>
            <Link
              to="/contact?requirement=learning"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-teal-accessible transition-colors shrink-0 shadow-subtle"
            >
              <span>Discuss Learning &amp; Future Skills</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-softgrey border border-slate-200 p-7">
              <h3 className="font-heading text-lg font-bold text-navy">
                Future Skills &amp; Emerging Technologies
              </h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Age-appropriate AI literacy, digital fluency, communication, critical thinking, leadership and
                emerging technology competencies aligned with educational needs.
              </p>
            </div>
            <div className="rounded-2xl bg-softgrey border border-slate-200 p-7">
              <h3 className="font-heading text-lg font-bold text-navy">Applied Learning &amp; Innovation</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Project-based learning, simulations, design thinking, collaborative challenges, hackathons and
                interdisciplinary problem-solving connect academic concepts with practical application.
                Activities are adapted to age, discipline and institutional context.
              </p>
            </div>
            <div className="rounded-2xl bg-softgrey border border-slate-200 p-7">
              <h3 className="font-heading text-lg font-bold text-navy">Educator &amp; Faculty Development</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Professional learning focused on contemporary pedagogy, responsible AI use, digital teaching
                practices, learner engagement and effective assessment.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-teal-tint border border-teal-accessible/20 px-6 py-5 flex items-start gap-3.5">
            <VerifiedSeal variant="teal" size="md" className="mt-0.5" />
            <div>
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-navy">
                Intended Outcomes
              </h3>
              <p className="mt-1 text-sm text-charcoal/90 leading-relaxed">
                Stronger practical competencies, greater confidence in applying knowledge, enhanced educator
                capabilities and a culture of innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 2: Career & Industry Connect */}
      <section id="career" className="py-18 sm:py-24 bg-softgrey scroll-mt-36 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible mb-2.5">
                <Briefcase className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Pillar 02 — Career &amp; Industry Connect</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Connecting Potential with Opportunity.
              </h2>
              <p className="mt-3 text-base text-charcoal/85 leading-[1.65]">
                Informed educational choices, professional preparedness and meaningful exposure to industry
                support successful learner progression. Structured pathways connect individual aspirations with
                academic and professional opportunities.
              </p>
            </div>
            <Link
              to="/contact?requirement=career"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-teal-accessible transition-colors shrink-0 shadow-subtle"
            >
              <span>Discuss Career &amp; Industry Connect</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <h3 className="font-heading text-lg font-bold text-navy">Career Guidance &amp; Employability</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Career exploration, interest-based guidance, academic pathway awareness, professional
                communication, workplace competencies and interview readiness tailored to learner needs.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <h3 className="font-heading text-lg font-bold text-navy">Internships &amp; Industry Engagement</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Age-appropriate industry awareness, mentorship, industry-led projects and preparation for
                internships. Eligible higher education learners may access employer opportunities through
                separately coordinated industry partnerships.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <h3 className="font-heading text-lg font-bold text-navy">Campus Placement Enablement</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Competency development, recruitment readiness, institutional placement planning and progress
                insights support higher education career objectives. Employer-side internship sourcing and
                campus recruitment may be coordinated through RK INFOWORK under separate arrangements.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 px-6 py-5 space-y-3 shadow-subtle">
            <div className="flex items-start gap-3.5">
              <VerifiedSeal variant="teal" size="md" className="mt-0.5" />
              <div>
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-navy">
                  Intended Outcomes
                </h3>
                <p className="mt-1 text-sm text-charcoal/90 leading-relaxed">
                  Greater clarity in career pathways, stronger workplace preparedness, improved
                  industry-academia connectivity and better visibility into career readiness.
                </p>
              </div>
            </div>
            <p className="text-xs text-charcoal/75 pt-3 border-t border-slate-100">
              Internship and employment opportunities depend on availability, eligibility and independent
              employer selection. Training participation does not guarantee selection or require purchase to
              access recruitment opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Pillar 3: Digital Learning & Intelligence */}
      <section id="digital" className="py-18 sm:py-24 bg-white scroll-mt-36 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible mb-2.5">
                <Cpu className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Pillar 03 — Digital Learning &amp; Intelligence</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Turning Educational Information into Meaningful Insights.
              </h2>
              <p className="mt-3 text-base text-charcoal/85 leading-[1.65]">
                Accessible resources, structured assessments and relevant learning records can support informed
                institutional decisions. Responsible technology integration complements educator expertise rather
                than replacing it.
              </p>
            </div>
            <Link
              to="/contact?requirement=digital"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-teal-accessible transition-colors shrink-0 shadow-subtle"
            >
              <span>Discuss Digital Learning &amp; Intelligence</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-softgrey border border-slate-200 p-7">
              <h3 className="font-heading text-lg font-bold text-navy">AI-Enabled Learning Systems</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Relevant digital tools, AI-assisted learning experiences and personalised support selected
                according to educational objectives, age suitability and appropriate human oversight.
              </p>
            </div>
            <div className="rounded-2xl bg-softgrey border border-slate-200 p-7">
              <h3 className="font-heading text-lg font-bold text-navy">Assessment &amp; Competency Profiling</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Diagnostic, formative and outcome-based assessments designed to identify strengths,
                development requirements and competency progression. Assessment methods and rubrics are agreed
                before delivery.
              </p>
            </div>
            <div className="rounded-2xl bg-softgrey border border-slate-200 p-7">
              <h3 className="font-heading text-lg font-bold text-navy">Progress &amp; Performance Analytics</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Organised learning records, cohort-level insights and development reports support programme
                evaluation and academic planning. Reporting scope depends on available data and agreed delivery
                arrangements.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-teal-tint border border-teal-accessible/20 px-6 py-5 flex items-start gap-3.5">
            <VerifiedSeal variant="teal" size="md" className="mt-0.5" />
            <div>
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-navy">
                Intended Outcomes
              </h3>
              <p className="mt-1 text-sm text-charcoal/90 leading-relaxed">
                Earlier identification of competency gaps, greater visibility into learner development, more
                informed interventions and transparent programme evaluation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 4: Institutional Growth & Innovation */}
      <section id="growth" className="py-18 sm:py-24 bg-softgrey scroll-mt-36 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible mb-2.5">
                <TrendingUp className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Pillar 04 — Institutional Growth &amp; Innovation</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                Strengthening Institutional Relevance and Strategic Development.
              </h2>
              <p className="mt-3 text-base text-charcoal/85 leading-[1.65]">
                Long-term institutional success requires a balance of academic innovation, stakeholder
                confidence and strategic development. Purposeful initiatives can help institutions respond to
                changing educational expectations.
              </p>
            </div>
            <Link
              to="/contact?requirement=growth"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-teal-accessible transition-colors shrink-0 shadow-subtle"
            >
              <span>Discuss Institutional Growth &amp; Innovation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <h3 className="font-heading text-lg font-bold text-navy">Institutional Branding &amp; Outreach</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Strategic positioning, stakeholder communication, parent engagement and responsible admission
                outreach aligned with institutional identity. Specialist digital marketing execution may be
                supported by RK INFOWORK where separately agreed.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <h3 className="font-heading text-lg font-bold text-navy">Academic Enrichment &amp; Strategy</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Customised enrichment initiatives, academic innovation and development planning aligned with
                institutional priorities and existing curricula.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <h3 className="font-heading text-lg font-bold text-navy">Strategic Partnerships</h3>
              <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">
                Collaborative development models connecting educational expertise, industry perspectives and
                technology capabilities. Annual partnerships and proposed Centres of Excellence provide a
                structure for sustained institutional development.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 px-6 py-5 flex items-start gap-3.5 shadow-subtle">
            <VerifiedSeal variant="teal" size="md" className="mt-0.5" />
            <div>
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-navy">
                Intended Outcomes
              </h3>
              <p className="mt-1 text-sm text-charcoal/90 leading-relaxed">
                Stronger stakeholder engagement, relevant academic enrichment, clearer strategic priorities
                and a foundation for continuous institutional improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WINSTEPS IMPACT Framework */}
      <section id="impact" className="py-18 sm:py-24 bg-white scroll-mt-36 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="WINSTEPS IMPACT Framework"
            title="From Strategic Intent to Measurable Progress."
            subtitle="Strategic Design. Structured Delivery. Measurable Progress. The WINSTEPS IMPACT Framework connects institutional discovery, customised design, structured implementation and continuous evaluation. Each stage establishes a clear basis for the next."
          />

          <ImpactDiagram />

          <Reveal>
            <div className="rounded-2xl bg-softgrey border border-slate-200 p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-subtle">
              <div className="max-w-3xl space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible">
                  Evidence-informed. Human-led. AI-enabled. Outcome-driven.
                </p>
                <h3 className="font-heading text-xl font-bold text-navy">
                  Defined Objectives. Transparent Progress.
                </h3>
                <p className="text-sm sm:text-base text-charcoal/85 leading-[1.65]">
                  Evaluation may include competency rubrics, project outputs, educator feedback,
                  participation records, career readiness indicators and institutional review findings.
                  Baselines, targets and reporting frequency are agreed with each institution. Results depend
                  on context, participation and implementation conditions.
                </p>
              </div>
              <Link
                to="/contact?requirement=annual"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-teal-accessible text-white text-sm font-semibold hover:bg-navy transition-colors shrink-0 shadow-subtle"
              >
                <span>Explore a Customised Development Plan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Partnership Models & Proposed Centres of Excellence */}
      <section id="partnerships" className="py-18 sm:py-24 bg-softgrey scroll-mt-36 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Engagement Architecture"
            title="Partnerships That Build Lasting Capabilities."
            subtitle="Institutional priorities shape the scope, duration and evaluation of every engagement."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <Layers className="w-6 h-6 text-teal-accessible mb-4" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-navy">
                Strategic Institutional Partnerships
              </h3>
              <p className="mt-3 text-sm text-charcoal/85 leading-relaxed">
                Academic-year engagements integrating learner development, educator support, assessment and
                periodic leadership reviews. A jointly agreed roadmap can evolve as institutional priorities
                change.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <Layers className="w-6 h-6 text-teal-accessible mb-4" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-navy">Focused Development Initiatives</h3>
              <p className="mt-3 text-sm text-charcoal/85 leading-relaxed">
                Targeted interventions addressing specific competency gaps, faculty needs or academic
                enrichment priorities. Pilot engagements may establish a foundation for longer-term
                collaboration.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <Layers className="w-6 h-6 text-teal-accessible mb-4" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-navy">
                Innovation &amp; Excellence Partnerships
              </h3>
              <p className="mt-3 text-sm text-charcoal/85 leading-relaxed">
                Customised Centres of Excellence and innovation initiatives designed around institutional
                infrastructure, learner requirements and professional resources.
              </p>
            </div>
          </div>

          {/* Proposed Centres of Excellence */}
          <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-9 space-y-6 shadow-subtle">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible">
                  Proposed Engagement Models
                </p>
                <h3 className="font-heading text-2xl font-bold text-navy mt-1">
                  Proposed Centres of Excellence
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-950 border border-amber-200">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                <span>Proposed models only — scoped individually</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROPOSED_CENTRES.map((centre) => (
                <div
                  key={centre.name}
                  className="rounded-xl bg-softgrey border border-slate-200 p-5 flex flex-col justify-between"
                >
                  <div>
                    <VerifiedSeal variant="navy" size="md" className="mb-3.5" />
                    <h4 className="font-heading font-bold text-base text-navy">{centre.name}</h4>
                    <p className="mt-2 text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                      {centre.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-charcoal/75 pt-2 border-t border-slate-100">
              Proposed Centres of Excellence are customised engagement models rather than pre-built operational
              facilities. Infrastructure, staffing, safeguarding, commercial terms and renewal are scoped
              separately with each institution.
            </p>
          </div>

          {/* Annual Partnership Roadmap */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h3 className="font-heading text-2xl font-bold text-navy">
                  A Partnership That Evolves With Your Institution.
                </h3>
                <p className="mt-2 text-sm sm:text-base text-charcoal/85 max-w-3xl leading-relaxed">
                  Discovery and baseline assessment lead to a jointly agreed annual roadmap. Term-wise
                  delivery, periodic progress reviews and an end-of-year evaluation inform the next academic
                  year&apos;s priorities.
                </p>
              </div>
              <Link
                to="/contact?requirement=annual"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-teal-accessible transition-colors shrink-0 shadow-subtle"
              >
                <span>Explore an Annual Institutional Partnership</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <AnnualRoadmap />
          </div>
        </div>
      </section>

      {/* Technology Vision: WINSTEPS Intelligence */}
      <section id="intelligence" className="py-18 sm:py-24 bg-white scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible">
              Technology Vision — Concept Mockup
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-navy">
              WINSTEPS Intelligence
            </h2>
            <p className="font-heading text-lg font-semibold text-teal-accessible">
              Connecting Learning. Understanding Progress. Enabling Success.
            </p>
            <p className="text-base text-charcoal/85 leading-[1.65]">
              Human expertise meets intelligent technology. WINSTEPS Intelligence is a proposed digital
              platform intended to connect learning delivery, competency assessment and institutional insights
              within a coordinated environment.
            </p>
            <p className="text-base text-charcoal/85 leading-[1.65]">
              Planned capabilities include structured learning resources, assessment intelligence, learner
              profiles, educator dashboards, institutional analytics, career development insights and
              AI-assisted learning support.
            </p>
            <p className="text-sm text-charcoal/80 leading-relaxed">
              Future functionality will be shaped by institutional requirements, technical feasibility,
              privacy safeguards and responsible AI evaluation.
            </p>
          </div>

          <IntelligenceMockup />

          <div className="rounded-2xl bg-navy bg-institutional-grid text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-card">
            <div className="max-w-2xl">
              <h3 className="font-heading text-2xl font-bold text-white">
                Your Priorities. Our Partnership. Shared Progress.
              </h3>
              <p className="mt-2 text-slate-200 text-sm sm:text-base leading-relaxed">
                Explore how a customised development partnership can support your institution&apos;s current
                requirements and future ambitions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact?requirement=digital"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-teal-accessible text-white text-sm font-semibold hover:bg-teal transition-colors"
              >
                <span>Discuss Your Technology Readiness</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                <span>Partner With Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

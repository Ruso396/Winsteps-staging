import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
} from 'lucide-react';
import { PublicLayout } from '../components/layout/PublicLayout';
import { SeoHead } from '../components/common/SeoHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/common/Reveal';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { EditorialQuoteSplit } from '../components/common/EditorialQuoteSplit';
import { ImpactDiagram } from '../components/diagrams/ImpactDiagram';
import { AnnualRoadmap } from '../components/diagrams/AnnualRoadmap';
import { IntelligenceMockup } from '../components/diagrams/IntelligenceMockup';
import {
  EcosystemPillarsShowcase,
  PillarId,
} from '../components/ecosystem/EcosystemPillarsShowcase';
import { CentresStackedDeck } from '../components/ecosystem/CentresStackedDeck';
import { FALLBACK_MEDIA } from '../config/fallbackMedia';
import { publicApi } from '../services/api';
import { EcosystemContentResponse, SiteSettings } from '../types';

const PILLAR_IDS: PillarId[] = ['learning', 'career', 'digital', 'growth'];

export function EcosystemPage() {
  const [data, setData] = useState<EcosystemContentResponse | null>(null);
  const [settings, setSettings] = useState<SiteSettings | undefined>(undefined);
  const [activePillarId, setActivePillarId] = useState<PillarId>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const id = window.location.hash.slice(1) as PillarId;
      if (PILLAR_IDS.includes(id)) return id;
    }
    return 'learning';
  });

  useEffect(() => {
    let mounted = true;
    publicApi
      .getEcosystemContent()
      .then((res) => {
        if (!mounted || !res || !Array.isArray(res.banners)) return;
        setData(res);
        if (res.settings) setSettings(res.settings);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const heroBanner = Array.isArray(data?.banners)
    ? data.banners.find((b) => b.section_key === 'hero')
    : undefined;

  return (
    <PublicLayout settingsOverride={settings}>
      <SeoHead
        title="Institutional Education Solutions & WINSTEPS IMPACT"
        description="Explore the four WINSTEPS capability pillars, the WINSTEPS IMPACT methodology, proposed Centres of Excellence, annual partnership models and WINSTEPS Intelligence."
        canonicalPath="/ecosystem"
      />

      {/* Hero — Pure White 4-Image Editorial Arch Collage + Split Typography */}
      <section className="bg-white text-charcoal pt-[108px] pb-14 sm:pt-[124px] sm:pb-16 md:pt-[152px] lg:pt-[160px] lg:pb-20 scroll-mt-24 md:scroll-mt-[120px] border-b border-slate-200/80 [overflow-x:clip]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 4-Image Architectural Collage Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 items-end mb-10 sm:mb-12 lg:mb-14">
            {/* Image 1: Tall Arch-Top */}
            <div className="h-56 sm:h-72 lg:h-[340px] rounded-t-[140px] rounded-b-2xl overflow-hidden bg-slate-100 shadow-subtle">
              <ImageWithFallback
                src={heroBanner?.image_url}
                fallbackSrc={FALLBACK_MEDIA.ecosystemHero.url}
                alt={heroBanner?.alt_text || FALLBACK_MEDIA.ecosystemHero.alt}
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Image 2: Medium Rounded Rectangle */}
            <div className="h-48 sm:h-56 lg:h-[268px] rounded-2xl overflow-hidden bg-slate-100 shadow-subtle">
              <ImageWithFallback
                src={null}
                fallbackSrc={FALLBACK_MEDIA.caseCommunication.url}
                alt={FALLBACK_MEDIA.caseCommunication.alt}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Image 3: Tall Rounded Rectangle */}
            <div className="h-56 sm:h-72 lg:h-[356px] rounded-2xl overflow-hidden bg-slate-100 shadow-subtle">
              <ImageWithFallback
                src={null}
                fallbackSrc={FALLBACK_MEDIA.caseHackathon.url}
                alt={FALLBACK_MEDIA.caseHackathon.alt}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Image 4: Dome / Arch-Top */}
            <div className="h-48 sm:h-60 lg:h-[288px] rounded-t-[140px] rounded-b-2xl overflow-hidden bg-slate-100 shadow-subtle">
              <ImageWithFallback
                src={null}
                fallbackSrc={FALLBACK_MEDIA.caseEmployability.url}
                alt={FALLBACK_MEDIA.caseEmployability.alt}
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Below-the-Images Split Typography & CTA */}
          <div className="space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#042ea8]/20 shadow-subtle">
              <span className="w-2 h-2 rounded-full bg-[#042ea8]" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#042ea8]">
                {heroBanner?.eyebrow || 'OUR ECOSYSTEM'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold tracking-tight text-slate-950 leading-[1.05]">
                  {heroBanner?.title || 'An Integrated Ecosystem for Institutional Success.'}
                </h1>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <p className="text-base sm:text-lg text-slate-600 leading-[1.68]">
                  {heroBanner?.subtitle ||
                    'A connected architecture of educational capabilities, industry opportunities, digital intelligence and strategic development, designed around evolving institutional priorities.'}
                </p>
                <div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#042ea8] text-white text-sm sm:text-base font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shadow-[0_4px_14px_rgba(4,46,168,0.28)] hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)] hover:-translate-y-0.5 group"
                  >
                    <span>{heroBanner?.cta_label || 'Explore a Strategic Partnership'}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Pillar Interactive Showcase — Left Selector Panel + Right Cards Grid */}
      <EcosystemPillarsShowcase
        activePillarId={activePillarId}
        onSelectPillar={setActivePillarId}
      />

      {/* WINSTEPS IMPACT Framework */}
      <section id="impact" className="py-18 sm:py-24 bg-white scroll-mt-48 border-b border-slate-200/80">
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
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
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
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#042ea8] text-white text-sm font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shrink-0 shadow-[0_4px_14px_rgba(4,46,168,0.28)] hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)]"
              >
                <span>Explore a Customised Development Plan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Partnership Models & Proposed Centres of Excellence */}
      <section id="partnerships" className="py-18 sm:py-24 bg-softgrey scroll-mt-48 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Engagement Architecture"
            title="Partnerships That Build Lasting Capabilities."
            subtitle="Institutional priorities shape the scope, duration and evaluation of every engagement."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <Layers className="w-6 h-6 text-brand mb-4" strokeWidth={1.75} aria-hidden="true" />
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
              <Layers className="w-6 h-6 text-brand mb-4" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-navy">Focused Development Initiatives</h3>
              <p className="mt-3 text-sm text-charcoal/85 leading-relaxed">
                Targeted interventions addressing specific competency gaps, faculty needs or academic
                enrichment priorities. Pilot engagements may establish a foundation for longer-term
                collaboration.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-subtle">
              <Layers className="w-6 h-6 text-brand mb-4" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-navy">
                Innovation &amp; Excellence Partnerships
              </h3>
              <p className="mt-3 text-sm text-charcoal/85 leading-relaxed">
                Customised Centres of Excellence and innovation initiatives designed around institutional
                infrastructure, learner requirements and professional resources.
              </p>
            </div>
          </div>

          {/* Proposed Centres of Excellence — Sticky Stacked Split-Card Deck */}
          <CentresStackedDeck />
        </div>
      </section>

      {/* Annual Partnership Roadmap — Full-Bleed Scroll-Driven Clock-Arc Stage */}
      <AnnualRoadmap />

      {/* Technology Vision: WINSTEPS Intelligence — Reusing Company "Trust & Governance" Quote-Split Pattern */}
      <section id="intelligence" className="pt-16 pb-6 sm:pt-24 sm:pb-8 bg-white scroll-mt-48 [overflow-x:clip]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-14">
          <div className="space-y-10 lg:space-y-12">
            <SectionHeading
              eyebrow="Technology Vision — Concept Mockup"
              title="WINSTEPS Intelligence"
            />

            <EditorialQuoteSplit
              imageSrc={FALLBACK_MEDIA.companyHero.url}
              imageFallbackSrc="/assets/images/ecosystem-architecture.svg"
              imageAlt={FALLBACK_MEDIA.companyHero.alt}
              paragraphs={[
                'Human expertise meets intelligent technology. WINSTEPS Intelligence is a proposed digital platform intended to connect learning delivery, competency assessment and institutional insights within a coordinated environment.',
                'Planned capabilities include structured learning resources, assessment intelligence, learner profiles, educator dashboards, institutional analytics, career development insights and AI-assisted learning support.',
                'Future functionality will be shaped by institutional requirements, technical feasibility, privacy safeguards and responsible AI evaluation.',
              ]}
              attributionIcon={<Cpu className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />}
              attributionTitle="Connecting Learning. Understanding Progress. Enabling Success."
            />
          </div>

          <IntelligenceMockup />
        </div>
      </section>

      {/* Final CTA — Matching Home & Company Centered Editorial CTA Band */}
      <section className="pt-16 pb-16 sm:pt-20 sm:pb-24 mb-4 sm:mb-0 bg-white border-0 text-center [overflow-x:clip]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 md:space-y-6">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight leading-[1.12]">
            Your Priorities. Our Partnership. Shared Progress.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Explore how a customised development partnership can support your institution&apos;s current
            requirements and future ambitions.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/contact?requirement=digital"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#042ea8] text-white text-sm sm:text-base font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shadow-[0_4px_14px_rgba(4,46,168,0.28)] hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)]"
            >
              <span>Discuss Your Technology Readiness</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#042ea8] text-white text-sm sm:text-base font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shadow-[0_4px_14px_rgba(4,46,168,0.28)] hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)]"
            >
              <span>Partner With Us</span>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

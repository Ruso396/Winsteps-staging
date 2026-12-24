import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PublicLayout } from '../components/layout/PublicLayout';
import { SeoHead } from '../components/common/SeoHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { VerifiedSeal } from '../components/common/VerifiedSeal';
import { Reveal } from '../components/common/Reveal';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { EditorialQuoteSplit } from '../components/common/EditorialQuoteSplit';
import { EcosystemNodesDiagram } from '../components/diagrams/EcosystemNodesDiagram';
import { AboutAmbientField } from '../components/company/AboutAmbientField';
import { PillarsDepthStage } from '../components/company/PillarsDepthStage';
import { FALLBACK_MEDIA } from '../config/fallbackMedia';
import { publicApi } from '../services/api';
import { CompanyContentResponse, SiteSettings } from '../types';

const CORPORATE_VALUES = [
  {
    code: '01',
    name: 'Integrity',
    description: 'Ethical conduct and transparent communication.',
  },
  {
    code: '02',
    name: 'Innovation',
    description: 'Relevant, responsible educational advancement.',
  },
  {
    code: '03',
    name: 'Excellence',
    description: 'Professional delivery and quality standards.',
  },
  {
    code: '04',
    name: 'Collaboration',
    description: 'Purposeful institutional and industry relationships.',
  },
  {
    code: '05',
    name: 'Accountability',
    description: 'Clear responsibilities and evidence-informed evaluation.',
  },
];

export function CompanyPage() {
  const [data, setData] = useState<CompanyContentResponse | null>(null);
  const [settings, setSettings] = useState<SiteSettings | undefined>(undefined);

  useEffect(() => {
    let mounted = true;
    publicApi
      .getCompanyContent()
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
  const leadership = Array.isArray(data?.leadership) ? data.leadership : [];

  return (
    <PublicLayout settingsOverride={settings}>
      <SeoHead
        title="About WINSTEPS | Your Institutional Success Partner"
        description="WINSTEPS is an education and technology initiative focused on customised institutional development, responsible AI governance and partnership-led academic delivery."
        canonicalPath="/company"
      />

      {/* Hero — Pure White Editorial Asymmetric Layout + Subtle Three.js Ambient Field */}
      <section className="relative bg-white text-slate-950 pt-[116px] pb-16 sm:pt-[136px] sm:pb-20 md:pt-[172px] lg:pt-[184px] lg:pb-24 border-b border-slate-200/80 overflow-hidden [overflow-x:clip]">
        <AboutAmbientField />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 xl:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-subtle">
                <VerifiedSeal variant="teal" size="sm" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#042ea8]">
                  {heroBanner?.eyebrow || 'ABOUT WINSTEPS'}
                </p>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#10263E] leading-[1.07] tracking-[-0.03em]">
                {heroBanner?.title || 'Advancing Education Through Purposeful Innovation.'}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-[1.7] max-w-xl">
                {heroBanner?.subtitle ||
                  'A strategic institutional partner connecting educational expertise, responsible technology and structured development.'}
              </p>
              <div className="pt-1 flex items-center gap-3">
                <span className="h-[2px] w-10 rounded-full bg-[#042ea8]" aria-hidden="true" />
                <span className="h-[1px] w-20 bg-slate-200/90" aria-hidden="true" />
              </div>
            </div>

            <div className="lg:col-span-6 xl:col-span-5">
              <div className="relative">
                {/* Delicate architectural corner accent behind media */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -bottom-3 -right-3 w-full h-full rounded-[28px] border border-[#042ea8]/20 bg-white/40"
                />
                <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 bg-white shadow-[0_24px_54px_-24px_rgba(4,46,168,0.18),0_4px_14px_-6px_rgba(16,38,62,0.08)]">
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={heroBanner?.image_url}
                      fallbackSrc={FALLBACK_MEDIA.companyHero.url}
                      alt={heroBanner?.alt_text || FALLBACK_MEDIA.companyHero.alt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview + Vision/Mission/Philosophy */}
      <section className="py-18 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Institutional Positioning"
                  title="A Strategic Partner in Institutional Progress."
                />
              </div>
              <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-slate-200 space-y-5 text-base sm:text-[1.0625rem] text-charcoal/90 leading-[1.7] max-w-prose">
                <p>
                  WINSTEPS is an education and technology initiative focused on customised institutional
                  development. Its integrated ecosystem connects learner capabilities, educator development,
                  career pathways and institutional innovation.
                </p>
                <p>
                  Partnership-led delivery begins with institutional priorities rather than predefined course
                  packages. Relevant expertise, academic context and measurable objectives shape each
                  engagement.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Vision, Mission & Philosophy Triad — Editorial Three.js Depth Stage */}
          <div className="mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-slate-200/80 [overflow-x:clip]">
            <PillarsDepthStage />
          </div>
        </div>
      </section>

      {/* Five Corporate Values — Pure White Sticky Left + Stacked Right Cards */}
      <section
        aria-label="Guiding Principles"
        className="py-14 sm:py-18 lg:py-20 bg-white border-y border-slate-200/80 [overflow-x:clip]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-subtle">
                <span className="w-2 h-2 rounded-full bg-[#042ea8]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#042ea8]">
                  Guiding Principles
                </span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#10263E] leading-[1.1] tracking-[-0.025em]">
                Corporate Values
              </h2>

              <p className="text-base sm:text-[1.0625rem] text-charcoal/80 leading-[1.68] max-w-md">
                Every institutional engagement is grounded in ethical conduct, professional delivery
                standards and shared accountability.
              </p>

              {/* Compact 01–05 Quick-Jump Pillar Index (existing principle titles only) */}
              <nav aria-label="Corporate Values index" className="pt-2 max-w-sm">
                <ul className="divide-y divide-slate-100 border-t border-b border-slate-100">
                  {CORPORATE_VALUES.map((val) => (
                    <li key={val.code}>
                      <a
                        href={`#value-${val.code}`}
                        className="group flex items-center gap-3 py-2.5 text-sm font-semibold text-slate-700 hover:text-[#042ea8] transition-colors"
                      >
                        <span
                          className="w-6 h-6 rounded-full text-white text-[11px] font-heading font-bold flex items-center justify-center shrink-0"
                          style={{
                            background: 'linear-gradient(135deg, #02195c 0%, #032380 48%, #042ea8 100%)',
                          }}
                        >
                          {val.code}
                        </span>
                        <span>{val.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Right Column — Vertically Stacked White Value Cards (01 -> 05) */}
            <div className="lg:col-span-7 space-y-4">
              {CORPORATE_VALUES.map((val, idx) => (
                <Reveal key={val.name} delayMs={idx * 50}>
                  <article
                    id={`value-${val.code}`}
                    className="group scroll-mt-36 rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-subtle hover:shadow-card transition-shadow duration-200 flex items-start gap-5 sm:gap-6"
                  >
                    {/* Blue-Gradient Circular Number Badge */}
                    <div
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full text-white font-heading font-extrabold text-sm sm:text-base flex items-center justify-center shrink-0 shadow-[0_6px_16px_-4px_rgba(4,46,168,0.4)]"
                      style={{
                        background: 'linear-gradient(135deg, #02195c 0%, #032380 48%, #042ea8 100%)',
                      }}
                    >
                      {val.code}
                    </div>

                    {/* Horizontal Card Content */}
                    <div className="min-w-0 flex-1 space-y-1.5 pt-0.5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#10263E] leading-snug">
                          {val.name}
                        </h3>
                        <VerifiedSeal variant="teal" size="md" />
                      </div>
                      <p className="text-sm sm:text-base text-charcoal/80 leading-[1.65]">
                        {val.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Governance + Responsible AI — Two-Column Editorial Split */}
      <section className="pt-16 pb-14 md:pt-24 md:pb-20 bg-white [overflow-x:clip]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-10 lg:space-y-12">
            <SectionHeading
              eyebrow="Trust & Governance"
              title="Professional Standards. Responsible Innovation."
            />

            <EditorialQuoteSplit
              imageSrc={FALLBACK_MEDIA.leadership.url}
              imageFallbackSrc="/assets/images/company-governance.svg"
              imageAlt={FALLBACK_MEDIA.leadership.alt}
              paragraphs={[
                'Institutional confidence depends on reliable coordination, qualified facilitators, appropriate safeguarding and transparent reporting. Engagements are designed around agreed responsibilities, delivery schedules and review milestones.',
                'Responsible technology adoption considers data privacy, age suitability, accessibility, human oversight and the limitations of AI-generated information.',
              ]}
              attributionIcon={<ShieldCheck className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />}
              attributionTitle="Safeguarding, Delivery Governance & Responsible AI"
              pills={['Data privacy & age suitability', 'Human oversight over AI insights']}
            />
          </div>

          {/* Founding Perspective — Centered Editorial Statement & Dynamic Leadership Profiles */}
          <div className="pt-16 sm:pt-20 lg:pt-24 pb-4 sm:pb-8 border-t border-slate-200 [overflow-x:clip]">
            <Reveal>
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#042ea8]/20 mb-6 sm:mb-7">
                  <span className="w-2 h-2 rounded-full bg-[#042ea8]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#042ea8]">
                    Founding Perspective
                  </span>
                </div>

                <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 leading-[1.08]">
                  Experience<span className="text-[#042ea8]">.</span> Expertise
                  <span className="text-[#042ea8]">.</span> Perspective
                  <span className="text-[#042ea8]">.</span>
                </h2>

                <p className="max-w-3xl mx-auto mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
                  Educational programme coordination, learner development and industry engagement
                  experience inform the founding team&apos;s approach. Relevant expertise supports the
                  design of institution-specific initiatives and professional implementation.
                </p>
              </div>
            </Reveal>

            {leadership.length > 0 && (
              <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {leadership.map((profile) => (
                  <article
                    key={profile.id}
                    className="rounded-2xl border border-slate-200 bg-softgrey overflow-hidden shadow-subtle hover:shadow-card transition-shadow"
                  >
                    <div className="aspect-[16/10] bg-white overflow-hidden border-b border-slate-200">
                      <ImageWithFallback
                        src={profile.image_url}
                        fallbackSrc={FALLBACK_MEDIA.leadership.url}
                        alt={profile.alt_text || profile.title || FALLBACK_MEDIA.leadership.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      {profile.metric_label && (
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                          {profile.metric_label}
                        </p>
                      )}
                      <h3 className="font-heading text-lg font-bold text-navy mt-1">{profile.title}</h3>
                      <p className="mt-2.5 text-sm text-charcoal/85 leading-relaxed">{profile.summary}</p>
                      {profile.attribution && (
                        <div className="mt-4 pt-3 border-t border-slate-200 flex items-center gap-2 text-xs text-charcoal/70">
                          <VerifiedSeal variant="navy" size="sm" />
                          <span>{profile.attribution}</span>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stakeholder Architecture — Full-Bleed Warm Sand Editorial Cards */}
      <EcosystemNodesDiagram />

      {/* CTA */}
      <section className="pt-16 pb-16 sm:pt-20 sm:pb-24 mb-4 sm:mb-0 bg-white border-0 text-center [overflow-x:clip]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 md:space-y-6">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight leading-[1.12]">
            Progress Begins with the Right Partnership.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Connect with WINSTEPS to explore development opportunities aligned with your institution&apos;s
            strategic direction.
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#042ea8] text-white font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-colors shadow-card"
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

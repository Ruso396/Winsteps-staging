import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Compass, Target, Sparkles } from 'lucide-react';
import { PublicLayout } from '../components/layout/PublicLayout';
import { SeoHead } from '../components/common/SeoHead';
import { SectionHeading } from '../components/common/SectionHeading';
import { VerifiedSeal } from '../components/common/VerifiedSeal';
import { Reveal } from '../components/common/Reveal';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { EcosystemNodesDiagram } from '../components/diagrams/EcosystemNodesDiagram';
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
        if (!mounted) return;
        setData(res);
        setSettings(res.settings);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const heroBanner = data?.banners.find((b) => b.section_key === 'hero');
  const leadership = data?.leadership || [];

  return (
    <PublicLayout settingsOverride={settings}>
      <SeoHead
        title="About WINSTEPS | Your Institutional Success Partner"
        description="WINSTEPS is an education and technology initiative focused on customised institutional development, responsible AI governance and partnership-led academic delivery."
        canonicalPath="/company"
      />

      {/* Hero */}
      <section className="bg-navy bg-institutional-grid text-white pt-[116px] pb-16 sm:pt-[136px] sm:pb-20 md:pt-[172px] lg:pt-[184px] lg:pb-22 border-b border-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
                <VerifiedSeal variant="onDark" size="sm" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-slate-100">
                  {heroBanner?.eyebrow || 'ABOUT WINSTEPS'}
                </p>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white leading-[1.1] tracking-[-0.025em]">
                {heroBanner?.title || 'Advancing Education Through Purposeful Innovation.'}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-[1.65] max-w-2xl">
                {heroBanner?.subtitle ||
                  'A strategic institutional partner connecting educational expertise, responsible technology and structured development.'}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-navy-dark shadow-elevated">
                <div className="aspect-[16/10] overflow-hidden bg-navy-light/30">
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

          {/* Vision, Mission & Philosophy Triad */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-7">
            <Reveal delayMs={0}>
              <div className="h-full rounded-2xl bg-softgrey border border-slate-200 p-8 shadow-subtle">
                <div className="w-11 h-11 rounded-xl bg-navy text-white flex items-center justify-center mb-5">
                  <Compass className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h2 className="font-heading text-xl font-bold text-navy">Vision</h2>
                <p className="mt-3 text-sm sm:text-base text-charcoal/85 leading-[1.65]">
                  To contribute to a future-ready education ecosystem where institutions empower learners,
                  strengthen educators and embrace purposeful innovation.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <div className="h-full rounded-2xl bg-softgrey border border-slate-200 p-8 shadow-subtle">
                <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center mb-5">
                  <Target className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h2 className="font-heading text-xl font-bold text-navy">Mission</h2>
                <p className="mt-3 text-sm sm:text-base text-charcoal/85 leading-[1.65]">
                  To translate institutional ambitions into meaningful progress through customised learning,
                  career development, digital intelligence and strategic partnerships.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="h-full rounded-2xl bg-navy text-white p-8 shadow-card border border-navy-light">
                <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center mb-5">
                  <Sparkles className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h2 className="font-heading text-xl font-bold text-white">
                  Human-led. AI-enabled. Outcome-driven.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-200 leading-[1.65]">
                  Human expertise guides educational decisions, facilitation and stakeholder relationships.
                  Appropriate AI and digital tools support learning, assessment and insight. Agreed outcomes
                  and transparent evaluation inform continuous improvement.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Five Corporate Values with Bespoke VerifiedSeal Badges */}
      <section className="py-18 sm:py-24 bg-softgrey bg-editorial-grid border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Guiding Principles"
            title="Corporate Values"
            subtitle="Every institutional engagement is grounded in ethical conduct, professional delivery standards and shared accountability."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CORPORATE_VALUES.map((val, idx) => (
              <Reveal key={val.name} delayMs={idx * 50}>
                <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle hover:border-brand transition-colors flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <VerifiedSeal variant="teal" size="md" />
                      <span className="font-heading text-xs font-extrabold text-slate-400">
                        {val.code}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-navy">{val.name}</h3>
                    <p className="mt-2 text-sm text-charcoal/85 leading-relaxed">{val.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Governance + Responsible AI */}
      <section className="pt-16 pb-12 md:pt-20 md:pb-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Trust & Governance"
                title="Professional Standards. Responsible Innovation."
              />
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-softgrey border border-slate-200 p-7 sm:p-9 space-y-5 shadow-subtle">
                <div className="flex items-center gap-3 text-navy font-heading font-bold text-lg">
                  <div className="w-10 h-10 rounded-xl bg-navy text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-sky-300" aria-hidden="true" />
                  </div>
                  <span>Safeguarding, Delivery Governance &amp; Responsible AI</span>
                </div>
                <p className="text-sm sm:text-base text-charcoal/90 leading-[1.7]">
                  Institutional confidence depends on reliable coordination, qualified facilitators,
                  appropriate safeguarding and transparent reporting. Engagements are designed around agreed
                  responsibilities, delivery schedules and review milestones.
                </p>
                <p className="text-sm sm:text-base text-charcoal/90 leading-[1.7]">
                  Responsible technology adoption considers data privacy, age suitability, accessibility,
                  human oversight and the limitations of AI-generated information.
                </p>
                <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-navy">
                  <div className="flex items-center gap-2">
                    <VerifiedSeal variant="teal" size="sm" />
                    <span>Data privacy &amp; age suitability</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <VerifiedSeal variant="teal" size="sm" />
                    <span>Human oversight over AI insights</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Experience & Dynamic Leadership Profiles (hidden if unapproved/empty) */}
          <div className="space-y-8 pt-10 border-t border-slate-200">
            <SectionHeading
              eyebrow="Founding Perspective"
              title="Experience. Expertise. Perspective."
              subtitle="Educational programme coordination, learner development and industry engagement experience inform the founding team's approach. Relevant expertise supports the design of institution-specific initiatives and professional implementation."
            />

            {leadership.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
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

          {/* Connected Ecosystem 5-Node Diagram */}
          <div className="space-y-6 pt-10 border-t border-slate-200">
            <SectionHeading
              eyebrow="Stakeholder Architecture"
              title="Connected for Institutional Success."
              subtitle="Educational leaders, educators, learners, technology specialists and industry partners each contribute to a connected development ecosystem. RK INFOWORK can support technology development and employer-side recruitment where separately agreed."
            />
            <EcosystemNodesDiagram />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-navy text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 md:space-y-6">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-[-0.02em] leading-[1.2]">
            Progress Begins with the Right Partnership.
          </h2>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto">
            Connect with WINSTEPS to explore development opportunities aligned with your institution&apos;s
            strategic direction.
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0645ff] text-white font-semibold hover:bg-[#0537cc] active:bg-[#042ea8] transition-colors shadow-card"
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

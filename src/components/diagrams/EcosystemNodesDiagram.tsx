import {
  Briefcase,
  Building2,
  Cpu,
  GraduationCap,
  Users,
} from 'lucide-react';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { VerifiedSeal } from '../common/VerifiedSeal';
import { SectionHeading } from '../common/SectionHeading';
import { FALLBACK_MEDIA } from '../../config/fallbackMedia';

const NODES = [
  {
    code: '01',
    title: 'Educational Leaders',
    detail: 'Chairpersons, trustees, principals and academic directors setting strategic direction.',
    icon: Building2,
    image: '/assets/stakeholders/01-educational-leaders.jpg',
    fallbackUrl: FALLBACK_MEDIA.companyHero.url,
    alt: 'Senior academic leaders and principals reviewing strategic plans in a warm sunlit boardroom',
    objectPosition: '50% 42%',
  },
  {
    code: '02',
    title: 'Educators',
    detail: 'Teachers and faculty facilitating applied learning, assessment and classroom innovation.',
    icon: Users,
    image: '/assets/stakeholders/02-educators.jpg',
    fallbackUrl: FALLBACK_MEDIA.schoolEducation.url,
    alt: 'Educator mentoring students during an applied learning classroom session',
    objectPosition: '50% 56%',
  },
  {
    code: '03',
    title: 'Learners',
    detail: 'School and higher education learners building future-ready competencies and confidence.',
    icon: GraduationCap,
    image: '/assets/stakeholders/03-learners.jpg',
    fallbackUrl: FALLBACK_MEDIA.higherEducation.url,
    alt: 'Engaged learners collaborating with laptops and notebooks in a bright sunlit campus space',
    objectPosition: '50% 66%',
  },
  {
    code: '04',
    title: 'Technology Specialists',
    detail: 'Responsible AI, learning systems and analytics capabilities supporting informed decisions.',
    icon: Cpu,
    image: '/assets/stakeholders/04-technology-specialists.jpg',
    fallbackUrl: FALLBACK_MEDIA.caseHackathon.url,
    alt: 'Technology specialist working with educational analytics systems and AI tools',
    objectPosition: '50% 52%',
  },
  {
    code: '05',
    title: 'Industry Partners',
    detail: 'Employers and practitioners informing workplace relevance and career pathways.',
    icon: Briefcase,
    image: '/assets/stakeholders/05-industry-partners.jpg',
    fallbackUrl: FALLBACK_MEDIA.contactHero.url,
    alt: 'Corporate industry executives engaged in a collaborative partnership discussion',
    objectPosition: '50% 56%',
  },
];

export function EcosystemNodesDiagram() {
  return (
    <section
      aria-label="Stakeholder Architecture"
      className="w-full bg-[#F7EFE2] py-14 sm:py-18 lg:py-20 [overflow-x:clip]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-8">
        {/* Top Heading */}
        <SectionHeading
          eyebrow="Stakeholder Architecture"
          title="Connected for Institutional Success."
          subtitle="Educational leaders, educators, learners, technology specialists and industry partners each contribute to a connected development ecosystem. RK INFOWORK can support technology development and employer-side recruitment where separately agreed."
        />

        {/* Sub-section Lockup */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#10263E] text-white font-heading font-bold text-xs sm:text-sm shadow-subtle self-start">
            <VerifiedSeal variant="onDark" size="sm" />
            <span>WINSTEPS Connected Development Ecosystem</span>
          </div>
          <p className="text-xs sm:text-sm text-charcoal/80 max-w-xl leading-relaxed sm:text-right">
            Five stakeholder groups aligned through customised institutional agreements. Formal external
            partnerships apply only where separately agreed.
          </p>
        </div>

        {/* Single-Row 5-Card Desktop Grid (Zero Horizontal Scroll / Carousel) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {NODES.map((node) => {
            const Icon = node.icon;
            return (
              <article
                key={node.code}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-subtle hover:shadow-card transition-shadow duration-200 flex flex-col"
              >
                {/* Compact Rectangular Role-Accurate Image Frame */}
                <div className="relative w-full h-48 sm:h-52 lg:h-48 rounded-t-2xl bg-[#EADFCF] overflow-hidden shrink-0">
                  <ImageWithFallback
                    src={node.image}
                    fallbackSrc={node.fallbackUrl}
                    alt={node.alt}
                    loading="lazy"
                    style={{ objectPosition: node.objectPosition }}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 inline-flex items-center px-2 py-0.5 rounded-full bg-white/95 text-[#042ea8] font-heading text-[10px] font-extrabold tracking-wider shadow-sm">
                    {node.code}
                  </span>
                </div>

                {/* Compact White Card Body (Full Copy Visible, Zero Clipping) */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading text-[0.95rem] xl:text-base font-bold text-[#10263E] leading-snug">
                        {node.title}
                      </h3>
                      <div className="w-7 h-7 rounded-lg bg-[#EBF0FF] text-[#042ea8] flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" strokeWidth={1.85} aria-hidden="true" />
                      </div>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-charcoal/80">
                      {node.detail}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#042ea8]">
                      Ecosystem Node
                    </span>
                    <VerifiedSeal variant="teal" size="sm" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Separate Agreement Note */}
        <div className="rounded-2xl bg-white border border-slate-200/80 px-5 sm:px-6 py-4 text-xs sm:text-sm text-charcoal/85 shadow-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <span>
            <strong className="text-[#10263E]">Technology &amp; Recruitment Support:</strong> RK INFOWORK
            can support technology development and employer-side recruitment where separately agreed.
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#042ea8] shrink-0">
            <VerifiedSeal variant="teal" size="sm" />
            <span>Subject to Separate Agreement</span>
          </span>
        </div>
      </div>
    </section>
  );
}

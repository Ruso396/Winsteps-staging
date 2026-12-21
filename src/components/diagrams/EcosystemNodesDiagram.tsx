import { Building2, GraduationCap, Users, Cpu, Briefcase } from 'lucide-react';
import { VerifiedSeal } from '../common/VerifiedSeal';

const NODES = [
  {
    title: 'Educational Leaders',
    detail: 'Chairpersons, trustees, principals and academic directors setting strategic direction.',
    icon: Building2,
  },
  {
    title: 'Educators',
    detail: 'Teachers and faculty facilitating applied learning, assessment and classroom innovation.',
    icon: Users,
  },
  {
    title: 'Learners',
    detail: 'School and higher education learners building future-ready competencies and confidence.',
    icon: GraduationCap,
  },
  {
    title: 'Technology Specialists',
    detail: 'Responsible AI, learning systems and analytics capabilities supporting informed decisions.',
    icon: Cpu,
  },
  {
    title: 'Industry Partners',
    detail: 'Employers and practitioners informing workplace relevance and career pathways.',
    icon: Briefcase,
  },
];

export function EcosystemNodesDiagram() {
  return (
    <div className="rounded-2xl bg-softgrey bg-editorial-grid border border-slate-200 p-6 sm:p-9 shadow-subtle">
      <div className="max-w-2xl mx-auto text-center mb-9">
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-navy text-white font-heading font-bold text-sm shadow-card">
          <VerifiedSeal variant="onDark" size="sm" />
          <span>WINSTEPS Connected Development Ecosystem</span>
        </div>
        <p className="mt-3 text-xs sm:text-sm text-charcoal/80 leading-relaxed">
          Five stakeholder groups aligned through customised institutional agreements. Formal external
          partnerships apply only where separately agreed.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {NODES.map((node, index) => {
          const Icon = node.icon;
          return (
            <div
              key={node.title}
              className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between shadow-subtle hover:border-teal-accessible transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-teal-soft text-teal-accessible flex items-center justify-center">
                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <span className="font-heading text-xs font-bold text-slate-400">0{index + 1}</span>
                </div>
                <h3 className="font-heading font-bold text-base text-navy">{node.title}</h3>
                <p className="mt-2 text-xs text-charcoal/80 leading-relaxed">{node.detail}</p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-teal-accessible">Ecosystem Node</span>
                <VerifiedSeal variant="teal" size="sm" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl bg-white border border-slate-200 px-5 py-4 text-xs sm:text-sm text-charcoal/85 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <span>
          <strong className="text-navy">Technology &amp; Recruitment Support:</strong> RK INFOWORK can support
          technology development and employer-side recruitment where separately agreed.
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-accessible shrink-0">
          <VerifiedSeal variant="teal" size="sm" />
          <span>Subject to Separate Agreement</span>
        </span>
      </div>
    </div>
  );
}

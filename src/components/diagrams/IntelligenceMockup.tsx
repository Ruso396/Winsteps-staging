import { AlertCircle, BarChart2, BookOpen, ShieldCheck, Users } from 'lucide-react';

const OVERVIEW_ITEMS = [
  {
    title: 'Sample Cohort Engagement',
    label: 'Illustrative View',
    description: 'Structured attendance & applied challenge participation tracking',
    icon: Users,
  },
  {
    title: 'Competency Profiling',
    label: 'Sample Rubric',
    description: 'Diagnostic, formative and outcome-based progression indicators',
    icon: BarChart2,
  },
  {
    title: 'Educator Resources',
    label: 'Guided Support',
    description: 'Curated activity guides and AI-assisted facilitation tools',
    icon: BookOpen,
  },
] as const;

const DOMAIN_ROWS = [
  {
    initials: 'CA',
    badgeBg: '#111827',
    domain: 'Communication & Applied Fluency',
    tag: 'DEMO',
    assessmentMode: 'Formative Rubric',
    status: 'Sample Baseline Recorded',
  },
  {
    initials: 'RA',
    badgeBg: '#042ea8',
    domain: 'Responsible AI & Digital Literacy',
    tag: 'FICTIONAL',
    assessmentMode: 'Project Output Review',
    status: 'Sample Review Scheduled',
  },
  {
    initials: 'WC',
    badgeBg: '#1f2937',
    domain: 'Workplace & Career Readiness',
    tag: 'DEMO',
    assessmentMode: 'Diagnostic + Mentor Feedback',
    status: 'Sample Cohort Active',
  },
] as const;

export function IntelligenceMockup() {
  return (
    <div
      className="bg-[#F8F8F8] px-5 sm:px-10 lg:px-12 py-10 sm:py-12 rounded-2xl [overflow-x:clip]"
      role="region"
      aria-label="WINSTEPS Intelligence Concept Mockup"
    >
      {/* Quiet Concept Disclaimer & Proposed URL Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-6 border-b border-dotted border-slate-300 text-xs">
        <div className="inline-flex items-center gap-2 text-slate-700 font-medium">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-[#042ea8]" aria-hidden="true" />
          <span>Concept Mockup Only — Proposed Platform Interface (Fictional Sample Data)</span>
        </div>
        <span className="text-slate-500 font-medium sm:text-right">
          Proposed: portal.winsteps.academy (Not currently live)
        </span>
      </div>

      {/* Workspace Title & Role Oversight Note */}
      <div className="py-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-1.5">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#042ea8]">
            Sample Institutional Workspace (Illustrative)
          </p>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#10263E] tracking-tight">
            Cohort Competency &amp; Readiness Overview — Fictional Demo Data
          </h3>
        </div>
        <div className="inline-flex items-center gap-2 text-xs text-slate-600 font-medium shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#042ea8] shrink-0" aria-hidden="true" />
          <span>Role-based access &amp; human oversight planned (Project B)</span>
        </div>
      </div>

      {/* Borderless 3-Column Overview Strip (Dotted Top & Bottom Rules) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-8 py-7 border-y border-dotted border-slate-300">
        {OVERVIEW_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#042ea8]">
                  {item.label}
                </span>
                <Icon className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <p className="font-heading text-base font-bold text-[#10263E] leading-snug">
                {item.title}
              </p>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Minimalist Dotted-Row Editorial Table (Awwwards Directory Style) */}
      <div className="pt-8">
        {/* Column Header Row */}
        <div
          className="hidden md:grid md:grid-cols-12 gap-4 pb-4 border-b border-dotted border-slate-300 text-xs font-medium text-slate-500"
          aria-hidden="true"
        >
          <div className="col-span-5">Sample Domain (Fictional)</div>
          <div className="col-span-4">Assessment Mode</div>
          <div className="col-span-3 text-right">Illustrative Status</div>
        </div>

        {/* Data Rows */}
        <div role="table" aria-label="Illustrative cohort domains and assessment status">
          {/* Visually hidden semantic header for screen readers */}
          <div role="rowgroup" className="sr-only">
            <div role="row">
              <span role="columnheader">Sample Domain (Fictional)</span>
              <span role="columnheader">Assessment Mode</span>
              <span role="columnheader">Illustrative Status</span>
            </div>
          </div>

          <div role="rowgroup">
            {DOMAIN_ROWS.map((row) => (
              <div
                key={row.domain}
                role="row"
                className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center py-6 sm:py-7 border-b border-dotted border-slate-300 transition-colors"
              >
                {/* Column 1: Circular Monogram Badge + Underlined Domain + Micro Superscript Tag */}
                <div role="cell" className="md:col-span-5 flex items-center gap-3.5 min-w-0">
                  <span
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full text-white font-heading text-xs font-bold flex items-center justify-center shrink-0 tracking-wide"
                    style={{ backgroundColor: row.badgeBg }}
                    aria-hidden="true"
                  >
                    {row.initials}
                  </span>
                  <div className="min-w-0 flex items-baseline flex-wrap gap-x-2 gap-y-1">
                    <span className="font-heading text-sm sm:text-[15px] font-semibold text-slate-900 underline underline-offset-4 decoration-slate-300 group-hover:decoration-[#042ea8] group-hover:text-[#042ea8] transition-colors">
                      {row.domain}
                    </span>
                    <span className="text-[9px] font-semibold tracking-[0.08em] text-slate-500 uppercase leading-none">
                      {row.tag}
                    </span>
                  </div>
                </div>

                {/* Column 2: Assessment Mode */}
                <div role="cell" className="md:col-span-4 pl-[50px] md:pl-0 text-sm text-slate-700">
                  <span className="md:hidden block text-[11px] font-medium text-slate-400 mb-0.5">
                    Assessment Mode
                  </span>
                  {row.assessmentMode}
                </div>

                {/* Column 3: Minimal Outlined Status Pill (Aligned Right on Desktop) */}
                <div role="cell" className="md:col-span-3 pl-[50px] md:pl-0 flex md:justify-end">
                  <span className="inline-flex items-center border border-slate-300 bg-transparent rounded-md px-3.5 py-2 text-xs sm:text-[13px] font-medium text-slate-800 whitespace-nowrap group-hover:border-[#042ea8] group-hover:text-[#042ea8] transition-colors">
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Disclaimer */}
      <p className="pt-8 text-xs text-slate-500 leading-relaxed max-w-4xl">
        Note: WINSTEPS Intelligence (Project B) is a proposed separate platform currently excluded from live
        website functionality. No live student records or active logins are hosted on this public website.
      </p>
    </div>
  );
}

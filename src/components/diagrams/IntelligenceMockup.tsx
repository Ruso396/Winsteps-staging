import { AlertCircle, BarChart2, BookOpen, ShieldCheck, Users } from 'lucide-react';
import { VerifiedSeal } from '../common/VerifiedSeal';

export function IntelligenceMockup() {
  return (
    <div
      className="rounded-2xl border border-slate-200 bg-white shadow-elevated overflow-hidden"
      role="region"
      aria-label="WINSTEPS Intelligence Concept Mockup"
    >
      {/* Prominent Concept Disclaimer Banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-amber-950 text-xs sm:text-sm font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-700" aria-hidden="true" />
          <span>Concept Mockup Only — Proposed Platform Interface (Fictional Sample Data)</span>
        </div>
        <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-950 border border-amber-200">
          Proposed: portal.winsteps.academy (Not currently live)
        </span>
      </div>

      {/* Mockup Chrome */}
      <div className="p-5 sm:p-8 bg-softgrey/70 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible">
              Sample Institutional Workspace (Illustrative)
            </p>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-navy mt-1">
              Cohort Competency &amp; Readiness Overview — Fictional Demo Data
            </h3>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-navy font-medium bg-white px-3.5 py-2 rounded-lg border border-slate-200 shadow-subtle">
            <ShieldCheck className="w-4 h-4 text-teal-accessible" aria-hidden="true" />
            <span>Role-based access &amp; human oversight planned (Project B)</span>
          </div>
        </div>

        {/* Sample Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-subtle">
            <div className="flex items-center justify-between text-xs font-medium text-charcoal/70">
              <span>Sample Cohort Engagement</span>
              <Users className="w-4 h-4 text-teal-accessible" aria-hidden="true" />
            </div>
            <p className="font-heading text-2xl font-bold text-navy mt-2.5">Illustrative View</p>
            <p className="text-xs text-charcoal/75 mt-1.5 leading-relaxed">
              Structured attendance &amp; applied challenge participation tracking
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-subtle">
            <div className="flex items-center justify-between text-xs font-medium text-charcoal/70">
              <span>Competency Profiling</span>
              <BarChart2 className="w-4 h-4 text-teal-accessible" aria-hidden="true" />
            </div>
            <p className="font-heading text-2xl font-bold text-navy mt-2.5">Sample Rubric</p>
            <p className="text-xs text-charcoal/75 mt-1.5 leading-relaxed">
              Diagnostic, formative and outcome-based progression indicators
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-subtle">
            <div className="flex items-center justify-between text-xs font-medium text-charcoal/70">
              <span>Educator Resources</span>
              <BookOpen className="w-4 h-4 text-teal-accessible" aria-hidden="true" />
            </div>
            <p className="font-heading text-2xl font-bold text-navy mt-2.5">Guided Support</p>
            <p className="text-xs text-charcoal/75 mt-1.5 leading-relaxed">
              Curated activity guides and AI-assisted facilitation tools
            </p>
          </div>
        </div>

        {/* Illustrative Table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto shadow-subtle">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Sample Domain (Fictional)</th>
                <th className="px-5 py-3.5 font-semibold">Assessment Mode</th>
                <th className="px-5 py-3.5 font-semibold">Illustrative Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-charcoal/85">
              <tr>
                <td className="px-5 py-3.5 font-semibold text-navy">Communication &amp; Applied Fluency</td>
                <td className="px-5 py-3.5">Formative Rubric</td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-soft text-teal-accessible text-xs font-semibold">
                    <VerifiedSeal variant="teal" size="sm" />
                    <span>Sample Baseline Recorded</span>
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-navy">Responsible AI &amp; Digital Literacy</td>
                <td className="px-5 py-3.5">Project Output Review</td>
                <td className="px-5 py-3.5">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-slate-100 text-navy text-xs font-semibold">
                    Sample Review Scheduled
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-navy">Workplace &amp; Career Readiness</td>
                <td className="px-5 py-3.5">Diagnostic + Mentor Feedback</td>
                <td className="px-5 py-3.5">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-slate-100 text-navy text-xs font-semibold">
                    Sample Cohort Active
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xs text-charcoal/75 leading-relaxed">
          Note: WINSTEPS Intelligence (Project B) is a proposed separate platform currently excluded from live
          website functionality. No live student records or active logins are hosted on this public website.
        </p>
      </div>
    </div>
  );
}

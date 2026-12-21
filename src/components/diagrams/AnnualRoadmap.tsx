import { Search, Compass, Rocket, BarChart3, RotateCw } from 'lucide-react';

const ROADMAP_STEPS = [
  {
    step: 'Discover',
    caption: 'Institutional discovery & baseline assessment',
    icon: Search,
  },
  {
    step: 'Pilot',
    caption: 'Focused validation & stakeholder alignment',
    icon: Compass,
  },
  {
    step: 'Deliver',
    caption: 'Term-wise structured implementation',
    icon: Rocket,
  },
  {
    step: 'Review',
    caption: 'Periodic progress & end-of-year evaluation',
    icon: BarChart3,
  },
  {
    step: 'Renew',
    caption: 'Refined next-year roadmap by agreement',
    icon: RotateCw,
  },
];

export function AnnualRoadmap() {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-subtle">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-slate-100">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accessible">
            Annual Partnership Roadmap
          </p>
          <h3 className="font-heading text-xl font-bold text-navy mt-1">
            Discover → Pilot → Deliver → Review → Renew
          </h3>
        </div>
        <span className="text-xs px-3.5 py-1.5 rounded-full bg-softgrey border border-slate-200 text-charcoal/85 font-medium">
          Renewal &amp; commercial terms agreed separately
        </span>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {ROADMAP_STEPS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <li
              key={item.step}
              className="bg-softgrey/70 rounded-xl border border-slate-200/90 p-5 relative flex flex-col justify-between hover:bg-white hover:border-teal-accessible/50 hover:shadow-subtle transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-lg bg-navy text-white flex items-center justify-center">
                    <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <span className="font-heading text-xs font-bold text-teal-accessible">
                    Phase 0{idx + 1}
                  </span>
                </div>
                <h4 className="font-heading font-bold text-base text-navy">{item.step}</h4>
                <p className="mt-1.5 text-xs text-charcoal/80 leading-relaxed">{item.caption}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

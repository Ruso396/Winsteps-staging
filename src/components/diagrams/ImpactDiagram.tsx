import { useState } from 'react';
import { RefreshCw, ArrowRight } from 'lucide-react';
import { VerifiedSeal } from '../common/VerifiedSeal';

interface ImpactStage {
  letter: string;
  name: string;
  description: string;
  deliverable: string;
}

const IMPACT_STAGES: ImpactStage[] = [
  {
    letter: 'I',
    name: 'Identify',
    description: 'Understand institutional objectives, learner profiles and operational context.',
    deliverable: 'Discovery report',
  },
  {
    letter: 'M',
    name: 'Map',
    description: 'Define competency gaps, priorities and intended outcomes.',
    deliverable: 'Needs and outcome mapping',
  },
  {
    letter: 'P',
    name: 'Plan',
    description: 'Design customised interventions, delivery schedules and evaluation criteria.',
    deliverable: 'Development plan',
  },
  {
    letter: 'A',
    name: 'Activate',
    description: 'Implement agreed initiatives through relevant professional expertise.',
    deliverable: 'Implementation records',
  },
  {
    letter: 'C',
    name: 'Capture',
    description: 'Collect appropriate evidence, feedback and progress indicators.',
    deliverable: 'Progress report',
  },
  {
    letter: 'T',
    name: 'Transform',
    description: 'Review findings, refine delivery and establish the next development priorities.',
    deliverable: 'Impact and improvement report',
  },
];

export function ImpactDiagram() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = IMPACT_STAGES[activeIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Circular 6-stage interactive visual */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div
          className="relative w-full max-w-[400px] aspect-square rounded-full border border-slate-200 bg-editorial-grid bg-softgrey/80 flex items-center justify-center p-6 shadow-subtle"
          role="region"
          aria-label="WINSTEPS IMPACT six-stage continuous improvement cycle"
        >
          {/* Inner Orbital Ring */}
          <div
            className="absolute inset-8 rounded-full border-2 border-dashed border-teal/35 pointer-events-none"
            aria-hidden="true"
          />

          {/* Central Cycle Core */}
          <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-navy text-white flex flex-col items-center justify-center text-center p-4 shadow-elevated border-4 border-white z-10">
            <RefreshCw className="w-5 h-5 text-teal mb-1.5" aria-hidden="true" />
            <p className="font-heading text-[10px] uppercase tracking-[0.18em] text-teal font-bold">
              Proposed Cycle
            </p>
            <p className="font-heading text-base font-bold mt-0.5 leading-tight">
              {active.letter} — {active.name}
            </p>
            <p className="text-[11px] text-slate-300 mt-1.5 leading-tight">
              Transform returns to Identify
            </p>
          </div>

          {/* 6 Radial Stage Nodes */}
          {IMPACT_STAGES.map((stage, idx) => {
            const angleDeg = idx * 60 - 90;
            const angleRad = (angleDeg * Math.PI) / 180;
            const radiusPct = 42;
            const leftPct = 50 + radiusPct * Math.cos(angleRad);
            const topPct = 50 + radiusPct * Math.sin(angleRad);
            const isSelected = idx === activeIndex;

            return (
              <button
                key={stage.name}
                type="button"
                onClick={() => setActiveIndex(idx)}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                aria-pressed={isSelected}
                aria-label={`Stage ${stage.letter}: ${stage.name}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-[84px] sm:w-[98px] py-2.5 px-2 rounded-xl border text-center transition-all duration-200 ${
                  isSelected
                    ? 'bg-teal-accessible text-white border-teal-accessible scale-105 shadow-card z-20'
                    : 'bg-white text-navy border-slate-200 hover:border-teal-accessible hover:-translate-y-[52%] shadow-subtle z-10'
                }`}
              >
                <span
                  className={`block font-heading text-xs font-extrabold ${
                    isSelected ? 'text-teal-soft' : 'text-teal-accessible'
                  }`}
                >
                  {stage.letter}
                </span>
                <span className="block text-xs font-semibold leading-tight mt-0.5">{stage.name}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-xs text-charcoal/75 text-center max-w-sm leading-relaxed">
          Select any stage node to inspect its scope and internal deliverable. Transform feeds directly back
          into Identify.
        </p>
      </div>

      {/* Stage Details & Structured List */}
      <div className="lg:col-span-6 space-y-4">
        <div className="p-7 rounded-2xl bg-navy text-white shadow-card border border-navy-light relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
              <VerifiedSeal variant="onDark" size="sm" />
              <span>Stage 0{activeIndex + 1} of 06</span>
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200 font-medium">
              Internal deliverable: {active.deliverable}
            </span>
          </div>
          <h3 className="font-heading text-2xl sm:text-[1.75rem] font-bold text-white mt-3">
            {active.letter} — {active.name}
          </h3>
          <p className="mt-2.5 text-slate-200 text-sm sm:text-base leading-relaxed">{active.description}</p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3" aria-label="IMPACT methodology stages">
          {IMPACT_STAGES.map((stage, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <li key={stage.name}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 h-full ${
                    isSelected
                      ? 'bg-teal-tint border-teal-accessible shadow-subtle'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-sm text-navy">
                      <span className="text-teal-accessible mr-1">{stage.letter}</span> — {stage.name}
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        isSelected ? 'text-teal-accessible translate-x-0.5' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-charcoal/80 leading-relaxed">{stage.description}</p>
                </button>
              </li>
            );
          })}
        </ol>

        <p className="text-xs text-charcoal/70 italic">
          Proposed internal WINSTEPS methodology; not an externally accredited or standardised certification.
        </p>
      </div>
    </div>
  );
}

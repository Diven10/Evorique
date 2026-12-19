import React from 'react';
import { SectionLabel } from '../components/SectionLabel';
import { ImpactMark } from '../components/ImpactMark';

export const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'DISCOVER',
      description:
        'Understand the business, its audience, goals, constraints, and the problem to solve.',
      details: 'Stakeholder interviews, requirements mapping, competitor positioning, and technical constraints audit.',
    },
    {
      number: '02',
      title: 'DEFINE & DESIGN',
      description:
        'Agree on scope, structure, and visual direction before building.',
      details: 'Information architecture, responsive wireframes, design system tokens, and interactive component prototypes.',
    },
    {
      number: '03',
      title: 'DEVELOP & TEST',
      description:
        'Implement the agreed functionality, test across relevant screen sizes, and refine the details.',
      details: 'Clean React/TypeScript code, mobile/tablet/desktop cross-browser audits, accessibility (a11y), and Lighthouse performance tuning.',
    },
    {
      number: '04',
      title: 'LAUNCH & HANDOVER',
      description:
        'Deploy the finished project, verify key functionality, and hand over the agreed assets and access.',
      details: 'DNS configuration, production build deployment, form endpoint testing, asset package transfer, and documentation.',
    },
  ];

  return (
    <section id="process" className="py-20 md:py-32 px-6 sm:px-8 bg-ink border-b border-white/10">
      <div className="max-w-7xl mx-auto space-y-16 md:space-y-24">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl">
          <SectionLabel number="04" label="HOW WE WORK" />
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ivory">
            Good work doesn't happen by accident.
          </h2>
          <p className="text-stone text-base sm:text-xl font-sans leading-relaxed">
            A disciplined, four-phase engagement structure designed to eliminate ambiguity and deliver dependable results.
          </p>
        </div>

        {/* Editorial Process Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-ink p-8 sm:p-10 flex flex-col justify-between space-y-8 hover:bg-ink-surface transition-colors duration-200 group"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xl sm:text-2xl font-bold text-lime">
                    {step.number}
                  </span>
                  <ImpactMark
                    size="xs"
                    color="lime"
                    className="opacity-20 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300"
                  />
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ivory tracking-tight group-hover:text-lime transition-colors">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-stone-light text-sm sm:text-base font-sans leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 font-mono text-xs text-stone">
                <div className="uppercase tracking-widest text-[10px] text-stone/80 mb-1">
                  Deliverable Scope
                </div>
                <div className="text-ivory/70 leading-relaxed">{step.details}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy Callout Bar */}
        <div className="p-4 sm:p-6 md:p-8 border border-white/10 bg-black/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="w-2 h-2 rounded-full bg-lime flex-shrink-0"></span>
            <span className="text-ivory">NO RUSHED BUILDS. NO HIDDEN SURPRISES. WRITTEN SCOPE SIGN-OFF BEFORE DEVELOPMENT.</span>
          </div>
          <span className="text-stone flex-shrink-0">PREDICTABLE TIMELINES • HONEST MILESTONES</span>
        </div>
      </div>
    </section>
  );
};

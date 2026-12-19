import React from 'react';
import { SectionLabel } from '../components/SectionLabel';
import { ImpactMark } from '../components/ImpactMark';
import { BRAND } from '../config/brand';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 px-6 sm:px-8 bg-ink border-b border-white/10 relative overflow-hidden">
      {/* Editorial Decorative Mark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 opacity-[0.03] pointer-events-none">
        <ImpactMark size={600} color="lime" />
      </div>

      <div className="max-w-7xl mx-auto space-y-16 md:space-y-24 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/10">
          <SectionLabel number="05" label="OUR PHILOSOPHY" />
          <span className="font-mono text-xs text-stone tracking-widest uppercase">
            STUDIO CREED • {BRAND.name}
          </span>
        </div>

        {/* Grand Editorial Manifesto Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Headline Column */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ivory leading-[1.02]">
              Bold in design.{' '}
              <span className="text-lime block mt-2">
                Serious about the details.
              </span>
            </h2>

            <div className="p-6 bg-ink-surface border border-white/10 space-y-4">
              <div className="font-mono text-xs uppercase tracking-widest text-stone flex items-center justify-between">
                <span>Core Thesis</span>
                <ImpactMark size="xs" color="lime" />
              </div>
              <p className="font-display text-xl font-bold text-ivory italic">
                "{BRAND.philosophy}"
              </p>
              <div className="font-mono text-xs text-stone-light pt-2 border-t border-white/5">
                Every line of code and typographic choice should have intent. We don't build filler.
              </div>
            </div>
          </div>

          {/* Exact Required Body Copy Column */}
          <div className="lg:col-span-7 space-y-8 text-stone-light font-sans text-lg sm:text-xl leading-relaxed">
            <p className="text-ivory font-medium text-xl sm:text-2xl leading-relaxed">
              We believe the web deserves more than another forgettable template.
            </p>

            <p>
              Our approach combines creative thinking with hands-on development to build digital experiences that are distinctive, useful, and reliable. We care about the big idea, but we care just as much about the details that make it work.
            </p>

            <p>
              We value clear communication, thoughtful execution, and solutions that make sense for the people using them.
            </p>

            <p className="text-ivory font-semibold text-xl sm:text-2xl leading-relaxed pt-2 border-l-2 border-lime pl-6">
              That's how we intend to build a brand that lasts—not by making the loudest promises, but by doing work worth remembering.
            </p>

            {/* Truthful Principles Grid */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs text-stone">
              <div className="space-y-1">
                <span className="text-ivory font-bold block uppercase">01 / REAL ENGINEERING</span>
                <span>No no-code bloat or hidden dependencies. Clean, readable codebases.</span>
              </div>
              <div className="space-y-1">
                <span className="text-ivory font-bold block uppercase">02 / HONEST ESTIMATES</span>
                <span>Transparent scoping with agreed deliverables and no phantom billings.</span>
              </div>
              <div className="space-y-1">
                <span className="text-ivory font-bold block uppercase">03 / ENDURING BRAND</span>
                <span>Built to leave a lasting impression in a sea of interchangeable sites.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

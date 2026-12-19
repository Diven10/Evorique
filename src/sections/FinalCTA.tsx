import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ImpactMark } from '../components/ImpactMark';

export const FinalCTA: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 md:py-36 px-6 sm:px-8 bg-lime text-ink relative overflow-hidden">
      {/* Decorative Large Background Mark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-[0.08] pointer-events-none">
        <ImpactMark size={640} color="ink" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink/80 font-bold">
          <ImpactMark size="xs" color="ink" />
          <span>HAVE SOMETHING IN MIND?</span>
        </div>

        <div className="space-y-6 max-w-4xl">
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-ink leading-[0.98] text-balance">
            Got an idea? Let's make it matter.
          </h2>

          <p className="text-ink/80 text-lg sm:text-2xl md:text-3xl font-sans max-w-2xl leading-relaxed font-medium">
            Tell us what you're building, what you want to solve, and where you want to take it. Let's figure out the right next step.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <a
            href="#contact"
            onClick={scrollToContact}
            className="inline-flex items-center gap-3 bg-ink text-ivory font-mono text-sm uppercase tracking-wider font-bold px-8 py-5 hover:bg-ink-surface hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 shadow-xl group"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-5 h-5 text-lime transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>

          <div className="font-mono text-xs text-ink/75 font-semibold">
            <span>NO OBLIGATION • DIRECT FOUNDER CONSULTATION</span>
          </div>
        </div>
      </div>
    </section>
  );
};

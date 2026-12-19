import React from 'react';
import { SectionLabel } from '../components/SectionLabel';
import { Accordion } from '../components/Accordion';
import { FAQS } from '../data/faqs';
import { BRAND } from '../config/brand';

export const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-20 md:py-32 px-6 sm:px-8 bg-ink border-b border-white/10">
      <div className="max-w-7xl mx-auto space-y-16 md:space-y-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-4 max-w-2xl">
            <SectionLabel number="06" label="COMMON QUESTIONS" />
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ivory">
              Before we get started.
            </h2>
            <p className="text-stone text-base sm:text-lg font-sans">
              Straightforward answers about process, pricing, timelines, and project handover.
            </p>
          </div>

          <div className="font-mono text-xs text-stone">
            Have a different question?{' '}
            <a
              href={`mailto:${BRAND.email}`}
              className="text-lime hover:underline underline-offset-4"
            >
              Email us directly
            </a>
          </div>
        </div>

        {/* Accessible Accordion Component */}
        <div className="max-w-4xl mx-auto">
          <Accordion items={FAQS} allowMultiple={false} />
        </div>
      </div>
    </section>
  );
};

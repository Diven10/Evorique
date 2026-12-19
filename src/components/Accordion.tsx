import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQItem } from '../data/faqs';

interface AccordionProps {
  items: FAQItem[];
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
}) => {
  const [openIndices, setOpenIndices] = useState<number[]>([0]); // Open first item by default

  const toggleItem = (index: number) => {
    if (allowMultiple) {
      setOpenIndices((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    } else {
      setOpenIndices((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  return (
    <div className="divide-y divide-border-dark/60 border-t border-b border-border-dark/60">
      {items.map((item, index) => {
        const isOpen = openIndices.includes(index);
        const contentId = `faq-content-${item.id}`;
        const headerId = `faq-header-${item.id}`;

        return (
          <div key={item.id} className="group transition-colors duration-200">
            <h3>
              <button
                id={headerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={() => toggleItem(index)}
                className="w-full py-6 md:py-8 flex items-start justify-between text-left gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-inset"
              >
                <div className="flex items-start gap-4 sm:gap-8">
                  <span className="font-mono text-xs sm:text-sm text-stone group-hover:text-lime transition-colors mt-1">
                    {item.number}
                  </span>
                  <span className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-ivory group-hover:text-lime transition-colors tracking-tight">
                    {item.question}
                  </span>
                </div>

                <div
                  className={`mt-1 flex-shrink-0 w-8 h-8 rounded-none border border-white/20 flex items-center justify-center transition-colors ${
                    isOpen ? 'bg-lime text-ink border-lime' : 'text-ivory group-hover:border-lime group-hover:text-lime'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>
            </h3>

            <div
              id={contentId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? 'max-h-96 opacity-100 pb-8 pl-8 sm:pl-16 pr-4' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-stone-light text-base sm:text-lg leading-relaxed font-sans max-w-3xl">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

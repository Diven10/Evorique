import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export interface AccordionItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
}) => {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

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
    <div className="divide-y divide-[#D8D1C5] border-y border-[#D8D1C5]">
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
                className="flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#292622] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F1E7] md:py-7"
              >
                <div className="flex items-baseline gap-4 sm:gap-7">
                  <span className="font-sans text-[11px] tracking-[0.12em] text-[#756F65]">
                    {item.number}
                  </span>
                  <span className="font-serif text-xl font-normal tracking-tight text-[#292622] transition-colors group-hover:text-[#5E584F] sm:text-2xl">
                    {item.question}
                  </span>
                </div>

                <span
                  className={`mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center border transition-colors ${
                    isOpen
                      ? 'border-[#292622] bg-[#292622] text-[#F5F1E7]'
                      : 'border-[#D8D1C5] text-[#292622] group-hover:border-[#292622]'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5 stroke-[1.5]" />
                  ) : (
                    <Plus className="h-3.5 w-3.5 stroke-[1.5]" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={contentId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? 'max-h-96 opacity-100 pb-7 pl-9 sm:pl-14 pr-6' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="max-w-3xl font-sans text-sm leading-relaxed text-[#5E584F] sm:text-[15px]">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/services';

export const ServicesPage: React.FC = () => {
  return (
    <div className="pt-32 sm:pt-40 md:pt-48 pb-24 px-6 sm:px-10 lg:px-12 bg-[#F5F1E7]">
      <div className="max-w-6xl mx-auto space-y-20 sm:space-y-28">
        {/* Page Header */}
        <div className="space-y-5 max-w-3xl">
          <p className="font-serif italic text-base sm:text-lg text-[#756F65]">
            Capabilities &amp; Services
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal text-[#292622] tracking-tight leading-[1.02]">
            Thoughtful design. <br className="hidden sm:inline" />
            <span className="italic">Dependable development.</span>
          </h1>
          <p className="font-serif text-xl sm:text-2xl text-[#756F65] leading-relaxed">
            We partner with businesses, startups, and ambitious founders to build digital products that are distinctive, useful, and reliable. No generic templates or bloated layers.
          </p>
        </div>

        {/* Detailed Service Specifications */}
        <div className="border-t border-b border-[#D8D1C5] divide-y divide-[#D8D1C5]">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="py-16 sm:py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
            >
              {/* Service Number & Scope */}
              <div className="lg:col-span-3 space-y-2">
                <span className="font-serif italic text-2xl text-[#756F65]">
                  {service.number} —
                </span>
                <p className="font-serif text-xs uppercase tracking-wider text-[#756F65]">
                  Service Discipline
                </p>
              </div>

              {/* Service Narrative & Deliverables */}
              <div className="lg:col-span-9 space-y-8">
                <div className="space-y-3">
                  <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#292622] font-normal tracking-tight">
                    {service.title}
                  </h2>
                  <p className="font-serif italic text-xl text-[#756F65]">
                    {service.tagline}
                  </p>
                </div>

                <p className="font-serif text-xl sm:text-2xl text-[#756F65] leading-relaxed max-w-3xl">
                  {service.description}
                </p>

                {/* Agreed Deliverables Checklist */}
                <div className="border-t border-[#D8D1C5] pt-6 space-y-4">
                  <p className="font-serif text-sm uppercase tracking-wider text-[#292622]">
                    Agreed Deliverables Include:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {service.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 p-4 bg-[#FFFFFF] border border-[#D8D1C5]"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#292622] flex-shrink-0 mt-0.5 stroke-[1.5]" />
                        <span className="font-serif text-lg text-[#292622] leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Focus Area */}
                <div className="font-serif text-base text-[#756F65]">
                  <span className="text-[#292622]">Focus area: </span>
                  <span className="italic">{service.focus}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Standards */}
        <div className="space-y-10 max-w-4xl">
          <div className="space-y-2">
            <p className="font-serif italic text-base text-[#756F65]">
              Our Craft
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal">
              How we approach execution
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="space-y-2 border-l border-[#D8D1C5] pl-5">
              <h3 className="font-serif text-2xl text-[#292622] font-normal">
                01 / Bespoke Code
              </h3>
              <p className="font-serif text-base text-[#756F65] leading-relaxed">
                Handcrafted using clean React, TypeScript, and modern CSS. Zero fragile visual builders or unnecessary third-party scripts.
              </p>
            </div>

            <div className="space-y-2 border-l border-[#D8D1C5] pl-5">
              <h3 className="font-serif text-2xl text-[#292622] font-normal">
                02 / Performance First
              </h3>
              <p className="font-serif text-base text-[#756F65] leading-relaxed">
                Engineered for instantaneous page transitions, high Core Web Vitals scores, and responsive usability across all screens.
              </p>
            </div>

            <div className="space-y-2 border-l border-[#D8D1C5] pl-5">
              <h3 className="font-serif text-2xl text-[#292622] font-normal">
                03 / Direct Partnership
              </h3>
              <p className="font-serif text-base text-[#756F65] leading-relaxed">
                You collaborate directly with the senior engineers and designers crafting your product. Clear communication and honest estimates.
              </p>
            </div>
          </div>
        </div>

        {/* Closing CTA */}
        <div className="border-t border-[#D8D1C5] pt-16 flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal">
              Need a tailored proposal?
            </h2>
            <p className="font-serif italic text-lg text-[#756F65]">
              Tell us about your timeline and requirements.
            </p>
          </div>

          <Link
            to="/contact"
            className="border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934] font-serif italic text-lg px-8 py-3.5 transition-colors"
          >
            Start a project
          </Link>
        </div>
      </div>
    </div>
  );
};

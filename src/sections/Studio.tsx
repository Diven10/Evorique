import React from 'react';

export const Studio: React.FC = () => {
  return (
    <section id="studio" className="scroll-mt-20 py-24 sm:py-32 md:py-44 px-6 sm:px-10 lg:px-12 bg-[#F5F1E7]">
      <div className="max-w-5xl mx-auto space-y-16 sm:space-y-24">
        {/* Section Label */}
        <div className="border-t border-[#D8D1C5] pt-12 sm:pt-16">
          <p className="font-serif italic text-base sm:text-lg text-[#756F65]">
            Studio Philosophy
          </p>
        </div>

        {/* Editorial Layout: Headline & Manifest Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#292622] tracking-tight leading-[1.05]">
              Good work speaks through the <span className="italic">details.</span>
            </h2>
            <div className="mt-8 pt-8 border-t border-[#D8D1C5] hidden lg:block">
              <p className="font-serif italic text-lg text-[#817966]">
                "Built to leave a mark."
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <p className="font-serif text-2xl sm:text-3xl text-[#292622] font-normal leading-relaxed">
              We believe the web deserves more than another forgettable template.
            </p>

            <p className="font-serif text-xl sm:text-2xl text-[#756F65] leading-relaxed">
              We combine creative thinking with hands-on development to create digital experiences that are distinctive, useful, and reliable.
            </p>

            <p className="font-serif text-xl sm:text-2xl text-[#756F65] leading-relaxed">
              We care about the big idea, but we care just as much about the details that make it work.
            </p>

            <p className="font-serif text-xl sm:text-2xl text-[#292622] leading-relaxed pt-2">
              Our philosophy is simple: <span className="italic">build thoughtfully, communicate clearly, and create work worth remembering.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

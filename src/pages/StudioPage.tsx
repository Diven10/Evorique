import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../config/brand';

export const StudioPage: React.FC = () => {
  return (
    <div className="pt-32 sm:pt-40 md:pt-48 pb-24 px-6 sm:px-10 lg:px-12 bg-[#F5F1E7]">
      <div className="max-w-5xl mx-auto space-y-20 sm:space-y-28">
        {/* Page Header */}
        <div className="space-y-5 max-w-3xl">
          <p className="font-serif italic text-base sm:text-lg text-[#756F65]">
            About EVORIQUE &amp; Philosophy
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal text-[#292622] tracking-tight leading-[1.02]">
            Good work speaks through the <span className="italic">details.</span>
          </h1>
          <p className="font-serif italic text-2xl sm:text-3xl text-[#756F65] leading-relaxed pt-2">
            "{BRAND.philosophy}"
          </p>
        </div>

        {/* Studio Manifesto */}
        <div className="border-t border-[#D8D1C5] pt-16 sm:pt-20 space-y-8 max-w-3xl">
          <p className="font-serif text-2xl sm:text-3xl md:text-[32px] text-[#292622] font-normal leading-relaxed">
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

        {/* Tenets & Disciplines */}
        <div className="border-t border-[#D8D1C5] pt-16 space-y-12">
          <div className="space-y-2">
            <p className="font-serif italic text-base text-[#756F65]">
              Core Principles
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal">
              How we approach every project
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="space-y-3">
              <span className="font-serif italic text-xl text-[#756F65]">
                01 / Purposeful Design
              </span>
              <h3 className="font-serif text-2xl text-[#292622] font-normal">
                Typography as Architecture
              </h3>
              <p className="font-serif text-base sm:text-lg text-[#756F65] leading-relaxed">
                We believe layout and typography are the core of digital identity. We use generous whitespace, slender proportions, and intentional compositions rather than decorative clutter.
              </p>
            </div>

            <div className="space-y-3">
              <span className="font-serif italic text-xl text-[#756F65]">
                02 / Rigorous Engineering
              </span>
              <h3 className="font-serif text-2xl text-[#292622] font-normal">
                Craft in Every Line
              </h3>
              <p className="font-serif text-base sm:text-lg text-[#756F65] leading-relaxed">
                Whether creating an editorial website or a data telemetry system, we write maintainable TypeScript and clean HTML. Accessible, fast, and engineered to endure.
              </p>
            </div>

            <div className="space-y-3">
              <span className="font-serif italic text-xl text-[#756F65]">
                03 / Direct Accountability
              </span>
              <h3 className="font-serif text-2xl text-[#292622] font-normal">
                No Intermediaries
              </h3>
              <p className="font-serif text-base sm:text-lg text-[#756F65] leading-relaxed">
                You work directly with the senior people designing and developing your software. We communicate with transparency, honest scoping, and clear timelines.
              </p>
            </div>
          </div>
        </div>

        {/* Studio Details / Location & Availability */}
        <div className="border-t border-[#D8D1C5] pt-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-2">
            <h2 className="font-serif text-3xl text-[#292622] font-normal">
              Availability &amp; Inquiries
            </h2>
            <p className="font-serif italic text-base text-[#756F65]">
              {BRAND.availability}
            </p>
          </div>

          <div className="md:col-span-7 space-y-4">
            <p className="font-serif text-lg sm:text-xl text-[#756F65] leading-relaxed">
              We take on a limited number of client commissions at any given time to ensure the highest standards of attention and craft.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934] font-serif italic text-lg px-8 py-3.5 transition-colors"
              >
                Start a project
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

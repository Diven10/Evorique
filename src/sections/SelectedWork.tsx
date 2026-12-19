import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';

export const SelectedWork: React.FC = () => {
  const [asteria, rainsonar, businessConcept] = PROJECTS;

  return (
    <section id="work" className="scroll-mt-20 py-24 sm:py-32 md:py-40 px-6 sm:px-10 lg:px-12 bg-[#F5F1E7]">
      <div className="max-w-6xl mx-auto space-y-16 sm:space-y-24">
        {/* Section Heading */}
        <div className="space-y-4 max-w-2xl">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#292622] tracking-tight">
            Selected work.
          </h2>
          <p className="font-serif italic text-xl sm:text-2xl text-[#756F65] leading-relaxed">
            Digital projects shaped by curiosity, thoughtful design, and careful execution.
          </p>
        </div>

        {/* Editorial Project Grid */}
        <div className="space-y-20 sm:space-y-28">
          {/* Project 01: ASTERIA - Grand Showcase */}
          {asteria && (
            <article className="group space-y-5">
              <Link
                to={`/work/${asteria.slug}`}
                className="block overflow-hidden border border-[#D8D1C5] bg-[#FFFFFF] transition-all duration-300 group-hover:border-[#292622]"
                aria-label={`View ${asteria.title} case study`}
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAE4D6]">
                  <img
                    src={asteria.coverImage}
                    alt={`${asteria.title} — AI Exoplanet Discovery Platform`}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.015] transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
              </Link>

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pt-2">
                <div className="space-y-1">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#292622] font-normal group-hover:text-[#756F65] transition-colors">
                      <Link to={`/work/${asteria.slug}`}>{asteria.title}</Link>
                    </h3>
                    <span className="font-serif italic text-sm sm:text-base text-[#756F65]">
                      — AI-assisted exoplanet discovery platform
                    </span>
                  </div>
                  <p className="font-serif text-base sm:text-lg text-[#756F65] max-w-2xl">
                    Astronomical telemetry interface detecting exoplanet transit signatures in NASA TESS light-curve data.
                  </p>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className="font-serif text-xs uppercase tracking-wider text-[#756F65] border border-[#D8D1C5] px-2.5 py-1">
                    Independent Research
                  </span>
                  <Link
                    to={`/work/${asteria.slug}`}
                    className="font-serif italic text-base sm:text-lg text-[#292622] hover:text-[#756F65] inline-flex items-center gap-1 group-hover:underline underline-offset-4"
                  >
                    <span>Case study</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Projects 02 & 03: Editorial 2-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 pt-4">
            {/* Project 02: RainSonar */}
            {rainsonar && (
              <article className="group space-y-5">
                <Link
                  to={`/work/${rainsonar.slug}`}
                  className="block overflow-hidden border border-[#D8D1C5] bg-[#FFFFFF] transition-all duration-300 group-hover:border-[#292622]"
                  aria-label={`View ${rainsonar.title} case study`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE4D6]">
                    <img
                      src={rainsonar.coverImage}
                      alt={`${rainsonar.title} — Acoustic Signal Processing`}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.015] transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                  </div>
                </Link>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl sm:text-[28px] text-[#292622] font-normal group-hover:text-[#756F65] transition-colors">
                      <Link to={`/work/${rainsonar.slug}`}>{rainsonar.title}</Link>
                    </h3>
                    <span className="font-serif text-xs uppercase tracking-wider text-[#756F65] border border-[#D8D1C5] px-2 py-0.5">
                      Signal Processing
                    </span>
                  </div>

                  <p className="font-serif text-base sm:text-lg text-[#756F65] leading-relaxed">
                    Rainfall-intensity estimation project exploring acoustic signal processing and real-time audio telemetry.
                  </p>

                  <div className="pt-1">
                    <Link
                      to={`/work/${rainsonar.slug}`}
                      className="font-serif italic text-base sm:text-lg text-[#292622] hover:text-[#756F65] inline-flex items-center gap-1 underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622]"
                    >
                      <span>Explore RainSonar</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* Project 03: Business Website Concept */}
            {businessConcept && (
              <article className="group space-y-5">
                <Link
                  to={`/work/${businessConcept.slug}`}
                  className="block overflow-hidden border border-[#D8D1C5] bg-[#FFFFFF] transition-all duration-300 group-hover:border-[#292622]"
                  aria-label={`View ${businessConcept.title} case study`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE4D6]">
                    <img
                      src={businessConcept.coverImage}
                      alt={`${businessConcept.title} — Architectural Systems`}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.015] transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                  </div>
                </Link>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl sm:text-[28px] text-[#292622] font-normal group-hover:text-[#756F65] transition-colors">
                      <Link to={`/work/${businessConcept.slug}`}>{businessConcept.title}</Link>
                    </h3>
                    <span className="font-serif text-xs uppercase tracking-wider text-[#756F65] border border-[#D8D1C5] px-2 py-0.5">
                      Studio Concept
                    </span>
                  </div>

                  <p className="font-serif text-base sm:text-lg text-[#756F65] leading-relaxed">
                    A self-initiated commercial website design concept demonstrating how thoughtful design and responsive development elevate brand presence.
                  </p>

                  <div className="pt-1">
                    <Link
                      to={`/work/${businessConcept.slug}`}
                      className="font-serif italic text-base sm:text-lg text-[#292622] hover:text-[#756F65] inline-flex items-center gap-1 underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622]"
                    >
                      <span>Explore concept</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
                    </Link>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../sections/Hero';
import { PageMeta } from '../components/PageMeta';
import { ProjectPreviewFrame } from '../components/ProjectPreviewFrame';
import { PROJECTS } from '../data/projects';
import { siteConfig } from '../lib/siteConfig';

const CAPABILITIES = [
  {
    title: 'Boutique D2C Storefronts',
    description:
      'Custom, mobile-first stores with Razorpay/UPI and WhatsApp checkout. Zero Shopify bloat or cookie-cutter template limits.',
  },
  {
    title: 'Digital Products & Web Apps',
    description:
      'Fast, scalable web platforms engineered from scratch with modern architectures and clean UX.',
  },
  {
    title: 'Brand & Interactive Design',
    description:
      'Minimalist visual systems and scroll-driven storytelling that make indie brands look established from day one.',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Direction',
    description:
      "We map your brand's story, product flow, and checkout experience before writing a line of code.",
  },
  {
    number: '02',
    title: 'Craft',
    description:
      'Custom design and development—built mobile-first with clean typography and zero bloated plugins.',
  },
  {
    number: '03',
    title: 'Launch',
    description:
      'Handed over ready to take orders, with optional ongoing care as your catalog grows.',
  },
];

export const Home: React.FC = () => {
  return (
    <main className="bg-[#F5F1E7] text-[#292622]">
      <PageMeta
        title="Evorique — Digital experiences that leave a mark."
        description={siteConfig.description}
      />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Selected Work Teaser (Lightweight Static Preview Cards — No iframes on /) */}
      <section className="border-t border-[#D8D1C5] bg-[#F5F1E7] px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-14 sm:space-y-16">
          <div className="flex flex-col gap-4 border-b border-[#D8D1C5] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
                Selected Work
              </p>
              <h2 className="font-serif text-4xl font-normal tracking-tight text-[#292622] sm:text-5xl md:text-6xl">
                Brands we have brought <span className="italic">online.</span>
              </h2>
            </div>

            <Link
              to="/work"
              className="group inline-flex items-center gap-1.5 font-serif italic text-lg text-[#292622] underline underline-offset-4 decoration-[#D8D1C5] transition-colors hover:text-[#756F65] hover:decoration-[#292622]"
            >
              <span>View all work</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-10">
            {PROJECTS.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <Link
                  to={`/work/${project.slug}`}
                  className="block space-y-5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#292622]"
                >
                  <ProjectPreviewFrame project={project} />

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-sans text-[11px] font-medium tracking-wider text-[#756F65]">
                        {project.index}
                      </span>
                      <span className="h-px w-4 bg-[#D8D1C5]" aria-hidden="true" />
                      <span className="font-sans text-[10px] uppercase tracking-[0.12em] text-[#756F65]">
                        {project.filterCategory}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-normal tracking-tight text-[#292622] transition-colors group-hover:text-[#5E584F] sm:text-[28px] sm:leading-[1.12]">
                      {project.title}
                    </h3>

                    <p className="font-sans text-sm leading-relaxed text-[#5E584F] line-clamp-3">
                      {project.summary}
                    </p>

                    <span className="inline-flex items-center gap-1 pt-1 font-serif italic text-base text-[#292622] transition-colors group-hover:text-[#756F65]">
                      <span>View case study</span>
                      <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services Snapshot */}
      <section className="border-t border-[#D8D1C5] bg-[#F5F1E7] px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-12 sm:space-y-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
                What We Build
              </p>
              <h2 className="font-serif text-4xl font-normal tracking-tight text-[#292622] sm:text-5xl md:text-6xl">
                Built around <span className="italic">your brand.</span>
              </h2>
            </div>

            <Link
              to="/services"
              className="group inline-flex items-center gap-1.5 font-serif italic text-lg text-[#292622] underline underline-offset-4 decoration-[#D8D1C5] transition-colors hover:text-[#756F65] hover:decoration-[#292622]"
            >
              <span>Explore services</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#D8D1C5] border-y border-[#D8D1C5] md:grid-cols-3 md:divide-x md:divide-y-0">
            {CAPABILITIES.map((item, idx) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-5 py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0 lg:px-10 lg:py-12"
              >
                <div className="space-y-4">
                  <span className="block font-sans text-[11px] tracking-[0.12em] text-[#756F65]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl font-normal tracking-tight text-[#292622] sm:text-[28px] sm:leading-[1.15]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-[#5E584F] sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Philosophy Split Teaser */}
      <section className="border-t border-[#D8D1C5] bg-[#F5F1E7] px-6 py-24 sm:px-10 sm:py-32 md:py-36 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
                Philosophy
              </p>
              <h2 className="font-serif text-4xl font-normal leading-[1.06] tracking-tight text-[#292622] sm:text-5xl md:text-6xl">
                Good work speaks through the <span className="italic">details.</span>
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-7 lg:pt-7">
              <p className="font-serif text-2xl font-normal leading-[1.48] text-[#3D3934] sm:text-[28px] md:text-[32px]">
                We believe the web deserves more than another forgettable template. Born from evolution, origin, and unique craft, Evorique partners with founders who care about how their work feels online—not just how fast it ships.
              </p>

              <Link
                to="/about"
                className="group inline-flex items-center gap-1.5 font-serif italic text-lg text-[#292622] underline underline-offset-4 decoration-[#D8D1C5] transition-colors hover:text-[#756F65] hover:decoration-[#292622]"
              >
                <span>About the studio</span>
                <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Process Strip Teaser */}
      <section className="border-t border-[#D8D1C5] bg-[#F5F1E7] px-6 py-20 sm:px-10 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
                How We Work
              </p>
              <h2 className="font-serif text-3xl font-normal tracking-tight text-[#292622] sm:text-4xl md:text-5xl">
                Clear, focused, <span className="italic">considered.</span>
              </h2>
            </div>

            <Link
              to="/services#process"
              className="group inline-flex items-center gap-1.5 font-serif italic text-lg text-[#292622] underline underline-offset-4 decoration-[#D8D1C5] transition-colors hover:text-[#756F65] hover:decoration-[#292622]"
            >
              <span>See how we work</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-[#D8D1C5] pt-10 md:grid-cols-3 md:gap-10 lg:gap-14">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="space-y-3">
                <p className="font-sans text-xs tracking-[0.1em] text-[#756F65]">
                  {step.number}{' '}
                  <span className="ml-1.5 font-serif text-2xl font-normal tracking-tight text-[#292622]">
                    {step.title}
                  </span>
                </p>
                <p className="font-sans text-sm leading-relaxed text-[#5E584F] sm:text-[15px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="border-t border-[#D8D1C5] bg-[#F5F1E7] px-6 py-24 sm:px-10 sm:py-32 md:py-36 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-5">
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
              Inquiries
            </p>
            <h2 className="font-serif text-4xl font-normal leading-[1.05] tracking-tight text-[#292622] sm:text-5xl md:text-6xl">
              Have something meaningful to <span className="italic">build?</span>
            </h2>
            <p className="font-sans text-base leading-relaxed text-[#5E584F] sm:text-lg">
              Currently booking founding client slots for boutique D2C storefronts and custom web builds.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-4 sm:w-auto sm:flex-row sm:items-center md:flex-col md:items-end">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center border border-[#292622] bg-[#292622] px-8 py-4 font-serif italic text-lg text-[#F5F1E7] transition-colors duration-200 hover:bg-[#3D3934] sm:text-[19px]"
            >
              Start a project
            </Link>

            <a
              href={`mailto:${siteConfig.email}`}
              className="font-sans text-xs text-[#756F65] underline underline-offset-4 transition-colors hover:text-[#292622]"
            >
              or email {siteConfig.email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

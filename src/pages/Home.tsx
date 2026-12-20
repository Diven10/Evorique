import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Hero } from '../sections/Hero';
import { PageMeta } from '../components/PageMeta';
import { LiveSitePreview } from '../components/LiveSitePreview';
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

      {/* 2. Live Showcase of Brands We Have Brought Online */}
      <section className="border-t border-[#D8D1C5] bg-[#F5F1E7] px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-16 sm:space-y-24">
          <div className="flex flex-col gap-4 border-b border-[#D8D1C5] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-serif text-4xl font-normal tracking-tight text-[#292622] sm:text-5xl md:text-6xl">
              Brands we have brought <span className="italic">online.</span>
            </h2>

            <Link
              to="/work"
              className="group inline-flex items-center gap-1.5 font-serif italic text-lg text-[#292622] underline underline-offset-4 decoration-[#D8D1C5] transition-colors hover:text-[#756F65] hover:decoration-[#292622]"
            >
              <span>View all work</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="space-y-20 sm:space-y-28 lg:space-y-32">
            {PROJECTS.map((project, index) => {
              const isReversed = index % 2 === 1;

              return (
                <article
                  key={project.id}
                  className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Live Website Preview Column */}
                  <div
                    className={`min-w-0 lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <LiveSitePreview
                      url={project.liveUrl}
                      label={project.liveLabel}
                      title={project.title}
                    />
                  </div>

                  {/* Project Details Column */}
                  <div
                    className={`min-w-0 space-y-5 lg:col-span-5 ${
                      isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-sans text-xs font-medium tracking-wider text-[#756F65]">
                        {project.index}
                      </span>
                      <span className="h-px w-5 bg-[#D8D1C5]" aria-hidden="true" />
                      <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-[#756F65]">
                        {project.tag}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl font-normal tracking-tight text-[#292622] sm:text-4xl lg:text-[42px] lg:leading-[1.08]">
                      <Link
                        to={`/work/${project.slug}`}
                        className="transition-colors hover:text-[#5E584F]"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="font-sans text-[15px] leading-relaxed text-[#5E584F] sm:text-base">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                      <Link
                        to={`/work/${project.slug}`}
                        className="group/link inline-flex items-center gap-1 border-b border-[#292622] pb-0.5 font-serif italic text-lg text-[#292622] transition-colors hover:border-[#756F65] hover:text-[#756F65]"
                      >
                        <span>View case study</span>
                        <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover/link:translate-x-1" />
                      </Link>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/ext inline-flex items-center gap-1 font-sans text-sm text-[#756F65] transition-colors hover:text-[#292622]"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5] opacity-70 transition-transform duration-200 group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5" />
                      </a>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/gh inline-flex items-center gap-1 font-sans text-sm text-[#756F65] transition-colors hover:text-[#292622]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5] opacity-70 transition-transform duration-200 group-hover/gh:-translate-y-0.5 group-hover/gh:translate-x-0.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Services Snapshot */}
      <section className="border-t border-[#D8D1C5] bg-[#F5F1E7] px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-12 sm:space-y-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-serif text-4xl font-normal tracking-tight text-[#292622] sm:text-5xl md:text-6xl">
              Built around <span className="italic">your brand.</span>
            </h2>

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

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { LiveSitePreview } from '../components/LiveSitePreview';
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilterCategory,
} from '../data/projects';

export const Work: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterCategory === activeFilter);

  return (
    <main className="bg-[#F5F1E7] pt-32 pb-24 px-6 sm:pt-40 sm:px-10 md:pt-44 lg:px-12">
      <PageMeta
        title="Our Work — Evorique"
        description="Live web experiences, boutique showcases, and event platforms crafted by Evorique."
      />

      <div className="mx-auto max-w-7xl space-y-14 sm:space-y-20">
        {/* Header */}
        <header className="max-w-3xl space-y-4">
          <h1 className="font-serif text-5xl font-normal leading-[1.03] tracking-tight text-[#292622] sm:text-6xl md:text-7xl">
            Our <span className="italic">work.</span>
          </h1>
          <p className="font-sans text-base leading-relaxed text-[#5E584F] sm:text-lg">
            Brands, portals, and event platforms we have brought online—built for clarity, speed, and lasting presence.
          </p>
        </header>

        {/* Client-side Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 border-y border-[#D8D1C5] py-4 sm:gap-3"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`cursor-pointer border px-4 py-1.5 font-sans text-xs tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'border-[#292622] bg-[#292622] text-[#F5F1E7]'
                    : 'border-[#D8D1C5] bg-transparent text-[#5E584F] hover:border-[#292622] hover:text-[#292622]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Alternating 2-Column Live-Preview Showcase */}
        <div className="space-y-20 sm:space-y-28 lg:space-y-32">
          {visibleProjects.map((project, index) => {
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

                  <h2 className="font-serif text-3xl font-normal tracking-tight text-[#292622] sm:text-4xl lg:text-[42px] lg:leading-[1.08]">
                    <Link
                      to={`/work/${project.slug}`}
                      className="transition-colors hover:text-[#5E584F]"
                    >
                      {project.title}
                    </Link>
                  </h2>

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

        {/* Bottom CTA */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-[#D8D1C5] pt-14 sm:flex-row sm:items-end">
          <div className="max-w-md space-y-2">
            <h2 className="font-serif text-3xl font-normal text-[#292622] sm:text-4xl">
              Ready to build yours<span className="italic">?</span>
            </h2>
            <p className="font-sans text-sm text-[#5E584F]">
              Booking founding client slots for boutique D2C storefronts and custom web builds.
            </p>
          </div>
          <Link
            to="/contact"
            className="border border-[#292622] bg-[#292622] px-7 py-3.5 font-serif italic text-lg text-[#F5F1E7] transition-colors hover:bg-[#3D3934]"
          >
            Start a project
          </Link>
        </div>
      </div>
    </main>
  );
};

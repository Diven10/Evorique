import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProjectPreviewFrame } from '../components/ProjectPreviewFrame';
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
        title="Selected Work — Evorique"
        description="Selected web experiences, boutique showcases, and full-stack digital products crafted by Evorique."
      />

      <div className="mx-auto max-w-7xl space-y-14 sm:space-y-18">
        {/* Header */}
        <header className="space-y-5 max-w-3xl">
          <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
            Archive
          </p>
          <h1 className="font-serif text-5xl font-normal leading-[1.03] tracking-tight text-[#292622] sm:text-6xl md:text-7xl">
            Selected work<span className="italic">.</span>
          </h1>
          <p className="font-sans text-base leading-relaxed text-[#5E584F] sm:text-lg">
            Template-free storefronts, interactive portals, and digital products built for clarity, speed, and lasting presence.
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

        {/* 2-Column Editorial Archive Grid */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className={`group flex flex-col space-y-6 ${
                index === 2 && activeFilter === 'All'
                  ? 'md:col-span-2 md:grid md:grid-cols-12 md:items-center md:gap-12 md:space-y-0'
                  : ''
              }`}
            >
              <Link
                to={`/work/${project.slug}`}
                className={`block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#292622] ${
                  index === 2 && activeFilter === 'All' ? 'md:col-span-7' : ''
                }`}
              >
                <ProjectPreviewFrame project={project} />
              </Link>

              <div
                className={`space-y-4 ${
                  index === 2 && activeFilter === 'All' ? 'md:col-span-5' : ''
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

                <h2 className="font-serif text-3xl font-normal tracking-tight text-[#292622] sm:text-4xl">
                  <Link
                    to={`/work/${project.slug}`}
                    className="transition-colors hover:text-[#5E584F]"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="font-sans text-sm leading-relaxed text-[#5E584F] sm:text-[15px]">
                  {project.summary}
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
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
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-200 group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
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

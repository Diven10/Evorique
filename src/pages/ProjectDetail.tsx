import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { LiveSitePreview } from '../components/LiveSitePreview';
import { getProjectBySlug, getNextProject } from '../data/projects';
import { NotFound } from './NotFound';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFound />;
  }

  const nextProject = getNextProject(project.slug);

  return (
    <main className="bg-[#F5F1E7] pt-28 pb-24 px-6 sm:pt-36 sm:px-10 md:pt-40 lg:px-12">
      <PageMeta
        title={`${project.title} — Evorique`}
        description={project.summary}
      />

      <div className="mx-auto max-w-6xl space-y-14 sm:space-y-20">
        {/* Breadcrumb Back Link */}
        <div>
          <Link
            to="/work"
            className="group inline-flex items-center gap-1.5 font-sans text-xs tracking-wide text-[#756F65] transition-colors hover:text-[#292622]"
          >
            <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Work</span>
          </Link>
        </div>

        {/* Hero Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-sans text-xs font-medium tracking-wider text-[#756F65]">
              {project.index}
            </span>
            <span className="h-px w-6 bg-[#D8D1C5]" aria-hidden="true" />
            <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
              {project.tag}
            </span>
          </div>

          <h1 className="font-serif text-4xl font-normal leading-[1.05] tracking-tight text-[#292622] sm:text-5xl md:text-6xl lg:text-7xl">
            {project.title}
          </h1>

          <p className="max-w-3xl font-serif text-xl leading-relaxed text-[#5E584F] sm:text-2xl">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 border border-[#292622] bg-[#292622] px-6 py-3 font-serif italic text-lg text-[#F5F1E7] transition-colors hover:bg-[#3D3934]"
            >
              <span>Live Site</span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 border-b border-[#D8D1C5] pb-0.5 font-sans text-sm text-[#5E584F] transition-colors hover:border-[#292622] hover:text-[#292622]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        </header>

        {/* Hairline-Divided Metadata Bar */}
        <div className="grid grid-cols-1 divide-y divide-[#D8D1C5] border-y border-[#D8D1C5] sm:grid-cols-2 sm:divide-y-0 sm:gap-y-0 lg:grid-cols-4">
          <div className="space-y-1 py-5 sm:pr-6 lg:border-r lg:border-[#D8D1C5]">
            <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#756F65]">
              Project
            </p>
            <p className="font-serif text-lg text-[#292622]">{project.title}</p>
          </div>
          <div className="space-y-1 py-5 sm:pl-6 lg:border-r lg:border-[#D8D1C5] lg:px-6">
            <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#756F65]">
              Focus
            </p>
            <p className="font-serif text-lg text-[#292622]">{project.focus}</p>
          </div>
          <div className="space-y-1 py-5 sm:border-t sm:border-[#D8D1C5] sm:pr-6 lg:border-r lg:border-t-0 lg:px-6">
            <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#756F65]">
              Deliverable
            </p>
            <p className="font-serif text-lg text-[#292622]">{project.deliverable}</p>
          </div>
          <div className="space-y-1 py-5 sm:border-t sm:border-[#D8D1C5] sm:pl-6 lg:border-t-0">
            <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#756F65]">
              Live URL
            </p>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-sans text-sm text-[#292622] underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622]"
            >
              <span className="truncate">{project.liveLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 flex-shrink-0 stroke-[1.5]" />
            </a>
          </div>
        </div>

        {/* Full-Width Live Interactive Website Preview */}
        <section className="space-y-3" aria-label="Live website preview">
          <LiveSitePreview
            url={project.liveUrl}
            label={project.liveLabel}
            title={project.title}
          />
          <p className="font-sans text-xs text-[#756F65]">
            Preview is locked by default so page scrolling stays smooth. Click{' '}
            <span className="text-[#292622]">Interact</span> to browse inside the frame, or{' '}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#292622] underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622]"
            >
              Open ↗
            </a>{' '}
            if the embedded site scrolls differently and you want to view the full live experience.
          </p>
        </section>

        {/* Editorial Case Study Body */}
        <div className="divide-y divide-[#D8D1C5] border-t border-[#D8D1C5]">
          {/* The Brief */}
          <section className="grid grid-cols-1 gap-6 py-12 sm:py-16 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
                01 · Context
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#292622]">
                The Brief
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="font-serif text-xl leading-[1.6] text-[#3D3934] sm:text-2xl">
                {project.brief}
              </p>
            </div>
          </section>

          {/* Approach & Architecture */}
          <section className="grid grid-cols-1 gap-6 py-12 sm:py-16 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
                02 · Execution
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#292622]">
                Approach &amp; Architecture
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="font-serif text-xl leading-[1.6] text-[#3D3934] sm:text-2xl">
                {project.approach}
              </p>
            </div>
          </section>

          {/* Key Highlights */}
          <section className="grid grid-cols-1 gap-6 py-12 sm:py-16 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
                03 · Details
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#292622]">
                Key Highlights
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-8 md:col-span-8 sm:grid-cols-3">
              {project.highlights.map((item, idx) => (
                <div key={item.title} className="space-y-2">
                  <span className="font-sans text-[10px] tracking-[0.12em] text-[#756F65]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-xl font-normal text-[#292622]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-[#5E584F]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Bottom Navigation: CTA + Next Project */}
        <div className="space-y-12 border-t border-[#D8D1C5] pt-14">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <p className="font-serif text-2xl text-[#292622] sm:text-3xl">
              Want something similar for your brand<span className="italic">?</span>
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-1.5 border border-[#292622] bg-[#292622] px-6 py-3 font-serif italic text-lg text-[#F5F1E7] transition-colors hover:bg-[#3D3934]"
            >
              <span>Start a project</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <Link
            to={`/work/${nextProject.slug}`}
            className="group flex flex-col gap-3 border-t border-[#D8D1C5] pt-10 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="space-y-1">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
                Next Project · {nextProject.index}
              </p>
              <p className="font-serif text-3xl font-normal tracking-tight text-[#292622] transition-all group-hover:italic sm:text-5xl">
                {nextProject.title}
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 font-serif italic text-lg text-[#292622] transition-transform duration-200 group-hover:translate-x-1">
              <span>View case study</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5]" />
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
};

import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Code2, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { BRAND } from '../config/brand';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const project = PROJECTS.find((p) => p.slug === slug || p.id === slug);

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const nextProject = PROJECTS.find((p) => p.id === project.nextProjectId) || PROJECTS[0];

  return (
    <article className="min-h-screen bg-[#F5F1E7] text-[#292622] pt-32 sm:pt-40 pb-24 px-6 sm:px-10 lg:px-12">
      <div className="max-w-5xl mx-auto space-y-16 sm:space-y-20">
        {/* Navigation Back */}
        <div className="flex items-center justify-between border-b border-[#D8D1C5] pb-6">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-serif italic text-lg text-[#756F65] hover:text-[#292622] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 stroke-[1.5]" />
            <span>Back to selected work</span>
          </Link>

          <div className="font-serif italic text-base text-[#756F65]">
            Project {project.number} / {String(PROJECTS.length).padStart(3, '0')}
          </div>
        </div>

        {/* Project Header */}
        <div className="space-y-6 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="font-serif text-xs uppercase tracking-wider text-[#756F65] border border-[#D8D1C5] px-2.5 py-1">
              {project.statusBadge}
            </span>
            <span className="font-serif italic text-sm text-[#756F65]">
              {project.category}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#292622] tracking-tight leading-[1.02]">
            {project.title}
          </h1>

          <p className="font-serif text-xl sm:text-2xl text-[#756F65] leading-relaxed">
            {project.summary}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap gap-4 pt-2">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934] font-serif italic text-base px-6 py-2.5 transition-colors"
              >
                <span>Launch System</span>
                <ExternalLink className="w-4 h-4 stroke-[1.5]" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#D8D1C5] bg-[#FFFFFF] text-[#292622] hover:border-[#292622] font-serif italic text-base px-6 py-2.5 transition-colors"
              >
                <span>Repository</span>
                <Code2 className="w-4 h-4 stroke-[1.5]" />
              </a>
            )}
          </div>
        </div>

        {/* Key Metrics */}
        {project.metrics && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-b border-[#D8D1C5] py-8">
            {project.metrics.map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="font-serif text-xs uppercase tracking-wider text-[#756F65]">
                  {m.label}
                </div>
                <div className="font-serif text-2xl sm:text-3xl text-[#292622] font-normal">
                  {m.value}
                </div>
                {m.sublabel && (
                  <div className="font-serif italic text-xs text-[#756F65]">
                    {m.sublabel}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Large Cover Image */}
        <div className="overflow-hidden border border-[#D8D1C5] bg-[#FFFFFF]">
          <img
            src={project.coverImage}
            alt={`${project.title} Interface`}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Context & Problem Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pt-8 border-t border-[#D8D1C5]">
          <div className="lg:col-span-4 space-y-2">
            <p className="font-serif italic text-base text-[#756F65]">
              Background
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal tracking-tight">
              The Context &amp; Challenge
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="font-serif text-xl sm:text-2xl text-[#756F65] leading-relaxed">
              {project.contextProblem}
            </p>

            <div className="space-y-3 pt-2">
              <h3 className="font-serif text-lg text-[#292622]">
                Key Objectives
              </h3>
              <ul className="space-y-2.5">
                {project.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3 font-serif text-lg text-[#756F65]">
                    <CheckCircle2 className="w-5 h-5 text-[#292622] flex-shrink-0 mt-0.5 stroke-[1.5]" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Technical Approach & Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pt-12 border-t border-[#D8D1C5]">
          <div className="lg:col-span-4 space-y-2">
            <p className="font-serif italic text-base text-[#756F65]">
              Execution
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal tracking-tight">
              Design &amp; Engineering
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="font-serif text-xl sm:text-2xl text-[#756F65] leading-relaxed">
              {project.designAndTechnicalApproach}
            </p>

            <div className="space-y-3 pt-2">
              <h3 className="font-serif text-lg text-[#292622]">
                Contributions &amp; Scope
              </h3>
              <div className="space-y-3">
                {project.roleAndContributions.map((role, i) => (
                  <div key={i} className="border-l border-[#D8D1C5] pl-4 space-y-1">
                    <p className="font-serif text-lg text-[#756F65]">{role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="pt-12 border-t border-[#D8D1C5] space-y-8">
          <div className="space-y-2">
            <p className="font-serif italic text-base text-[#756F65]">
              Breakdown
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal tracking-tight">
              Key Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.keyFeatures.map((feat) => (
              <div
                key={feat.title}
                className="border border-[#D8D1C5] bg-[#FFFFFF] p-8 space-y-3"
              >
                <h3 className="font-serif text-2xl text-[#292622] font-normal">
                  {feat.title}
                </h3>
                <p className="font-serif text-base sm:text-lg text-[#756F65] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="pt-12 border-t border-[#D8D1C5] space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#292622] font-normal">
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="border border-[#D8D1C5] bg-[#FFFFFF] font-serif text-base text-[#292622] px-3.5 py-1.5"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Additional Images if available */}
        {project.additionalImages && project.additionalImages.length > 0 && (
          <div className="pt-12 border-t border-[#D8D1C5] space-y-8">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#292622] font-normal">
              Documentation &amp; Views
            </h2>
            <div className="space-y-10">
              {project.additionalImages.map((img, i) => (
                <figure key={i} className="space-y-3">
                  <div className="border border-[#D8D1C5] bg-[#FFFFFF] overflow-hidden">
                    <img
                      src={img.url}
                      alt={img.caption}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="font-serif italic text-sm text-[#756F65]">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Next Project Navigation */}
        <div className="pt-16 border-t border-[#D8D1C5]">
          <p className="font-serif italic text-base text-[#756F65] mb-4">
            Next Project
          </p>

          <Link
            to={`/work/${nextProject.slug}`}
            className="group block border border-[#D8D1C5] bg-[#FFFFFF] hover:border-[#292622] p-8 sm:p-12 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <div className="space-y-2">
                <span className="font-serif text-xs uppercase tracking-wider text-[#756F65]">
                  Project {nextProject.number}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#292622] group-hover:text-[#756F65] font-normal transition-colors">
                  {nextProject.title}
                </h3>
                <p className="font-serif text-base sm:text-lg text-[#756F65] max-w-xl">
                  {nextProject.shortDescription}
                </p>
              </div>

              <div className="font-serif italic text-lg text-[#292622] inline-flex items-center gap-1 group-hover:underline underline-offset-4">
                <span>View project</span>
                <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
              </div>
            </div>
          </Link>
        </div>

        {/* Commission CTA */}
        <div className="border-t border-[#D8D1C5] pt-16 flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal">
              Have a similar build in mind?
            </h2>
            <p className="font-serif italic text-lg text-[#756F65]">
              Let's explore how we can bring it to life.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934] font-serif italic text-lg px-8 py-3.5 transition-colors"
            >
              Start a project
            </Link>
            <a
              href={`mailto:${BRAND.email}`}
              className="font-serif text-base text-[#756F65] hover:text-[#292622] underline underline-offset-4"
            >
              {BRAND.email}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

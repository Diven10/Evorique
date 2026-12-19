import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProjectLens } from '../components/ProjectLens';
import { PROJECTS } from '../data/projects';

export const Work: React.FC = () => {
  return (
    <div className="pt-32 sm:pt-40 md:pt-48 pb-24 px-6 sm:px-10 lg:px-12 bg-[#F5F1E7]">
      <div className="max-w-6xl mx-auto space-y-20 sm:space-y-28">
        {/* Page Header */}
        <div className="space-y-5 max-w-3xl">
          <p className="font-serif italic text-base sm:text-lg text-[#756F65]">
            Portfolio &amp; Selected Projects
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal text-[#292622] tracking-tight leading-[1.02]">
            Selected work<span className="italic">.</span>
          </h1>
          <p className="font-serif text-xl sm:text-2xl text-[#756F65] leading-relaxed">
            Digital projects shaped by curiosity, thoughtful design, and careful execution. Each case study documents the design decisions, engineering architecture, and technical challenges involved.
          </p>
        </div>

        {/* Project Gallery */}
        <div className="space-y-20 sm:space-y-28">
          {PROJECTS.map((project, index) => {
            const isFeatured = index === 0;
            return (
              <article key={project.id} className="group space-y-6">
                <Link
                  to={`/work/${project.slug}`}
                  className="block overflow-hidden border border-[#D8D1C5] bg-[#FFFFFF] transition-all duration-300 group-hover:border-[#292622]"
                  aria-label={`View ${project.title} case study`}
                >
                  <ProjectLens badgeNumber={`№ ${project.number}`} label="Explore Case Study">
                    <div className={`${isFeatured ? 'aspect-[16/9]' : 'aspect-[16/10]'} w-full overflow-hidden bg-[#EAE4D6]`}>
                      <img
                        src={project.coverImage}
                        alt={`${project.title} — ${project.category}`}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.015] transition-transform duration-700 ease-out"
                        loading={isFeatured ? 'eager' : 'lazy'}
                      />
                    </div>
                  </ProjectLens>
                </Link>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pt-2">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h2 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal group-hover:text-[#756F65] transition-colors">
                        <Link to={`/work/${project.slug}`}>{project.title}</Link>
                      </h2>
                      <span className="font-serif italic text-base text-[#756F65]">
                        — {project.shortDescription}
                      </span>
                    </div>
                    <p className="font-serif text-lg sm:text-xl text-[#756F65] max-w-3xl leading-relaxed">
                      {project.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="font-serif text-xs text-[#756F65] border border-[#D8D1C5] px-2.5 py-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-shrink-0 pt-2 sm:pt-0">
                    <span className="font-serif text-xs uppercase tracking-wider text-[#756F65] border border-[#D8D1C5] px-2.5 py-1">
                      {project.category.split('/')[0].trim()}
                    </span>
                    <Link
                      to={`/work/${project.slug}`}
                      className="font-serif italic text-lg text-[#292622] hover:text-[#756F65] inline-flex items-center gap-1 group-hover:underline underline-offset-4"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing CTA */}
        <div className="border-t border-[#D8D1C5] pt-16 flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal">
              Have something meaningful to build?
            </h2>
            <p className="font-serif italic text-lg text-[#756F65]">
              Let's explore how we can bring it to life.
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

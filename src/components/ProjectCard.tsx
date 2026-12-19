import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Activity } from 'lucide-react';
import { Project } from '../data/projects';
import { SectionLabel } from './SectionLabel';
import { ImpactMark } from './ImpactMark';

interface ProjectCardProps {
  project: Project;
  layoutVariant?: 'editorial-large' | 'split-reversed' | 'monograph';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  layoutVariant = 'editorial-large',
}) => {

  if (layoutVariant === 'editorial-large') {
    // 001 ASTERIA: Grand horizontal editorial layout
    return (
      <article className="group relative border border-white/10 bg-ink-surface hover:border-lime/50 transition-all duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Visual Showcase */}
          <div className="lg:col-span-7 overflow-hidden relative bg-black border-b lg:border-b-0 lg:border-r border-white/10 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto flex items-center justify-center">
            <img
              src={project.coverImage}
              alt={`${project.title} Interface preview`}
              className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              loading="lazy"
            />
            {/* Live Indicator overlay */}
            <div className="absolute top-4 left-4 bg-ink/90 backdrop-blur border border-white/10 px-3 py-1 font-mono text-[11px] text-ivory flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
              <span>{project.statusBadge}</span>
            </div>
          </div>

          {/* Editorial Content */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <SectionLabel number={project.number} label={project.category} />
                <ImpactMark size="xs" color="lime" className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div>
                <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory tracking-tight group-hover:text-lime transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-stone text-sm sm:text-base leading-relaxed font-sans">
                  {project.shortDescription}
                </p>
              </div>

              {/* Real Metrics Grid */}
              {project.metrics && (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {project.metrics.slice(0, 4).map((m) => (
                    <div key={m.label} className="p-3 bg-black/40 border border-white/5">
                      <div className="font-mono text-xs text-stone">{m.label}</div>
                      <div className="font-mono text-lg font-bold text-ivory mt-0.5">{m.value}</div>
                      {m.sublabel && (
                        <div className="text-[10px] text-stone/80 truncate mt-0.5">{m.sublabel}</div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-8 border-t border-white/10 flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] text-stone bg-white/5 px-2.5 py-1 border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                to={`/work/${project.slug}`}
                className="inline-flex items-center gap-2 bg-lime text-ink font-mono text-xs font-semibold uppercase tracking-wider px-5 py-3 hover:bg-lime-hover transition-colors flex-shrink-0"
              >
                <span>Explore Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (layoutVariant === 'split-reversed') {
    // 002 RAINSONAR: Reversed composition with dark telemetry focus
    return (
      <article className="group relative border border-white/10 bg-ink-surface hover:border-lime/50 transition-all duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Editorial Content on Left */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between order-2 lg:order-1 border-t lg:border-t-0 lg:border-r border-white/10">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <SectionLabel number={project.number} label={project.category} />
                <Activity className="w-3.5 h-3.5 text-lime" />
              </div>

              <div>
                <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory tracking-tight group-hover:text-lime transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-stone text-sm sm:text-base leading-relaxed font-sans">
                  {project.shortDescription}
                </p>
              </div>

              {/* Research Metrics */}
              {project.metrics && (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {project.metrics.slice(0, 4).map((m) => (
                    <div key={m.label} className="p-3 bg-black/40 border border-white/5">
                      <div className="font-mono text-xs text-stone">{m.label}</div>
                      <div className="font-mono text-lg font-bold text-lime mt-0.5">{m.value}</div>
                      {m.sublabel && (
                        <div className="text-[10px] text-stone/80 truncate mt-0.5">{m.sublabel}</div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-8 border-t border-white/10 flex items-center justify-between">
              <span className="font-mono text-xs text-stone uppercase tracking-wider">
                EXPLORATORY RESEARCH
              </span>

              <Link
                to={`/work/${project.slug}`}
                className="inline-flex items-center gap-2 bg-transparent text-ivory border border-ivory/30 font-mono text-xs font-semibold uppercase tracking-wider px-5 py-3 hover:border-lime hover:text-lime hover:bg-lime/5 transition-all flex-shrink-0"
              >
                <span>Explore Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Visual Showcase on Right */}
          <div className="lg:col-span-7 overflow-hidden relative bg-black aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto flex items-center justify-center order-1 lg:order-2">
            <img
              src={project.coverImage}
              alt={`${project.title} Signal Processing Interface`}
              className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute top-4 right-4 bg-ink/90 backdrop-blur border border-white/10 px-3 py-1 font-mono text-[11px] text-ivory flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-lime"></span>
              <span>{project.statusBadge}</span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // 003 BUSINESS WEBSITE CONCEPT: Architectural Monograph presentation
  return (
    <article className="group relative border border-white/10 bg-ink-surface hover:border-lime/50 transition-all duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 overflow-hidden relative bg-black border-b lg:border-b-0 lg:border-r border-white/10 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto flex items-center justify-center">
          <img
            src={project.coverImage}
            alt={`${project.title} Concept Showcase`}
            className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute top-4 left-4 bg-ink/90 backdrop-blur border border-white/10 px-3 py-1 font-mono text-[11px] text-ivory flex items-center gap-2">
            <ImpactMark size="xs" color="lime" />
            <span>{project.statusBadge}</span>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <SectionLabel number={project.number} label={project.category} />
              <span className="font-mono text-xs text-lime">99/100 SPEED</span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory tracking-tight group-hover:text-lime transition-colors">
                {project.title}
              </h3>
              <p className="mt-3 text-stone text-sm sm:text-base leading-relaxed font-sans">
                {project.shortDescription}
              </p>
            </div>

            <div className="p-4 bg-black/40 border border-white/5 space-y-2 font-mono text-xs text-stone">
              <div className="text-ivory font-semibold uppercase">Agency Intent:</div>
              <p className="text-stone-light">
                Demonstrates the high-conversion editorial layouts, custom calculators, and clean engineering Evorique builds for client engagements.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] text-stone bg-white/5 px-2.5 py-1 border border-white/5"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              to={`/work/${project.slug}`}
              className="inline-flex items-center gap-2 bg-lime text-ink font-mono text-xs font-semibold uppercase tracking-wider px-5 py-3 hover:bg-lime-hover transition-colors flex-shrink-0"
            >
              <span>Explore Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

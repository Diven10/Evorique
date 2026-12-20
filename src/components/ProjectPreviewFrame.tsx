import React, { useState } from 'react';
import type { Project } from '../data/projects';

interface ProjectPreviewFrameProps {
  project: Project;
  className?: string;
}

/**
 * Static 16:10 editorial browser-frame preview card used on `/` and `/work`.
 * Loads local screenshot from `/images/projects/<slug>.png` when available,
 * and gracefully falls back to a styled typographic editorial frame.
 */
export const ProjectPreviewFrame: React.FC<ProjectPreviewFrameProps> = ({
  project,
  className = '',
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      className={`w-full overflow-hidden border border-[#D8D1C5] bg-[#FAF7F0] transition-colors duration-300 group-hover:border-[#292622]/45 ${className}`}
    >
      {/* Subtle Browser Chrome Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#D8D1C5]/80 bg-[#FAF7F0] px-3 py-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex flex-shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D8D1C5]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D8D1C5]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D8D1C5]" />
          </div>
          <span className="truncate font-sans text-[11px] tracking-tight text-[#756F65]">
            {project.liveLabel}
          </span>
        </div>

        <span className="flex-shrink-0 font-sans text-[10px] tracking-[0.12em] uppercase text-[#756F65]">
          {project.index}
        </span>
      </div>

      {/* 16:10 Preview Body */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE4D6]">
        {!imageFailed ? (
          <img
            src={project.imagePath}
            alt={`${project.title} — preview`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          /* Graceful Styled Typographic Fallback Card */
          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F5F1E7] via-[#EFE9DC] to-[#E6DEC9] p-6 sm:p-8 transition-transform duration-500 ease-out group-hover:scale-[1.015]">
            <div className="flex items-start justify-between gap-4">
              <span className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#756F65]">
                {project.filterCategory}
              </span>
              <span className="font-serif italic text-sm text-[#756F65]">
                № {project.index}
              </span>
            </div>

            <div className="space-y-2">
              <p className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-normal leading-[1.06] tracking-tight text-[#292622]">
                {project.title}
              </p>
              <div className="h-px w-10 bg-[#292622]/25" aria-hidden="true" />
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="truncate font-sans text-[11px] text-[#756F65]">
                {project.liveLabel}
              </span>
              <span className="flex-shrink-0 font-serif italic text-xs text-[#292622]">
                Case study →
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

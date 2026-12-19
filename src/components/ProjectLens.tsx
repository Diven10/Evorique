import React, { useState, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ProjectLensProps {
  children: React.ReactNode;
  label?: string;
  badgeNumber?: string;
  className?: string;
}

export const ProjectLens: React.FC<ProjectLensProps> = ({
  children,
  label = 'Explore Case Study',
  badgeNumber,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden cursor-pointer ${className}`}
    >
      {children}

      {/* Floating Curator's Lens Badge (Desktop Only) */}
      <div
        className="pointer-events-none absolute z-30 hidden md:block transition-opacity duration-300 ease-out"
        style={{
          left: `${coords.x}px`,
          top: `${coords.y}px`,
          transform: 'translate(-50%, -50%)',
          opacity: isHovered ? 1 : 0,
        }}
        aria-hidden="true"
      >
        <div className="bg-[#292622]/95 backdrop-blur-sm text-[#F5F1E7] border border-[#F5F1E7]/20 shadow-xl px-4 py-2 font-serif italic text-xs tracking-wide flex items-center gap-1.5 whitespace-nowrap">
          {badgeNumber && (
            <span className="font-sans text-[10px] text-[#D8D1C5] font-normal not-italic tracking-wider mr-1">
              {badgeNumber}
            </span>
          )}
          <span>{label}</span>
          <ArrowUpRight className="w-3 h-3 stroke-[1.5]" />
        </div>
      </div>
    </div>
  );
};

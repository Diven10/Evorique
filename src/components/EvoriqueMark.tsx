import React from 'react';

interface EvoriqueMarkProps {
  className?: string;
  title?: string;
}

/**
 * Symmetrical mirrored-E monogram emblem for Evorique.
 * Monochrome currentColor so it pairs cleanly with the EVORIQUE wordmark.
 */
export const EvoriqueMark: React.FC<EvoriqueMarkProps> = ({
  className = 'w-5 h-5',
  title,
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden={title ? undefined : true}
    role={title ? 'img' : undefined}
  >
    {title && <title>{title}</title>}
    <g
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      <line x1="16" y1="6" x2="16" y2="26" />
      <line x1="5" y1="6" x2="27" y2="6" />
      <line x1="8" y1="16" x2="24" y2="16" />
      <line x1="5" y1="26" x2="27" y2="26" />
    </g>
  </svg>
);

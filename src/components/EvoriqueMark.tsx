import React from 'react';

interface EvoriqueMarkProps {
  className?: string;
  alt?: string;
}

/**
 * Official Evorique brand emblem (symmetrical mirrored-E monogram in terracotta).
 */
export const EvoriqueMark: React.FC<EvoriqueMarkProps> = ({
  className = 'w-6 h-6',
  alt = '',
}) => (
  <img
    src="/images/evorique-mark.png"
    alt={alt}
    className={`object-contain select-none flex-shrink-0 ${className}`}
    draggable={false}
    aria-hidden={alt === '' ? true : undefined}
  />
);

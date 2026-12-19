import React from 'react';

interface ImpactMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  className?: string;
  color?: 'lime' | 'ivory' | 'ink' | 'stone' | 'current';
  variant?: 'faceted' | 'minimal' | 'crosshair';
  animate?: boolean;
}

export const ImpactMark: React.FC<ImpactMarkProps> = ({
  size = 'md',
  className = '',
  color = 'lime',
  variant = 'faceted',
  animate = false,
}) => {
  const sizeMap = {
    xs: 14,
    sm: 18,
    md: 24,
    lg: 36,
    xl: 52,
  };

  const pixelSize = typeof size === 'number' ? size : sizeMap[size];

  const colorMap = {
    lime: '#D9FF43',
    ivory: '#F4F1E8',
    ink: '#171717',
    stone: '#8C8C84',
    current: 'currentColor',
  };

  const fillColor = colorMap[color];

  return (
    <svg
      width={pixelSize}
      height={pixelSize}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block flex-shrink-0 ${animate ? 'hover:rotate-45 transition-transform duration-500 ease-out' : ''} ${className}`}
      aria-hidden="true"
    >
      {variant === 'faceted' && (
        <g fill={fillColor}>
          {/* North Point */}
          <polygon points="24,2 27,19 24,16 21,19" />
          {/* South Point */}
          <polygon points="24,46 27,29 24,32 21,29" />
          {/* East Point */}
          <polygon points="46,24 29,27 32,24 29,21" />
          {/* West Point */}
          <polygon points="2,24 19,27 16,24 19,21" />
          {/* Diagonal NE */}
          <polygon points="40,8 28,20 31,17 34,14" />
          {/* Diagonal SW */}
          <polygon points="8,40 20,28 17,31 14,34" />
          {/* Diagonal NW */}
          <polygon points="8,8 20,20 17,17 14,14" />
          {/* Diagonal SE */}
          <polygon points="40,40 28,28 31,31 34,34" />
          {/* Central Aperture Ring */}
          <circle cx="24" cy="24" r="3" fill="none" stroke={fillColor} strokeWidth="2" />
        </g>
      )}

      {variant === 'minimal' && (
        <g stroke={fillColor} strokeWidth="2.5" strokeLinecap="square">
          <line x1="24" y1="4" x2="24" y2="44" />
          <line x1="4" y1="24" x2="44" y2="24" />
          <line x1="10" y1="10" x2="38" y2="38" />
          <line x1="10" y1="38" x2="38" y2="10" />
        </g>
      )}

      {variant === 'crosshair' && (
        <g stroke={fillColor} strokeWidth="2">
          <circle cx="24" cy="24" r="14" fill="none" strokeDasharray="3 3" />
          <line x1="24" y1="2" x2="24" y2="12" />
          <line x1="24" y1="36" x2="24" y2="46" />
          <line x1="2" y1="24" x2="12" y2="24" />
          <line x1="36" y1="24" x2="46" y2="24" />
          <circle cx="24" cy="24" r="2.5" fill={fillColor} />
        </g>
      )}
    </svg>
  );
};

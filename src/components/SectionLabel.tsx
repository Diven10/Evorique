import React from 'react';
import { ImpactMark } from './ImpactMark';

interface SectionLabelProps {
  number?: string;
  label: string;
  light?: boolean;
  className?: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  number,
  label,
  light = false,
  className = '',
}) => {
  return (
    <div className={`flex items-center flex-wrap gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest ${className}`}>
      <ImpactMark size="xs" color={light ? 'ink' : 'lime'} />
      {number && (
        <span className={light ? 'text-stone-dark font-semibold' : 'text-stone font-semibold'}>
          {number}
        </span>
      )}
      {number && <span className={light ? 'text-border-dark/40' : 'text-border-dark'}>/</span>}
      <span className={light ? 'text-ink font-medium' : 'text-ivory/80 font-medium'}>
        {label}
      </span>
    </div>
  );
};

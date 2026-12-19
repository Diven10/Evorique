import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  to?: string;
  onClick?: () => void;
  icon?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  onClick,
  icon = false,
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const baseStyles =
    'group relative inline-flex items-center justify-center font-serif italic transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#292622] disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const sizeStyles = {
    sm: 'px-5 py-2 text-base gap-1.5',
    md: 'px-7 py-3 text-lg sm:text-[19px] gap-2',
    lg: 'px-9 py-4 text-xl gap-2.5',
  };

  const variantStyles = {
    primary:
      'border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934]',
    secondary:
      'border border-[#292622] bg-transparent text-[#292622] hover:bg-[#292622] hover:text-[#F5F1E7]',
    outline:
      'border border-[#D8D1C5] bg-transparent text-[#292622] hover:border-[#292622]',
    ghost:
      'bg-transparent text-[#292622] hover:text-[#756F65] underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622] p-0',
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClasses} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    const isAnchor = href.startsWith('#');
    return (
      <a
        href={href}
        className={combinedClasses}
        onClick={onClick}
        {...(!isAnchor ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
    >
      {content}
    </button>
  );
};

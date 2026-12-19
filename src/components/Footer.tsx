import React from 'react';
import { BRAND } from '../config/brand';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F5F1E7] border-t border-[#D8D1C5] py-8 sm:py-10 text-[#292622]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="font-sans text-xs sm:text-[13px] text-[#756F65]">
          &copy; 2026 {BRAND.name}
        </p>

        {/* Direct Email */}
        <a
          href={`mailto:${BRAND.email}`}
          className="font-sans text-xs sm:text-[13px] text-[#292622] hover:text-[#756F65] underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622] transition-colors"
        >
          {BRAND.email}
        </a>

        {/* Clean Social Links */}
        <div className="flex items-center gap-6">
          {BRAND.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs sm:text-[13px] text-[#756F65] hover:text-[#292622] transition-colors"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

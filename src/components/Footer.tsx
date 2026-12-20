import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig, getWhatsAppUrl } from '../lib/siteConfig';
import { EvoriqueMark } from './EvoriqueMark';

export const Footer: React.FC = () => {
  const whatsappUrl = getWhatsAppUrl(siteConfig.whatsappNumber);

  return (
    <footer className="bg-[#F5F1E7] border-t border-[#D8D1C5] py-12 sm:py-16 text-[#292622]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          {/* Brand summary */}
          <div className="space-y-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#292622] hover:text-[#756F65] transition-colors"
              aria-label={`${siteConfig.name} Home`}
            >
              <EvoriqueMark className="w-4 h-4" />
              <span className="font-serif text-xl tracking-normal font-normal">
                {siteConfig.wordmark}
              </span>
            </Link>
            <p className="font-serif italic text-base text-[#756F65]">
              {siteConfig.tagline}
            </p>
            <p className="font-sans text-xs text-[#756F65]">
              {siteConfig.location}
            </p>
          </div>

          {/* Internal Route Links */}
          <nav className="flex flex-wrap items-center gap-x-7 gap-y-2.5" aria-label="Footer navigation">
            <Link
              to="/work"
              className="font-serif text-base text-[#292622] hover:text-[#756F65] transition-colors"
            >
              Work
            </Link>
            <Link
              to="/services"
              className="font-serif text-base text-[#292622] hover:text-[#756F65] transition-colors"
            >
              Services
            </Link>
            <Link
              to="/about"
              className="font-serif text-base text-[#292622] hover:text-[#756F65] transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="font-serif italic text-base text-[#292622] underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622] transition-colors"
            >
              Start a project
            </Link>
          </nav>
        </div>

        {/* Bottom Hairline Row */}
        <div className="border-t border-[#D8D1C5]/80 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-serif text-base text-[#756F65]">
            &copy; 2026 {siteConfig.name}
          </p>

          <a
            href={`mailto:${siteConfig.email}`}
            className="font-serif text-base text-[#292622] hover:text-[#756F65] underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622] transition-colors"
          >
            {siteConfig.email}
          </a>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-serif text-base text-[#756F65] hover:text-[#292622] transition-colors"
            >
              GitHub
            </a>

            {siteConfig.instagram && (
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-base text-[#756F65] hover:text-[#292622] transition-colors"
              >
                Instagram
              </a>
            )}

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-base text-[#756F65] hover:text-[#292622] transition-colors"
              >
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

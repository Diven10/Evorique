import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../lib/siteConfig';
import { EvoriqueMark } from './EvoriqueMark';

const NAV_ITEMS = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const isRouteActive = (href: string) =>
    location.pathname === href ||
    (href === '/work' && location.pathname.startsWith('/work/'));

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || isOpen
            ? 'bg-[#F5F1E7]/92 backdrop-blur-md border-b border-[#D8D1C5]/80 py-3.5'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full flex items-center justify-between gap-6">
          {/* Brand Wordmark + Optional Inline Monogram Slot */}
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#292622]"
            aria-label={`${siteConfig.name} Home`}
          >
            <EvoriqueMark className="w-[18px] h-[18px] text-[#292622] transition-opacity duration-200 group-hover:opacity-75" />
            <span className="font-serif text-2xl sm:text-[26px] tracking-normal font-normal text-[#292622] group-hover:text-[#756F65] transition-colors">
              {siteConfig.wordmark}
            </span>
          </Link>

          {/* Desktop Navigation: Work · Services · About · Start a project */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`font-serif text-[17px] lg:text-[18px] transition-colors duration-200 ${
                    active
                      ? 'italic text-[#292622] underline underline-offset-8 decoration-[#292622]/70'
                      : 'text-[#756F65] hover:text-[#292622]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              to="/contact"
              className={`border border-[#292622] font-serif italic text-[17px] px-5 py-2 transition-colors duration-200 ${
                location.pathname === '/contact'
                  ? 'bg-[#3D3934] text-[#F5F1E7]'
                  : 'bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934]'
              }`}
            >
              Start a project
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden p-2 -mr-2 text-[#292622] hover:text-[#756F65] focus-visible:ring-1 focus-visible:ring-[#292622] focus:outline-none"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>
        </div>
      </header>

      {/* Editorial Mobile Menu Drawer */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-40 bg-[#F5F1E7] flex flex-col justify-between px-6 py-28 md:hidden overflow-y-auto"
        >
          <nav className="flex flex-col space-y-5 pt-4" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item, idx) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-serif text-3xl transition-colors tracking-tight flex items-baseline justify-between border-b border-[#D8D1C5] pb-4 ${
                    active ? 'italic text-[#292622]' : 'text-[#756F65] hover:text-[#292622]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs text-[#756F65]">0{idx + 1}</span>
                </Link>
              );
            })}

            <div className="pt-4">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934] font-serif italic text-xl px-6 py-3.5 transition-colors"
              >
                Start a project
              </Link>
            </div>
          </nav>

          <div className="pt-8 border-t border-[#D8D1C5] space-y-2.5">
            <p className="font-serif italic text-[#756F65] text-lg">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="font-sans text-xs text-[#756F65]">{siteConfig.location}</p>
            <div className="font-sans text-xs text-[#756F65]">
              Direct inquiries:{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-[#292622] underline underline-offset-4 hover:text-[#756F65]"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

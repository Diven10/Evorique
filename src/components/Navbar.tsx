import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useInquiry } from '../context/InquiryContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { openInquiry } = useInquiry();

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

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setIsOpen(false);

    const targetId = href.slice(1);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartProject = () => {
    setIsOpen(false);
    openInquiry();
  };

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
          {/* Brand Wordmark */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#292622]"
            aria-label={`${BRAND.name} Home`}
          >
            <span className="font-serif text-2xl sm:text-[26px] tracking-tight font-normal text-[#292622] group-hover:text-[#756F65] transition-colors">
              {BRAND.name}
            </span>
          </Link>

          {/* Desktop Navigation Links & CTA */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary">
            {BRAND.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="font-sans text-[13px] tracking-wide text-[#5E584F] hover:text-[#292622] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={handleStartProject}
              className="border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934] font-sans text-[12px] font-medium tracking-wide px-4 py-2 transition-colors duration-200 cursor-pointer"
            >
              Start a project
            </button>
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

      {/* Accessible Mobile Menu Overlay */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-40 bg-[#F5F1E7] flex flex-col justify-between px-6 py-28 md:hidden overflow-y-auto"
        >
          <nav className="flex flex-col space-y-5 pt-4" aria-label="Mobile navigation">
            {BRAND.navLinks.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="font-serif text-3xl text-[#292622] hover:text-[#756F65] transition-colors tracking-tight flex items-baseline justify-between border-b border-[#D8D1C5] pb-4"
              >
                <span>{link.label}</span>
                <span className="font-sans text-xs text-[#756F65]">
                  0{idx + 1}
                </span>
              </a>
            ))}

            <div className="pt-4">
              <button
                type="button"
                onClick={handleStartProject}
                className="w-full border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934] font-serif italic text-xl px-6 py-3.5 transition-colors cursor-pointer"
              >
                Start a project
              </button>
            </div>
          </nav>

          <div className="pt-8 border-t border-[#D8D1C5] space-y-3">
            <p className="font-serif italic text-[#756F65] text-lg">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
            <div className="font-sans text-xs text-[#756F65]">
              Direct inquiries:{' '}
              <a
                href={`mailto:${BRAND.email}`}
                className="text-[#292622] underline underline-offset-4 hover:text-[#756F65]"
              >
                {BRAND.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

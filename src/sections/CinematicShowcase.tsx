import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Monitor,
  Smartphone,
} from 'lucide-react';

export interface ShowcaseSlide {
  id: string;
  number: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  domain: string;
  desktopImage: string;
  mobileImage: string;
  videoUrl?: string; // Optional: Place video files in /assets/videos/
  highlights: string[];
  metrics: string;
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'business-website',
    number: '01',
    slug: 'business-website',
    category: 'Bespoke Business Website',
    title: 'Forma Architectural Systems',
    subtitle: 'Asymmetrical editorial grid & interactive project scope configurator',
    domain: 'forma-architectural.com',
    desktopImage: '/assets/images/business-concept-preview.png',
    mobileImage: '/assets/images/business-concept-preview.png',
    highlights: ['Editorial Monograph Layout', 'Scope & Fee Estimator', '99/100 PageSpeed'],
    metrics: '99/100 PageSpeed • Sub-35ms Latency',
  },
  {
    id: 'asteria-telemetry',
    number: '02',
    slug: 'asteria',
    category: 'Mission-Grade Web Application',
    title: 'ASTERIA Exoplanet Telemetry',
    subtitle: 'NASA TESS light-curve transit detection engine with 60fps telemetry HUD',
    domain: 'asteria.telemetry.astro',
    desktopImage: '/assets/images/asteria-hero.png',
    mobileImage: '/assets/images/asteria-dashboard.png',
    highlights: ['Box Least Squares (BLS)', '60fps Canvas Visualizer', 'NASA SPOC Ingestion'],
    metrics: 'Sub-millimag sensitivity • Real TESS Data',
  },
  {
    id: 'rainsonar-dsp',
    number: '03',
    slug: 'rainsonar',
    category: 'Real-Time Data Visualization',
    title: 'RainSonar Acoustic Intelligence',
    subtitle: 'Acoustic impact spectrum and rainfall rate regression monitoring',
    domain: 'rainsonar.signal.io',
    desktopImage: '/assets/images/rainsonar-preview.png',
    mobileImage: '/assets/images/rainsonar-preview.png',
    highlights: ['STFT Spectrogram', 'Butterworth Filtering', 'Precipitation Classifier'],
    metrics: '44.1 kHz Sampling • <120ms Latency',
  },
  {
    id: 'asteria-modes',
    number: '04',
    slug: 'asteria',
    category: 'Scientific Workflow Tool',
    title: 'Curated Benchmark Matrix',
    subtitle: 'Multi-state scientific workflow interface and comparative candidate explorer',
    domain: 'asteria.benchmark.matrix',
    desktopImage: '/assets/images/asteria-modes.png',
    mobileImage: '/assets/images/asteria-dashboard.png',
    highlights: ['Dual Analysis Pipeline', 'Curated Benchmarks', 'Client-Side Processing'],
    metrics: 'Pi Mensae c, TOI-700 d, WASP-18 b',
  },
];

const AUTOPLAY_DURATION = 6000; // 6 seconds per slide

export const CinematicShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [mobileDeviceView, setMobileDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [progress, setProgress] = useState(0);

  // Check prefers-reduced-motion
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const elapsedBeforePauseRef = useRef<number>(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setIsPlaying(false);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Autoplay timer with progress ticker
  useEffect(() => {
    if (!isPlaying || isHovered || prefersReducedMotion) {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
      return;
    }

    startTimeRef.current = Date.now() - elapsedBeforePauseRef.current;

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const currentProgress = Math.min((elapsed / AUTOPLAY_DURATION) * 100, 100);
      setProgress(currentProgress);

      if (elapsed >= AUTOPLAY_DURATION) {
        setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
        setProgress(0);
        elapsedBeforePauseRef.current = 0;
        startTimeRef.current = Date.now();
      }

      timerRef.current = requestAnimationFrame(tick);
    };

    timerRef.current = requestAnimationFrame(tick);

    return () => {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    };
  }, [isPlaying, isHovered, activeIndex, prefersReducedMotion]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    setProgress(0);
    elapsedBeforePauseRef.current = 0;
    startTimeRef.current = Date.now();
  };

  const nextSlide = () => {
    goToSlide((activeIndex + 1) % SHOWCASE_SLIDES.length);
  };

  const prevSlide = () => {
    goToSlide((activeIndex - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  };

  const togglePlay = () => {
    if (isPlaying) {
      elapsedBeforePauseRef.current = (progress / 100) * AUTOPLAY_DURATION;
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
    }
  };

  const currentSlide = SHOWCASE_SLIDES[activeIndex];

  return (
    <section
      aria-label="Cinematic website showcase"
      className="py-16 sm:py-24 md:py-32 px-6 sm:px-10 lg:px-12 bg-[#F5F1E7] border-t border-[#D8D1C5]"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        {/* Infinite Editorial Ribbon Marquee */}
        <div className="overflow-hidden border border-[#D8D1C5] py-2.5 bg-[#FFFFFF]/60 select-none">
          <div className="animate-editorial-marquee items-center gap-8 whitespace-nowrap font-serif italic text-xs sm:text-sm text-[#756F65]">
            <span>We build products that leave a mark</span>
            <span className="text-[#D8D1C5]">•</span>
            <span className="font-sans not-italic text-[11px] uppercase tracking-widest text-[#292622]">Bespoke Web Development</span>
            <span className="text-[#D8D1C5]">•</span>
            <span>Architectural &amp; Asymmetrical Frontends</span>
            <span className="text-[#D8D1C5]">•</span>
            <span className="font-sans not-italic text-[11px] uppercase tracking-widest text-[#292622]">Mission-Grade Web Applications</span>
            <span className="text-[#D8D1C5]">•</span>
            <span>Real-Time Acoustic Telemetry &amp; DSP</span>
            <span className="text-[#D8D1C5]">•</span>
            <span className="font-sans not-italic text-[11px] uppercase tracking-widest text-[#292622]">99+ Lighthouse Engineering</span>
            <span className="text-[#D8D1C5]">•</span>
            <span>We build products that leave a mark</span>
            <span className="text-[#D8D1C5]">•</span>
            <span className="font-sans not-italic text-[11px] uppercase tracking-widest text-[#292622]">Bespoke Web Development</span>
            <span className="text-[#D8D1C5]">•</span>
            <span>Architectural &amp; Asymmetrical Frontends</span>
            <span className="text-[#D8D1C5]">•</span>
            <span className="font-sans not-italic text-[11px] uppercase tracking-widest text-[#292622]">Mission-Grade Web Applications</span>
            <span className="text-[#D8D1C5]">•</span>
            <span>Real-Time Acoustic Telemetry &amp; DSP</span>
            <span className="text-[#D8D1C5]">•</span>
            <span className="font-sans not-italic text-[11px] uppercase tracking-widest text-[#292622]">99+ Lighthouse Engineering</span>
            <span className="text-[#D8D1C5]">•</span>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-[#D8D1C5] pb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="font-serif italic text-base sm:text-lg text-[#756F65]">
              A closer look at our work
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#292622] tracking-tight leading-[1.05]">
              Crafted with restraint<span className="italic">.</span>
            </h2>
            <p className="font-serif text-lg sm:text-xl text-[#756F65] leading-relaxed">
              An art-directed sequence of bespoke commercial websites, responsive web applications, and precision data interfaces.
            </p>
          </div>

          <div className="flex items-center gap-6 flex-shrink-0">
            <Link
              to="/work"
              className="font-serif italic text-base sm:text-lg text-[#292622] hover:text-[#756F65] inline-flex items-center gap-1.5 underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622] transition-colors"
            >
              <span>Explore all projects</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
          </div>
        </div>

        {/* Main Cinematic Showcase Viewport */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative border border-[#D8D1C5] bg-[#FFFFFF] shadow-sm overflow-hidden"
        >
          {/* Atelier Browser Chrome Header */}
          <div className="border-b border-[#D8D1C5] bg-[#FFFFFF] px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4 select-none">
            {/* Window Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#D8D1C5]" />
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#EAE4D6]" />
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#EAE4D6]" />
              <span className="font-serif italic text-xs text-[#756F65] ml-2 hidden md:inline-block">
                Evorique Atelier Viewport
              </span>
            </div>

            {/* URL Moniker Pill */}
            <div className="flex-grow max-w-[190px] sm:max-w-md mx-1 sm:mx-auto">
              <div className="font-sans text-[10px] sm:text-xs text-[#756F65] bg-[#F5F1E7] border border-[#D8D1C5] px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-sm flex items-center justify-center gap-1.5 truncate">
                <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#756F65] flex-shrink-0" />
                <span className="truncate">https://{currentSlide.domain}</span>
              </div>
            </div>

            {/* Mobile / Desktop Toggle on Small Screens & Viewport Specs on Desktop */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              {/* Mobile View Switcher (Visible on mobile/tablet) */}
              <div className="flex items-center border border-[#D8D1C5] rounded-sm p-0.5 sm:hidden">
                <button
                  type="button"
                  onClick={() => setMobileDeviceView('desktop')}
                  className={`p-1 text-xs ${
                    mobileDeviceView === 'desktop'
                      ? 'bg-[#292622] text-[#F5F1E7]'
                      : 'text-[#756F65]'
                  }`}
                  aria-label="Desktop viewport"
                >
                  <Monitor className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setMobileDeviceView('mobile')}
                  className={`p-1 text-xs ${
                    mobileDeviceView === 'mobile'
                      ? 'bg-[#292622] text-[#F5F1E7]'
                      : 'text-[#756F65]'
                  }`}
                  aria-label="Mobile viewport"
                >
                  <Smartphone className="w-3 h-3" />
                </button>
              </div>

              {/* Desktop Dimension Indicator with Live Pulse */}
              <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] text-[#756F65] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block animate-ping" />
                <span>60 FPS React Core</span>
                <span className="text-[#D8D1C5]">•</span>
                <span>1920 × 1080</span>
              </div>
            </div>
          </div>

          {/* Canvas Display Area */}
          <div className="relative min-h-[380px] sm:min-h-[460px] md:min-h-0 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/10] w-full bg-[#181614] overflow-hidden group">
            {/* Render Slides with Gentle Cross-fade */}
            {SHOWCASE_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              const displayImage =
                mobileDeviceView === 'mobile' ? slide.mobileImage : slide.desktopImage;

              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    isActive ? 'opacity-100 pointer-events-auto z-10' : 'opacity-0 pointer-events-none z-0'
                  }`}
                  aria-hidden={!isActive}
                >
                  {/* Background Video (if available) or Continuous Ken Burns Zooming Image */}
                  {slide.videoUrl && !prefersReducedMotion ? (
                    <video
                      src={slide.videoUrl}
                      poster={slide.desktopImage}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover object-center"
                      aria-label={`${slide.title} video showcase`}
                    />
                  ) : (
                    <img
                      src={displayImage}
                      alt={`${slide.title} — ${slide.subtitle}`}
                      className={`w-full h-full object-cover object-center ${
                        isActive && !isHovered && !prefersReducedMotion
                          ? 'animate-ken-burns'
                          : 'scale-100'
                      }`}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  )}

                  {/* Gradient Scrim for Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181614]/90 via-[#181614]/30 to-transparent pointer-events-none" />
                </div>
              );
            })}

            {/* Floating Mobile Companion Mockup (Desktop / Tablet View) with Levitation Animation */}
            <div
              className="absolute bottom-6 sm:bottom-8 right-6 sm:right-10 z-20 hidden md:block animate-float-device transition-all duration-700 ease-out"
              aria-label="Responsive Mobile Mockup"
            >
              <div className="relative w-44 sm:w-52 rounded-[22px] p-1.5 bg-[#292622] border border-[#756F65]/50 shadow-[0_25px_50px_rgba(0,0,0,0.6)]">
                {/* Dynamic Speaker Notch */}
                <div className="w-12 h-1 bg-[#756F65]/70 rounded-full mx-auto my-0.5" />
                {/* Mobile Viewport Screen */}
                <div className="aspect-[9/18] rounded-[18px] overflow-hidden bg-[#292622] relative">
                  <img
                    src={currentSlide.mobileImage}
                    alt={`${currentSlide.title} mobile layout`}
                    className="w-full h-full object-cover object-top transition-transform duration-700"
                  />
                  {/* Micro label */}
                  <div className="absolute bottom-2 left-2 right-2 bg-[#292622]/90 backdrop-blur-sm py-1 px-2 text-center rounded text-[9px] font-serif text-[#F5F1E7] border border-[#F5F1E7]/10 flex items-center justify-center gap-1">
                    <Smartphone className="w-2.5 h-2.5" />
                    <span>Mobile Reflow</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Slide Metadata Card Overlay (Bottom-Left) */}
            <div className="absolute bottom-3 sm:bottom-8 left-3 sm:left-8 right-3 sm:right-auto z-20 max-w-lg text-[#F5F1E7]">
              <div className="space-y-1.5 sm:space-y-3 bg-[#292622]/90 backdrop-blur-md p-3.5 sm:p-6 border border-[#F5F1E7]/20 shadow-xl">
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="font-sans text-[10px] sm:text-[11px] text-[#D8D1C5] tracking-widest uppercase">
                    № {currentSlide.number} / 0{SHOWCASE_SLIDES.length}
                  </span>
                  <span className="text-[#756F65]">•</span>
                  <span className="font-serif italic text-xs sm:text-sm text-[#F5F1E7] truncate">
                    {currentSlide.category}
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-2xl md:text-3xl font-normal text-[#FFFFFF] tracking-tight leading-snug">
                  {currentSlide.title}
                </h3>

                <p className="font-serif text-xs sm:text-sm text-[#D8D1C5] leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {currentSlide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1">
                  {currentSlide.highlights.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="font-sans text-[9px] sm:text-[10px] tracking-wider text-[#D8D1C5] border border-[#D8D1C5]/30 px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                  <Link
                    to={`/work/${currentSlide.slug}`}
                    className="font-serif italic text-xs sm:text-sm text-[#FFFFFF] hover:text-[#D8D1C5] inline-flex items-center gap-1 ml-auto underline underline-offset-4"
                  >
                    <span>Read case study</span>
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[1.5]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Arrow Navigation Controls (Overlay inside frame) */}
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                className="p-1.5 sm:p-2.5 bg-[#292622]/85 hover:bg-[#292622] text-[#F5F1E7] border border-[#F5F1E7]/20 transition-colors"
                aria-label="Previous showcase project"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className="p-1.5 sm:p-2.5 bg-[#292622]/85 hover:bg-[#292622] text-[#F5F1E7] border border-[#F5F1E7]/20 transition-colors"
                aria-label={isPlaying ? 'Pause showcase presentation' : 'Play showcase presentation'}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                ) : (
                  <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="p-1.5 sm:p-2.5 bg-[#292622]/85 hover:bg-[#292622] text-[#F5F1E7] border border-[#F5F1E7]/20 transition-colors"
                aria-label="Next showcase project"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Editorial Tabs & Animated Scrubber Bar */}
          <div
            role="tablist"
            aria-label="Showcase project tabs"
            className="grid grid-cols-2 md:grid-cols-4 border-t border-[#D8D1C5] bg-[#FFFFFF] divide-x divide-y md:divide-y-0 divide-[#D8D1C5]"
          >
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;

              return (
                <button
                  key={slide.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${slide.id}`}
                  onClick={() => goToSlide(idx)}
                  className={`text-left p-4 sm:p-5 transition-colors relative flex flex-col justify-between group ${
                    isActive ? 'bg-[#F5F1E7]/40' : 'hover:bg-[#F5F1E7]/20'
                  }`}
                >
                  {/* Track Background & Active Filling Progress Bar */}
                  <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#D8D1C5]/30 overflow-hidden">
                    {isActive && (
                      <div
                        className="h-full bg-[#292622] transition-all duration-75 ease-linear shadow-sm"
                        style={{ width: `${progress}%` }}
                      />
                    )}
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-[10px] tracking-widest uppercase text-[#756F65]">
                        № {slide.number}
                      </span>
                      <span className="font-serif italic text-xs text-[#756F65] hidden lg:inline">
                        {slide.category}
                      </span>
                    </div>
                    <p
                      className={`font-serif text-sm sm:text-base font-normal tracking-tight transition-colors line-clamp-1 ${
                        isActive ? 'text-[#292622] font-medium' : 'text-[#756F65] group-hover:text-[#292622]'
                      }`}
                    >
                      {slide.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Studio Note on Motion & Video Integration */}
        {/*
          NOTE FOR EDITORS & ENGINEERS:
          To integrate background video loops (.mp4 / .webm), place the optimized video file
          in public/assets/videos/ and define videoUrl: '/assets/videos/your-file.mp4' in SHOWCASE_SLIDES.
          The component will automatically handle muted loop playback with poster fallback.
        */}
      </div>
    </section>
  );
};

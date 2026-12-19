import React, { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useInquiry } from '../context/InquiryContext';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [hasVideo, setHasVideo] = useState<boolean>(false);
  const { openInquiry } = useInquiry();

  const toggleSound = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[92vh] sm:min-h-screen flex flex-col items-center justify-center pt-24 sm:pt-28 pb-16 px-6 sm:px-10 lg:px-12 bg-[#F5F1E7] overflow-hidden">
      {/* Background Video Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          ref={videoRef}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setHasVideo(true)}
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
          <source src="/videos/hero.webm" type="video/webm" />
          <source src="/assets/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Warm editorial scrim preserving video clarity and text legibility */}
        <div className="absolute inset-0 bg-[#F5F1E7]/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5F1E7]/20 via-transparent to-[#F5F1E7]/75" />
      </div>

      {/* Floating Sound Toggle (Only visible if video has loaded) */}
      {hasVideo && (
        <button
          type="button"
          onClick={toggleSound}
          className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#292622]/80 hover:bg-[#292622] text-[#F5F1E7] text-[11px] font-sans backdrop-blur-sm transition-all shadow-sm cursor-pointer"
          aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5" />
              <span>Sound off</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5" />
              <span>Sound on</span>
            </>
          )}
        </button>
      )}

      {/* Centered Hero Editorial Content */}
      <div className="relative z-10 max-w-5xl mx-auto w-full flex-grow flex flex-col items-center justify-center text-center my-auto">
        <h1 className="font-serif font-normal text-[#292622] text-5xl sm:text-6xl md:text-7xl lg:text-[86px] xl:text-[94px] leading-[1.08] sm:leading-[1.06] lg:leading-[1.03] tracking-tight max-w-4xl mx-auto">
          <span className="block overflow-hidden pb-6 sm:pb-8 -mb-4 sm:-mb-6">
            <span className="reveal-line-1 inline-block pb-2">
              Digital experiences
            </span>
          </span>
          <span className="block overflow-hidden pb-6 sm:pb-8">
            <span className="reveal-line-2 inline-block pb-2">
              that <span className="italic font-normal">leave a mark.</span>
            </span>
          </span>
        </h1>

        <p className="reveal-fade-desc font-sans text-[#3D3934] text-base sm:text-lg md:text-[19px] leading-relaxed max-w-2xl mx-auto mt-5 sm:mt-7 font-normal">
          Evorique is a creative technology studio crafting template-free storefronts and digital products for boutique D2C brands and modern founders.
        </p>

        {/* CTAs */}
        <div className="reveal-fade-actions flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mt-9 sm:mt-11 w-full sm:w-auto">
          <a
            href="#work"
            onClick={scrollToWork}
            className="w-full sm:w-auto inline-flex items-center justify-center border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934] font-serif italic text-lg sm:text-[19px] px-8 py-3.5 transition-colors duration-200 shadow-sm"
          >
            View selected work
          </a>

          <button
            type="button"
            onClick={openInquiry}
            className="w-full sm:w-auto inline-flex items-center justify-center border border-[#292622]/35 bg-[#F5F1E7]/85 hover:bg-[#FFFFFF] hover:border-[#292622] text-[#292622] font-serif italic text-lg sm:text-[19px] px-8 py-3.5 transition-colors duration-200 backdrop-blur-sm cursor-pointer"
          >
            Start a project
          </button>
        </div>
      </div>
    </section>
  );
};

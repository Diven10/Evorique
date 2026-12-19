import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react';

export const VideoShowcase: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [hasVideoLoaded, setHasVideoLoaded] = useState<boolean>(false);
  const [hasVideoError, setHasVideoError] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Format seconds to mm:ss
  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return '00:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  // Video time updates
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const total = videoRef.current.duration;
    setCurrentTime(current);
    if (total > 0) {
      setProgress((current / total) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
    setHasVideoLoaded(true);
    setHasVideoError(false);
  };

  const handleVideoError = () => {
    setHasVideoError(true);
    setHasVideoLoaded(false);
  };

  // Play / Pause toggle
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  // Mute / Unmute toggle
  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMuted = !isMuted;
    videoRef.current.muted = newMuted;
    setIsMuted(newMuted);
  };

  // Seek bar scrub
  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current || duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    videoRef.current.currentTime = percentage * duration;
    setProgress(percentage * 100);
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <section
      aria-label="Cinematic video showcase"
      className="py-20 sm:py-28 md:py-36 px-6 sm:px-10 lg:px-12 bg-[#F5F1E7] border-t border-[#D8D1C5]"
    >
      <div className="max-w-5xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-6 border-b border-[#D8D1C5] pb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="font-serif italic text-base sm:text-lg text-[#756F65]">
              Agency Showreel &amp; Visual Direction
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#292622] tracking-tight leading-[1.05]">
              Built to leave a mark<span className="italic">.</span>
            </h2>
            <p className="font-serif text-lg sm:text-xl text-[#756F65] leading-relaxed">
              A cinematic look into our design philosophy, responsive interface architecture, and creative engineering.
            </p>
          </div>

          <div className="flex items-center gap-6 flex-shrink-0">
            <Link
              to="/work"
              className="font-serif italic text-base sm:text-lg text-[#292622] hover:text-[#756F65] inline-flex items-center gap-1.5 underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622] transition-colors"
            >
              <span>Explore all work</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
          </div>
        </div>

        {/* Video Player Container */}
        <div
          ref={containerRef}
          className="relative border border-[#D8D1C5] bg-[#181614] overflow-hidden shadow-sm group"
        >
          {/* Top Atelier Chrome Header */}
          <div className="border-b border-[#D8D1C5]/40 bg-[#292622] px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-4 text-[#F5F1E7] select-none z-20 relative">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D8D1C5]/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#D8D1C5]/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#D8D1C5]/30" />
              <span className="font-serif italic text-xs text-[#D8D1C5] ml-2 tracking-wide hidden sm:inline-block">
                EVORIQUE STUDIO REEL // 2026
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-[#D8D1C5]">
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    hasVideoLoaded && isPlaying ? 'bg-emerald-500 animate-pulse' : 'bg-[#756F65]'
                  }`}
                />
                <span className="text-[11px] tracking-wider uppercase">
                  {hasVideoLoaded
                    ? isPlaying
                      ? 'PLAYING'
                      : 'PAUSED'
                    : 'AWAITING /videos/hero.mp4'}
                </span>
              </div>
              <span className="text-[#756F65] hidden sm:inline">•</span>
              <span className="text-[11px] hidden sm:inline">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Video Viewport */}
          <div className="relative min-h-[260px] sm:min-h-0 aspect-[16/9] w-full bg-[#181614] flex items-center justify-center overflow-hidden">
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/assets/images/asteria-hero.png"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onError={handleVideoError}
              onClick={togglePlay}
              className="w-full h-full object-cover cursor-pointer"
              aria-label="Evorique studio showreel"
            >
              <source src="/videos/hero.mp4" type="video/mp4" />
              <source src="/videos/hero.webm" type="video/webm" />
              <source src="/assets/videos/hero.mp4" type="video/mp4" />
            </video>

            {/* Fallback / Upload Guidance State (shown when video is missing or loading) */}
            {(!hasVideoLoaded || hasVideoError) && (
              <div className="absolute inset-0 bg-[#181614]/85 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 sm:p-6 text-center text-[#F5F1E7] z-10 space-y-3 sm:space-y-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full border border-[#F5F1E7]/30 bg-[#292622]/90 flex items-center justify-center shadow-2xl">
                  <Play className="w-4 h-4 sm:w-5 sm:h-5 text-[#F5F1E7] ml-0.5 fill-[#F5F1E7]" />
                </div>

                <div className="space-y-1.5 sm:space-y-2 max-w-md">
                  <p className="font-serif italic text-base sm:text-xl text-[#F5F1E7]">
                    Video Player Configured &amp; Ready
                  </p>
                  <p className="font-serif text-xs sm:text-sm text-[#D8D1C5] leading-relaxed">
                    Place your showreel video file in the project at:
                  </p>
                  <code className="block bg-[#000000]/70 border border-[#D8D1C5]/30 text-emerald-400 font-mono text-[11px] sm:text-xs py-1.5 px-3 rounded select-all">
                    public/videos/hero.mp4
                  </code>
                  <p className="font-serif text-[11px] sm:text-xs text-[#756F65] pt-0.5 hidden sm:block">
                    Accepts .mp4 or .webm • Automatic looping &amp; sound controls enabled
                  </p>
                </div>
              </div>
            )}

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-[#181614] via-[#181614]/80 to-transparent pt-8 pb-3 px-4 sm:px-6 space-y-2.5 transition-opacity duration-300">
              {/* Progress Scrubber */}
              <div
                onClick={handleScrub}
                className="w-full h-1.5 bg-[#D8D1C5]/30 hover:h-2.5 transition-all cursor-pointer relative rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-[#F5F1E7] transition-all duration-75 ease-linear rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Action Buttons Row */}
              <div className="flex items-center justify-between text-[#F5F1E7] text-xs font-serif">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="p-1.5 text-[#F5F1E7] hover:text-[#D8D1C5] transition-colors"
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (videoRef.current) {
                        videoRef.current.currentTime = 0;
                        videoRef.current.play();
                        setIsPlaying(true);
                      }
                    }}
                    className="p-1.5 text-[#F5F1E7] hover:text-[#D8D1C5] transition-colors"
                    aria-label="Restart video"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <span className="font-mono text-[11px] text-[#D8D1C5] ml-1">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="p-1.5 text-[#F5F1E7] hover:text-[#D8D1C5] transition-colors flex items-center gap-1.5"
                    aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-4 h-4" />
                        <span className="hidden sm:inline text-[11px] font-sans tracking-wider uppercase text-[#D8D1C5]">
                          Muted
                        </span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" />
                        <span className="hidden sm:inline text-[11px] font-sans tracking-wider uppercase text-[#D8D1C5]">
                          Sound On
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="p-1.5 text-[#F5F1E7] hover:text-[#D8D1C5] transition-colors"
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  >
                    {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

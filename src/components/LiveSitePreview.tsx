import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Lock, MousePointerClick } from 'lucide-react';

interface LiveSitePreviewProps {
  url: string;
  label: string;
  title?: string;
}

const DESKTOP_WIDTH = 1440;
const DESKTOP_HEIGHT = 900; // 16:10 aspect ratio

export const LiveSitePreview: React.FC<LiveSitePreviewProps> = ({
  url,
  label,
  title,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(0.45);
  const [isInteractive, setIsInteractive] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isSlowOrBlocked, setIsSlowOrBlocked] = useState<boolean>(false);

  // Dynamically compute CSS scale from the container width via ResizeObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / DESKTOP_WIDTH);
      }
    };

    updateScale();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  // Show a gentle fallback notice if the iframe hasn't loaded after 8s
  useEffect(() => {
    setIsLoaded(false);
    setIsSlowOrBlocked(false);

    const timer = window.setTimeout(() => {
      setIsSlowOrBlocked(true);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [url]);

  const handleLoad = () => {
    setIsLoaded(true);
    setIsSlowOrBlocked(false);
  };

  const handleError = () => {
    setIsSlowOrBlocked(true);
  };

  return (
    <div className="w-full overflow-hidden rounded-sm border border-[#D8D1C5] bg-[#FFFFFF] shadow-[0_1px_2px_rgba(29,29,31,0.04)] transition-colors duration-300 hover:border-[#292622]/30">
      {/* Minimal Browser Chrome Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#D8D1C5]/80 bg-[#FAF7F0] px-3 py-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          {/* Tiny Muted Window Dots */}
          <div className="flex flex-shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#D8D1C5]" />
            <span className="h-2 w-2 rounded-full bg-[#D8D1C5]" />
            <span className="h-2 w-2 rounded-full bg-[#D8D1C5]" />
          </div>

          {/* Live Domain Label */}
          <span className="truncate font-sans text-[11px] sm:text-xs tracking-tight text-[#756F65]">
            {label}
          </span>
        </div>

        {/* Controls: Interact/Lock toggle + Open external */}
        <div className="flex flex-shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setIsInteractive((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-sans text-[10px] sm:text-[11px] font-medium transition-colors duration-200 cursor-pointer ${
              isInteractive
                ? 'border-[#292622] bg-[#292622] text-[#F5F1E7]'
                : 'border-[#D8D1C5] bg-[#FFFFFF] text-[#292622] hover:border-[#292622]/40'
            }`}
            aria-pressed={isInteractive}
            aria-label={isInteractive ? 'Lock preview scrolling' : 'Interact with live preview'}
          >
            {isInteractive ? (
              <>
                <Lock className="h-2.5 w-2.5 stroke-[2]" />
                <span>Lock preview</span>
              </>
            ) : (
              <>
                <MousePointerClick className="h-2.5 w-2.5 stroke-[2]" />
                <span>Interact</span>
              </>
            )}
          </button>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 rounded-full border border-[#D8D1C5] bg-[#FFFFFF] px-2.5 py-1 font-sans text-[10px] sm:text-[11px] font-medium text-[#292622] transition-colors duration-200 hover:border-[#292622]/40 hover:bg-[#EAE4D6]"
            aria-label={`Open ${label} in a new tab`}
          >
            <span>Open</span>
            <ArrowUpRight className="h-2.5 w-2.5 stroke-[2]" />
          </a>
        </div>
      </div>

      {/* Scaled 1440×900 (16:10) Desktop Viewport */}
      <div
        ref={containerRef}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE4D6]"
      >
        {/* Loading Skeleton with subtle #EAE4D6 shimmer */}
        {!isLoaded && (
          <div
            className={`absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${
              isSlowOrBlocked ? 'bg-[#EAE4D6]' : 'skeleton-shimmer'
            }`}
          >
            {isSlowOrBlocked ? (
              <div className="max-w-xs space-y-3">
                <p className="font-sans text-xs font-medium text-[#292622]">
                  Preview taking longer than expected
                </p>
                <p className="font-sans text-[11px] leading-relaxed text-[#756F65]">
                  The embedded preview may be blocked by your browser or slow to respond.
                </p>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#292622] bg-[#292622] px-3.5 py-1.5 font-sans text-[11px] font-medium text-[#F5F1E7] transition-colors hover:bg-[#3D3934]"
                >
                  <span>Open live site</span>
                  <ArrowUpRight className="h-3 w-3 stroke-[2]" />
                </a>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <span className="font-sans text-[11px] tracking-wide text-[#756F65]">
                  Loading live preview…
                </span>
              </div>
            )}
          </div>
        )}

        {/* Actual Live Iframe */}
        <iframe
          src={url}
          title={title ? `${title} — Live site preview` : `Live preview of ${label}`}
          loading="lazy"
          onLoad={handleLoad}
          onError={handleError}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer-when-downgrade"
          style={{
            width: `${DESKTOP_WIDTH}px`,
            height: `${DESKTOP_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className={`absolute left-0 top-0 border-0 bg-[#FFFFFF] transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${isInteractive ? 'pointer-events-auto' : 'pointer-events-none'}`}
        />

        {/* Subtle interactive state indicator when locked vs active */}
        {isLoaded && isInteractive && (
          <div className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-full bg-[#292622]/85 px-2.5 py-1 font-sans text-[10px] font-medium text-[#F5F1E7] backdrop-blur-sm">
            Live interaction enabled — click “Lock preview” to scroll page
          </div>
        )}
      </div>
    </div>
  );
};

import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
  ExternalLink,
} from 'lucide-react';
import { AppScreen, PLAY_STORE_URL } from '../data/screens';

interface LightboxModalProps {
  screens: AppScreen[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  screens,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < screens.length;
  const activeScreen = isOpen ? screens[activeIndex] : null;

  useEffect(() => {
    setIsZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % screens.length);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + screens.length) % screens.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, screens.length, onClose, onSelectIndex]);

  if (!isOpen || !activeScreen || activeIndex === null) {
    return null;
  }

  const goPrev = () => {
    onSelectIndex((activeIndex - 1 + screens.length) % screens.length);
  };

  const goNext = () => {
    onSelectIndex((activeIndex + 1) % screens.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activeScreen.title} — MShop app screenshot preview`}
      className="fixed inset-0 z-50 flex flex-col bg-[#0C120E]/92 backdrop-blur-sm text-white"
    >
      {/* Top toolbar */}
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 sm:px-6 py-3.5 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs font-medium text-white/60 tabular-nums whitespace-nowrap shrink-0">
            {String(activeIndex + 1).padStart(2, '0')} / {String(screens.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-white/25">
            ·
          </span>
          <span className="text-xs text-[#6EE798] whitespace-nowrap shrink-0">
            {activeScreen.categoryLabel}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-white/25">
            ·
          </span>
          <h2 className="hidden sm:block text-sm font-semibold text-white truncate">
            {activeScreen.title}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsZoomed((prev) => !prev)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-white/85 bg-white/10 hover:bg-white/18 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE798] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isZoomed ? (
              <>
                <ZoomOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Fit Screen</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Zoom Detail</span>
              </>
            )}
          </button>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#167A3A] text-white hover:bg-[#126330] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE798] whitespace-nowrap shrink-0"
          >
            <span>Google Play</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-white/80 hover:text-white hover:bg-white/12 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE798] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main preview stage */}
      <div className="relative flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* Image stage */}
        <div
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className={`relative flex-1 min-h-0 flex justify-center p-4 sm:p-6 ${
            isZoomed ? 'overflow-auto items-start' : 'overflow-hidden items-center'
          }`}
        >
          {/* Prev button */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screenshot"
            className="fixed lg:absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/55 border border-white/15 text-white hover:bg-black/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE798] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Screenshot image */}
          <div
            className={`relative transition-transform duration-200 ${
              isZoomed ? 'my-auto py-4' : 'h-full flex items-center justify-center'
            }`}
          >
            <img
              src={activeScreen.src}
              alt={activeScreen.alt}
              referrerPolicy="no-referrer"
              onClick={() => setIsZoomed((prev) => !prev)}
              className={`rounded-2xl shadow-2xl ring-1 ring-white/15 select-none transition-all duration-200 ${
                isZoomed
                  ? 'w-[min(560px,92vw)] h-auto cursor-zoom-out'
                  : 'max-h-[calc(100vh-230px)] lg:max-h-[calc(100vh-180px)] w-auto max-w-full object-contain cursor-zoom-in'
              }`}
            />
          </div>

          {/* Next button */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next screenshot"
            className="fixed lg:absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/55 border border-white/15 text-white hover:bg-black/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE798] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Right caption panel on desktop / compact strip on mobile */}
        <aside className="lg:w-80 xl:w-96 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#111914] px-5 py-4 lg:p-6 flex flex-col justify-between gap-4 shrink-0">
          <div className="space-y-2.5">
            <p className="text-xs text-white/55 tracking-wide">
              Screen {activeScreen.indexLabel} · {activeScreen.categoryLabel}
            </p>
            <h3 className="text-lg font-bold text-white tracking-tight">
              {activeScreen.title}
            </h3>
            <p className="text-sm text-white/80 leading-relaxed">
              {activeScreen.caption}
            </p>
            <p className="hidden lg:block text-xs text-white/55 leading-relaxed pt-1">
              {activeScreen.details}
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#167A3A] text-white text-sm font-semibold hover:bg-[#126330] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE798] whitespace-nowrap"
            >
              <span>Download MShop on Google Play</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <p className="hidden lg:block text-[11px] text-white/45 text-center">
              Click image to toggle zoom · Use arrow keys or Esc
            </p>
          </div>
        </aside>
      </div>

      {/* Thumbnail filmstrip */}
      <div className="border-t border-white/10 bg-[#0A0F0C] px-4 py-2.5 shrink-0">
        <div className="mx-auto max-w-5xl flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-0.5">
          {screens.map((screen, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => onSelectIndex(index)}
                aria-label={`View screen ${screen.indexLabel}: ${screen.title}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative h-12 w-7 rounded-md overflow-hidden shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE798] cursor-pointer ${
                  isActive
                    ? 'ring-2 ring-[#4ADE80] opacity-100 scale-105'
                    : 'opacity-45 hover:opacity-80 ring-1 ring-white/15'
                }`}
              >
                <img
                  src={screen.src}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

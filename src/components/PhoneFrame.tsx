import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface PhoneFrameProps {
  src: string;
  alt: string;
  title: string;
  priority?: boolean;
  className?: string;
}

export function PhoneFrame({
  src,
  alt,
  title,
  priority = false,
  className = '',
}: PhoneFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative rounded-[28px] bg-[#161D19] p-[7px] shadow-[0_14px_32px_-12px_rgba(18,26,21,0.18)] ring-1 ring-black/10 ${className}`}
    >
      {/* Subtle top camera punch-hole */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[13px] left-1/2 -translate-x-1/2 z-10 h-[7px] w-[7px] rounded-full bg-[#161D19] ring-1 ring-white/15"
      />

      {/* Inner screen surface: nested radius 28 - 7 = 21px */}
      <div className="relative overflow-hidden rounded-[21px] bg-[#F4F8F5] aspect-[9/20]">
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#52635A]">
            <Smartphone className="h-8 w-8 text-[#167A3A]" aria-hidden="true" />
            <p className="text-sm font-medium text-[#121A15]">{title}</p>
            <p className="text-xs">MShop Android App Interface</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top block select-none"
          />
        )}
      </div>
    </div>
  );
}

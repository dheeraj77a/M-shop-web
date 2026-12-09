import { PLAY_STORE_URL } from '../data/screens';

interface PlayStoreButtonProps {
  variant?: 'primary' | 'dark' | 'outline' | 'compact';
  label?: string;
  sublabel?: string;
  className?: string;
}

function GooglePlayMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.609 2.244A1.5 1.5 0 0 0 3 3.45v17.1a1.5 1.5 0 0 0 .609 1.206l9.65-9.756-9.65-9.756Z"
        fill="currentColor"
        fillOpacity="0.95"
      />
      <path
        d="M14.324 10.935 5.19 1.703l11.98 6.808-2.846 2.424Z"
        fill="currentColor"
        fillOpacity="0.72"
      />
      <path
        d="M14.324 13.065 17.17 15.49l-11.98 6.807 9.134-9.232Z"
        fill="currentColor"
        fillOpacity="0.72"
      />
      <path
        d="M18.49 9.261 20.67 10.5c1.106.628 1.106 2.372 0 3l-2.18 1.239-3.098-2.739 3.098-2.739Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PlayStoreButton({
  variant = 'primary',
  label = 'Download on Google Play',
  sublabel,
  className = '',
}: PlayStoreButtonProps) {
  if (variant === 'compact') {
    return (
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#167A3A] text-white text-sm font-semibold tracking-tight hover:bg-[#126330] active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A] whitespace-nowrap shrink-0 ${className}`}
      >
        <GooglePlayMark className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  const variantStyles = {
    primary:
      'bg-[#167A3A] text-white hover:bg-[#126330] focus-visible:outline-[#167A3A]',
    dark: 'bg-[#121A15] text-white hover:bg-[#233128] focus-visible:outline-[#121A15]',
    outline:
      'bg-white text-[#121A15] border border-[#D4E2D9] hover:border-[#167A3A] hover:text-[#167A3A] focus-visible:outline-[#167A3A]',
  }[variant];

  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-3 min-h-[48px] px-6 py-3 rounded-xl font-semibold transition-all duration-150 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0 ${variantStyles} ${className}`}
    >
      <GooglePlayMark className="w-5 h-5 shrink-0" />
      <span className="flex flex-col text-left leading-tight">
        {sublabel && (
          <span className="text-[11px] font-medium opacity-80 leading-none mb-0.5">
            {sublabel}
          </span>
        )}
        <span className="text-sm sm:text-[15px] tracking-tight">{label}</span>
      </span>
    </a>
  );
}

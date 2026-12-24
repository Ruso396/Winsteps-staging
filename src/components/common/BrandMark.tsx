import { useState } from 'react';

const WINSTEPS_LOGO_SRC = '/assets/images/Glossy%20WINSTEPS%20Tech%20Logo.png';

interface BrandMarkProps {
  variant?: 'default' | 'inverted';
  className?: string;
  src?: string;
  width?: number;
  height?: number;
}

/**
 * Renders the official WINSTEPS logo image with an automatic fallback
 * to the architectural ascending-steps SVG monogram if the asset fails to load.
 * On dark surfaces (`variant="inverted"`), wraps the logo in a clean white
 * backdrop pill so dark navy wordmark text remains crisp and readable.
 */
export function BrandMark({
  variant = 'default',
  className = 'h-10 w-auto',
  src = WINSTEPS_LOGO_SRC,
  width = 2100,
  height = 749,
}: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    const bg = variant === 'inverted' ? '#042ea8' : '#10263E';
    const stepOne = '#FFFFFF';
    const stepTwo = variant === 'inverted' ? '#FFFFFF' : '#042ea8';

    return (
      <span className="inline-flex items-center gap-2.5 shrink-0">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-9 h-9 sm:w-10 sm:h-10 shrink-0"
          aria-hidden="true"
        >
          <rect width="40" height="40" rx="10" fill={bg} />
          <path
            d="M9.5 27.5H16.5V21.5H23.5V15.5H30.5"
            stroke={stepOne}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M25.5 11.5H30.5V16.5"
            stroke={stepTwo}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="27.5" r="2" fill={stepTwo} />
        </svg>
        <span
          className={`font-heading font-extrabold text-lg sm:text-[1.3rem] tracking-tight ${
            variant === 'inverted' ? 'text-white' : 'text-navy'
          }`}
        >
          WINSTEPS
        </span>
      </span>
    );
  }

  const img = (
    <img
      src={src}
      alt="WINSTEPS — An Initiative of RK Infowork Solutions"
      width={width}
      height={height}
      onError={() => setImgFailed(true)}
      className={`object-contain max-w-full ${className}`}
    />
  );

  if (variant === 'inverted') {
    return (
      <span className="inline-flex items-center justify-center rounded-xl bg-white px-3 py-1.5 shadow-subtle shrink-0">
        {img}
      </span>
    );
  }

  return img;
}

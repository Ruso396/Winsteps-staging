import { ImgHTMLAttributes, useState } from 'react';
import { resolveAssetUrl } from '../../services/api';

export interface ImageWithFallbackProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'onError'> {
  /** Live image URL from the backend/MySQL API (optional). */
  src?: string | null;
  /** Verified fallback image URL used when `src` is empty or fails to load. */
  fallbackSrc: string;
  /** Descriptive alt text preserved across both primary and fallback states. */
  alt: string;
}

/**
 * Renders a live backend image when available, automatically falling back to
 * `fallbackSrc` if the primary URL is missing/empty or fails to load (`onError`).
 * Tracks the failed URL rather than a boolean so late-arriving API URLs are
 * always attempted cleanly.
 */
export function ImageWithFallback({
  src,
  fallbackSrc,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  decoding = 'async',
  ...rest
}: ImageWithFallbackProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  const primaryUrl = resolveAssetUrl(src?.trim() || null);
  const usePrimary = Boolean(primaryUrl) && primaryUrl !== failedSrc;
  const activeSrc = usePrimary ? primaryUrl : fallbackSrc;

  return (
    <img
      {...rest}
      src={activeSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={className}
      onError={() => {
        if (usePrimary) {
          setFailedSrc(primaryUrl);
        } else if (!fallbackFailed) {
          setFallbackFailed(true);
        }
      }}
    />
  );
}

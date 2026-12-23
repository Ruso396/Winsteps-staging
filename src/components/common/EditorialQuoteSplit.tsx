import { ReactNode } from 'react';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';
import { VerifiedSeal } from './VerifiedSeal';

interface EditorialQuoteSplitProps {
  imageSrc: string;
  imageFallbackSrc: string;
  imageAlt: string;
  imageClassName?: string;
  paragraphs: ReactNode[];
  attributionIcon: ReactNode;
  attributionTitle: string;
  pills?: string[];
}

/**
 * Shared two-column editorial quote-split layout (Company "Trust & Governance" pattern):
 * left rounded rectangular photograph + right muted grey double-quote mark, copy, attribution, and #042ea8 pills.
 */
export function EditorialQuoteSplit({
  imageSrc,
  imageFallbackSrc,
  imageAlt,
  imageClassName = 'object-cover object-top',
  paragraphs,
  attributionIcon,
  attributionTitle,
  pills = [],
}: EditorialQuoteSplitProps) {
  return (
    <Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* Left Column: Clean Rounded Editorial Photograph (Real Stock Asset, No AI Art) */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70 shadow-[0_20px_50px_-18px_rgba(16,38,62,0.18)]">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <ImageWithFallback
                src={imageSrc}
                fallbackSrc={imageFallbackSrc}
                alt={imageAlt}
                loading="lazy"
                className={`w-full h-full ${imageClassName}`}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Muted Grey Double-Quote Mark + Exact Copy + #042ea8 Pills */}
        <div className="lg:col-span-7 flex items-start gap-4 sm:gap-5">
          <svg
            viewBox="0 0 40 32"
            fill="none"
            className="w-8 h-7 sm:w-10 sm:h-8 text-slate-300 shrink-0 mt-1"
            aria-hidden="true"
          >
            <path
              d="M11.6 0H18L12.4 32H0L11.6 0ZM33.6 0H40L34.4 32H22L33.6 0Z"
              fill="currentColor"
            />
          </svg>

          <div className="space-y-5 flex-1 min-w-0">
            <div className="space-y-4 text-base sm:text-[1.0625rem] text-charcoal/90 leading-[1.75]">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#EBF0FF] text-[#042ea8] flex items-center justify-center shrink-0">
                {attributionIcon}
              </div>
              <h3 className="font-heading text-base sm:text-lg font-bold text-[#10263E] leading-snug">
                {attributionTitle}
              </h3>
            </div>

            {pills.length > 0 && (
              <div className="pt-2 flex flex-wrap items-center gap-3">
                {pills.map((label) => (
                  <div
                    key={label}
                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EBF0FF] border border-[#042ea8]/20 text-xs font-semibold text-[#042ea8] hover:border-[#032380] hover:bg-[#042ea8]/[0.1] hover:text-[#032380] transition-all duration-200"
                  >
                    <VerifiedSeal variant="teal" size="sm" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

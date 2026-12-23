interface VerifiedSealProps {
  variant?: 'teal' | 'navy' | 'onDark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Bespoke 14-lobe scalloped verification seal inspired by institutional accreditation stamps.
 * Styled in brand Midnight Navy / Teal / WCAG AA accessible dark teal.
 */
export function VerifiedSeal({
  variant = 'teal',
  size = 'md',
  className = '',
}: VerifiedSealProps) {
  const dimensions =
    size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';

  const fillColor =
    variant === 'navy'
      ? '#10263E'
      : variant === 'onDark'
        ? '#042ea8'
        : '#042ea8';

  const checkColor = '#FFFFFF';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Smooth scalloped 14-lobe seal silhouette */}
      <path
        d="M24 2.6C25.8 2.6 27.1 4.2 28.8 4.6C30.5 5 32.4 4.1 33.9 5C35.4 5.9 35.8 8 37.1 9.1C38.4 10.2 40.5 10.3 41.4 11.8C42.3 13.3 41.6 15.3 42.3 16.9C43 18.5 44.8 19.6 45 21.4C45.2 23.2 43.7 24.7 43.7 26.4C43.7 28.2 45 29.9 44.4 31.6C43.8 33.3 41.8 34 40.9 35.5C40 37 40.4 39.1 39.1 40.3C37.8 41.5 35.8 41.1 34.3 42C32.8 42.9 32.1 44.8 30.4 45.2C28.7 45.6 27.1 44.2 25.4 44.4C23.6 44.6 22.1 46.2 20.3 45.9C18.5 45.6 17.6 43.8 15.9 43.3C14.2 42.8 12.4 43.8 10.9 42.9C9.4 42 9.1 39.9 7.8 38.8C6.5 37.7 4.4 37.5 3.6 35.9C2.8 34.3 3.6 32.4 2.9 30.7C2.2 29 0.5 27.9 0.4 26.1C0.3 24.3 1.8 22.8 1.9 21C2 19.2 0.7 17.5 1.3 15.8C1.9 14.1 3.9 13.5 4.8 12C5.7 10.5 5.4 8.4 6.7 7.2C8 6 10 6.5 11.5 5.6C13 4.7 13.7 2.8 15.4 2.4C17.1 2 18.7 3.4 20.4 3.2C21.8 3 22.8 2.6 24 2.6Z"
        fill={fillColor}
        className={
          variant === 'navy'
            ? 'transition-colors duration-200'
            : 'transition-colors duration-200 group-hover:fill-[#032380]'
        }
      />
      {/* Crisp angled verification checkmark */}
      <path
        d="M15.8 24.4L21.3 29.8L32.8 18.2"
        stroke={checkColor}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

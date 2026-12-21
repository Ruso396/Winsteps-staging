interface BrandMarkProps {
  variant?: 'default' | 'inverted';
  className?: string;
}

/**
 * Custom architectural ascending-steps geometric monogram for WINSTEPS.
 */
export function BrandMark({ variant = 'default', className = 'w-10 h-10' }: BrandMarkProps) {
  const bg = variant === 'inverted' ? '#168B9B' : '#10263E';
  const stepOne = '#FFFFFF';
  const stepTwo = variant === 'inverted' ? '#FFFFFF' : '#168B9B';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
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
  );
}

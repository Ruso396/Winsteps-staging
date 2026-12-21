interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';
  const eyebrowContainer =
    align === 'center' ? 'justify-center' : 'justify-start';

  return (
    <div className={alignment}>
      {eyebrow && (
        <div className={`flex items-center gap-2.5 mb-3.5 ${eyebrowContainer}`}>
          <span
            className={`inline-block w-5 h-[2px] rounded-full ${
              dark ? 'bg-teal' : 'bg-teal-accessible'
            }`}
            aria-hidden="true"
          />
          <p
            className={`text-xs font-semibold uppercase tracking-[0.16em] ${
              dark ? 'text-teal' : 'text-teal-accessible'
            }`}
          >
            {eyebrow}
          </p>
        </div>
      )}
      <h2
        className={`font-heading text-2xl sm:text-3xl lg:text-[2.375rem] font-bold leading-[1.16] tracking-tight ${
          dark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-[1.65] ${
            dark ? 'text-slate-200' : 'text-charcoal/85'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

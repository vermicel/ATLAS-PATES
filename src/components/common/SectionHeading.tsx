interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';
  const kickerColor = tone === 'light' ? 'text-[#E9C879]' : 'text-[#6D541D]';
  const titleColor = tone === 'light' ? 'text-white' : 'text-[#1F2420]';
  const subtitleColor = tone === 'light' ? 'text-white/80' : 'text-[#525B54]';

  return (
    <div className={`${alignClass} ${className}`}>
      {kicker ? (
        <p className={`text-xs font-medium tracking-[0.14em] mb-3 ${kickerColor}`}>
          {kicker}
        </p>
      ) : null}
      <h2
        className={`font-serif-editorial text-3xl md:text-4xl lg:text-[2.65rem] font-normal leading-[1.15] tracking-[-0.01em] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-base leading-[1.65] ${subtitleColor}`}>{subtitle}</p>
      ) : null}
    </div>
  );
}

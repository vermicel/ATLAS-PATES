interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  dark?: boolean;
}

export function PageHero({ kicker, title, subtitle, dark = false }: PageHeroProps) {
  return (
    <section
      className={`${
        dark ? 'bg-[#263E2B] text-white dark-surface' : 'bg-[#F8F5ED] text-[#1F2420]'
      } border-b ${dark ? 'border-white/10' : 'border-[#DDD6C7]'}`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-16 md:py-24">
        <p
          className={`text-xs font-medium tracking-[0.14em] mb-4 ${
            dark ? 'text-[#E9C879]' : 'text-[#6D541D]'
          }`}
        >
          {kicker}
        </p>
        <h1
          className={`font-serif-editorial text-4xl md:text-5xl lg:text-[3.5rem] font-normal leading-[1.1] max-w-3xl ${
            dark ? 'text-white' : 'text-[#1F2420]'
          }`}
        >
          {title}
        </h1>
        <p
          className={`mt-6 text-base md:text-lg leading-[1.65] max-w-2xl ${
            dark ? 'text-white/80' : 'text-[#525B54]'
          }`}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}

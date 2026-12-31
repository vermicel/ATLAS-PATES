import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/LanguageContext';

export function PartnershipBanner() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#263E2B] text-white dark-surface border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E9C879]">
              {t.home.partnership.kicker}
            </p>
            <h2 className="font-serif-editorial text-3xl md:text-4xl lg:text-5xl font-normal leading-[1.12] text-white">
              {t.home.partnership.title}
            </h2>
            <p className="text-base md:text-lg leading-[1.65] text-white/80 max-w-2xl">
              {t.home.partnership.body}
            </p>
          </div>

          <div className="lg:col-span-5 lg:pl-8 space-y-6">
            <ul className="divide-y divide-white/15 border-t border-b border-white/15">
              {t.home.partnership.items.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-3.5 text-sm text-white/90"
                >
                  <span>{item}</span>
                  <span className="text-xs text-[#E9C879] tabular-nums">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/distributors"
                className="inline-flex items-center gap-2 bg-[#E9C879] px-6 py-3.5 text-sm font-medium text-[#1F2420] transition-colors hover:bg-[#f0d592]"
              >
                <span>{t.home.partnership.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center border border-white/40 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                {t.home.partnership.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

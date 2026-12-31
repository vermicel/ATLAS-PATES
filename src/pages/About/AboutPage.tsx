import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../../components/common/PageHero';
import { SmartImage } from '../../components/common/SmartImage';
import { PartnershipBanner } from '../../components/sections/PartnershipBanner';
import { getImageSrc, images } from '../../config/images';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function AboutPage() {
  const { language, t } = useLanguage();

  useDocumentSeo({
    title: t.about.metaTitle,
    description: t.about.metaDescription,
    language,
    canonicalPath: '/about',
  });

  return (
    <div>
      <PageHero
        kicker={t.about.kicker}
        title={t.about.title}
        subtitle={t.about.lead}
      />

      <section className="bg-white border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 space-y-8 flex flex-col justify-center">
              <div className="space-y-3">
                <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420]">
                  {t.about.sections.identityTitle}
                </h2>
                <p className="text-base leading-[1.7] text-[#525B54]">
                  {t.about.sections.identityBody}
                </p>
              </div>
              <div className="space-y-3 pt-6 border-t border-[#DDD6C7]">
                <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420]">
                  {t.about.sections.focusTitle}
                </h2>
                <p className="text-base leading-[1.7] text-[#525B54]">
                  {t.about.sections.focusBody}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SmartImage
                src={getImageSrc(images.factory, { width: 1200 })}
                alt={images.factory.alt[language]}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                containerClassName="border border-[#DDD6C7]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F5ED] border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-24">
          <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420] mb-8">
            {t.about.factsTitle}
          </h2>
          <div className="bg-white border border-[#DDD6C7]">
            <dl className="divide-y divide-[#EFEAE0]">
              {t.about.facts.map((fact) => {
                const isPending =
                  fact.value === 'À compléter' || fact.value === 'To be provided';
                return (
                  <div
                    key={fact.label}
                    className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-3 sm:gap-6"
                  >
                    <dt className="text-sm font-medium text-[#1F2420]">{fact.label}</dt>
                    <dd
                      className={`text-sm sm:col-span-2 ${
                        isPending ? 'italic text-[#525B54]/80' : 'text-[#1F2420]'
                      }`}
                    >
                      {fact.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-[#DDD6C7] pt-10">
            <div>
              <h3 className="font-serif-editorial text-2xl font-normal text-[#1F2420]">
                {t.about.ctaTitle}
              </h3>
              <p className="mt-1 text-sm text-[#525B54]">{t.about.ctaBody}</p>
            </div>
            <Link
              to="/factory"
              className="inline-flex items-center gap-2 bg-[#263E2B] px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1B2D1F] transition-colors"
            >
              <span>{t.about.ctaButton}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <PartnershipBanner />
    </div>
  );
}

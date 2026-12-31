import { PageHero } from '../../components/common/PageHero';
import { SmartImage } from '../../components/common/SmartImage';
import { PartnershipBanner } from '../../components/sections/PartnershipBanner';
import { getImageSrc, images } from '../../config/images';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function FactoryPage() {
  const { language, t } = useLanguage();

  useDocumentSeo({
    title: t.factoryPage.metaTitle,
    description: t.factoryPage.metaDescription,
    language,
    canonicalPath: '/factory',
  });

  return (
    <div>
      <PageHero
        kicker={t.factoryPage.kicker}
        title={t.factoryPage.title}
        subtitle={t.factoryPage.subtitle}
      />

      <section className="bg-white border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-16 md:py-24">
          <div className="border border-[#DDD6C7] mb-12">
            <SmartImage
              src={getImageSrc(images.factory, { width: 1600 })}
              alt={images.factory.alt[language]}
              aspectClass="aspect-[16/9]"
              priority
            />
          </div>

          <div className="max-w-3xl space-y-4">
            <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420]">
              {t.factoryPage.introTitle}
            </h2>
            <p className="text-base leading-[1.7] text-[#525B54]">
              {t.factoryPage.introBody}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F5ED] border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-24">
          <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420] mb-12">
            {t.factoryPage.processTitle}
          </h2>

          <div className="divide-y divide-[#DDD6C7] border-t border-b border-[#DDD6C7]">
            {t.factoryPage.steps.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8 md:items-baseline"
              >
                <p className="text-xs font-medium tracking-[0.14em] text-[#6D541D] tabular-nums md:col-span-2">
                  {step.number}.
                </p>
                <h3 className="font-serif-editorial text-xl md:text-2xl font-normal text-[#1F2420] md:col-span-4">
                  {step.title}
                </h3>
                <p className="text-sm md:text-base leading-[1.65] text-[#525B54] md:col-span-6">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-24">
          <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420] mb-8">
            {t.factoryPage.specsTitle}
          </h2>
          <div className="bg-[#F8F5ED] border border-[#DDD6C7]">
            <dl className="divide-y divide-[#DDD6C7]">
              {t.factoryPage.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-3 sm:gap-6"
                >
                  <dt className="text-sm font-medium text-[#1F2420]">{spec.label}</dt>
                  <dd className="text-sm italic text-[#525B54]/80 sm:col-span-2">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <PartnershipBanner />
    </div>
  );
}

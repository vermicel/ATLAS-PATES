import { PageHero } from '../../components/common/PageHero';
import { SmartImage } from '../../components/common/SmartImage';
import { PartnershipBanner } from '../../components/sections/PartnershipBanner';
import { getImageSrc, images } from '../../config/images';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function QualityPage() {
  const { language, t } = useLanguage();

  useDocumentSeo({
    title: t.qualityPage.metaTitle,
    description: t.qualityPage.metaDescription,
    language,
    canonicalPath: '/quality',
  });

  return (
    <div>
      <PageHero
        kicker={t.qualityPage.kicker}
        title={t.qualityPage.title}
        subtitle={t.qualityPage.subtitle}
      />

      <section className="bg-white border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6">
              <SmartImage
                src={getImageSrc(images.quality, { width: 1200 })}
                alt={images.quality.alt[language]}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                containerClassName="border border-[#DDD6C7]"
                priority
              />
            </div>

            <div className="lg:col-span-6 divide-y divide-[#DDD6C7] border-t border-b border-[#DDD6C7]">
              {t.qualityPage.pillars.map((pillar) => (
                <div key={pillar.number} className="py-5 space-y-1.5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-medium text-[#6D541D] tabular-nums">
                      {pillar.number}.
                    </span>
                    <h2 className="font-serif-editorial text-xl font-normal text-[#1F2420]">
                      {pillar.title}
                    </h2>
                  </div>
                  <p className="pl-7 text-sm leading-relaxed text-[#525B54]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F5ED]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-24">
          <div className="max-w-2xl space-y-3 mb-10">
            <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420]">
              {t.qualityPage.certsTitle}
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-[#525B54]">
              {t.qualityPage.certsBody}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.qualityPage.certsSlots.map((slot) => (
              <div
                key={slot.title}
                className="bg-white border border-[#DDD6C7] p-6 space-y-2"
              >
                <h3 className="font-serif-editorial text-xl font-normal text-[#1F2420]">
                  {slot.title}
                </h3>
                <p className="text-xs italic text-[#6D541D]">{slot.status}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnershipBanner />
    </div>
  );
}

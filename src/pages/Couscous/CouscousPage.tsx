import { useMemo, useState } from 'react';
import { PageHero } from '../../components/common/PageHero';
import { SmartImage } from '../../components/common/SmartImage';
import { ProductFilter } from '../../components/products/ProductFilter';
import { ProductGrid } from '../../components/products/ProductGrid';
import { PartnershipBanner } from '../../components/sections/PartnershipBanner';
import { getImageSrc, images } from '../../config/images';
import { products } from '../../data/products';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function CouscousPage() {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  useDocumentSeo({
    title: t.couscousPage.metaTitle,
    description: t.couscousPage.metaDescription,
    language,
    canonicalPath: '/couscous',
  });

  const couscousProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (p.category !== 'couscous') return false;
      if (!query) return true;
      return (
        p.name[language].toLowerCase().includes(query) ||
        p.subCategory[language].toLowerCase().includes(query) ||
        p.shortDescription[language].toLowerCase().includes(query)
      );
    });
  }, [language, searchQuery]);

  return (
    <div>
      <PageHero
        kicker={t.couscousPage.kicker}
        title={t.couscousPage.title}
        subtitle={t.couscousPage.subtitle}
      />

      <section className="bg-white border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-16 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6">
              <SmartImage
                src={getImageSrc(images.couscous, { width: 1200 })}
                alt={images.couscous.alt[language]}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                containerClassName="border border-[#DDD6C7]"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420]">
                {t.couscousPage.overviewTitle}
              </h2>
              <p className="text-base leading-[1.7] text-[#525B54]">
                {t.couscousPage.overviewBody}
              </p>
              <p className="text-xs text-[#6D541D] pt-2 border-t border-[#DDD6C7]">
                {t.common.pendingConfirmation}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F5ED]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-16 md:py-24">
          <ProductFilter
            selectedCategory="couscous"
            onCategoryChange={() => {}}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            totalCount={couscousProducts.length}
            hideCategoryTabs
          />
          <ProductGrid products={couscousProducts} />
        </div>
      </section>

      <PartnershipBanner />
    </div>
  );
}

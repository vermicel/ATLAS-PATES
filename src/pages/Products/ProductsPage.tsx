import { useMemo, useState } from 'react';
import { PageHero } from '../../components/common/PageHero';
import {
  ProductFilter,
  type CategoryFilterValue,
} from '../../components/products/ProductFilter';
import { ProductGrid } from '../../components/products/ProductGrid';
import { PartnershipBanner } from '../../components/sections/PartnershipBanner';
import { products } from '../../data/products';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function ProductsPage() {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useDocumentSeo({
    title: t.productsPage.metaTitle,
    description: t.productsPage.metaDescription,
    language,
    canonicalPath: '/products',
  });

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;
      return (
        product.name[language].toLowerCase().includes(query) ||
        product.subCategory[language].toLowerCase().includes(query) ||
        product.shortDescription[language].toLowerCase().includes(query)
      );
    });
  }, [language, searchQuery, selectedCategory]);

  const handleReset = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div>
      <PageHero
        kicker={t.productsPage.kicker}
        title={t.productsPage.title}
        subtitle={t.productsPage.subtitle}
      />

      <section className="bg-[#F8F5ED]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-16 md:py-24">
          <ProductFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            totalCount={filteredProducts.length}
          />

          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <div className="bg-white border border-[#DDD6C7] p-12 text-center space-y-4">
              <h2 className="font-serif-editorial text-2xl font-normal text-[#1F2420]">
                {t.productsPage.noResultsTitle}
              </h2>
              <p className="text-sm text-[#525B54] max-w-md mx-auto">
                {t.productsPage.noResultsBody}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center bg-[#263E2B] px-5 py-2.5 text-sm font-medium text-white cursor-pointer hover:bg-[#1B2D1F]"
              >
                {t.productsPage.resetFilters}
              </button>
            </div>
          )}

          <p className="mt-12 pt-6 border-t border-[#DDD6C7] text-xs leading-relaxed text-[#525B54] max-w-3xl">
            {t.productsPage.disclaimer}
          </p>
        </div>
      </section>

      <PartnershipBanner />
    </div>
  );
}

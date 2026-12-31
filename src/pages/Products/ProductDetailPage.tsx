import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ProductGallery } from '../../components/products/ProductGallery';
import { ProductDetails } from '../../components/products/ProductDetails';
import { ProductSpecifications } from '../../components/products/ProductSpecifications';
import { ProductGrid } from '../../components/products/ProductGrid';
import { PartnershipBanner } from '../../components/sections/PartnershipBanner';
import { products } from '../../data/products';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const product = products.find((item) => item.slug === slug);

  useDocumentSeo({
    title: product
      ? `${product.name[language]} — Atlas Couscous`
      : t.productsPage.metaTitle,
    description: product
      ? product.shortDescription[language]
      : t.productsPage.metaDescription,
    language,
    canonicalPath: product ? `/products/${product.slug}` : '/products',
    structuredData: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name[language],
          description: product.description[language],
          brand: {
            '@type': 'Brand',
            name: 'Atlas Couscous',
          },
          category:
            product.category === 'pasta'
              ? t.productsPage.filterPasta
              : t.productsPage.filterCouscous,
        }
      : null,
  });

  if (!product) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-24 text-center space-y-5">
        <h1 className="font-serif-editorial text-3xl md:text-4xl font-normal text-[#1F2420]">
          {t.productsPage.noResultsTitle}
        </h1>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-[#263E2B] px-6 py-3 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.common.backToProducts}</span>
        </Link>
      </section>
    );
  }

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <div>
      <section className="bg-[#F8F5ED] border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-12 md:py-16">
          <nav
            aria-label="Fil d'Ariane"
            className="mb-10 flex flex-wrap items-center gap-2 text-xs text-[#525B54]"
          >
            <Link to="/products" className="hover:text-[#263E2B]">
              {t.nav.allProducts}
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={product.category === 'pasta' ? '/pasta' : '/couscous'}
              className="hover:text-[#263E2B]"
            >
              {product.category === 'pasta' ? t.nav.pasta : t.nav.couscous}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#1F2420] font-medium">
              {product.name[language]}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <ProductGallery product={product} />
            </div>
            <div className="lg:col-span-6">
              <ProductDetails product={product} />
            </div>
          </div>

          <ProductSpecifications product={product} />
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20">
            <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420] mb-10">
              {t.productDetail.relatedTitle}
            </h2>
            <ProductGrid products={related} />
          </div>
        </section>
      ) : null}

      <PartnershipBanner />
    </div>
  );
}

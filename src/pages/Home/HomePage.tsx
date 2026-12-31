import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SmartImage } from '../../components/common/SmartImage';
import { SectionHeading } from '../../components/common/SectionHeading';
import { ProductGrid } from '../../components/products/ProductGrid';
import { RecipeCard } from '../../components/sections/RecipeCard';
import { PartnershipBanner } from '../../components/sections/PartnershipBanner';
import { getImageSrc, images } from '../../config/images';
import { categories } from '../../data/categories';
import { products } from '../../data/products';
import { recipes } from '../../data/recipes';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function HomePage() {
  const { language, t } = useLanguage();

  useDocumentSeo({
    title:
      language === 'fr'
        ? 'Atlas Couscous — Fabrication de pâtes alimentaires et de couscous'
        : 'Atlas Couscous — Industrial Pasta & Couscous Manufacturing',
    description:
      language === 'fr'
        ? 'Atlas Couscous conçoit et fabrique des gammes de pâtes alimentaires et de couscous. Découvrez notre catalogue, notre outil industriel et nos offres partenaires.'
        : 'Atlas Couscous manufactures structured lines of pasta and couscous. Explore our catalogue, industrial operations, quality framework, and B2B partnerships.',
    language,
    canonicalPath: '/',
  });

  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const featuredRecipes = recipes.slice(0, 3);

  return (
    <div>
      {/* SECTION 1: HERO */}
      <section className="relative bg-[#1B2D1F] text-white dark-surface overflow-hidden">
        <div className="relative min-h-[78vh] lg:min-h-[82vh] flex items-center">
          <div className="absolute inset-0">
            <img
              src={getImageSrc(images.hero, { width: 1800 })}
              alt={images.hero.alt[language]}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#162619]/92 via-[#162619]/72 to-[#162619]/25"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-28">
            <div className="max-w-2xl animate-fade-up">
              <p className="text-xs font-medium tracking-[0.16em] text-[#E9C879] mb-5">
                {t.hero.kicker}
              </p>
              <h1 className="font-serif-editorial text-[clamp(2.4rem,4.6vw,4.25rem)] font-normal leading-[1.08] tracking-[-0.015em] text-white">
                {t.hero.headline}
              </h1>
              <p className="mt-6 text-base md:text-lg leading-[1.65] text-white/85 max-w-xl">
                {t.hero.subheadline}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-[#E9C879] px-7 py-3.5 text-sm font-medium text-[#1F2420] transition-colors duration-150 hover:bg-[#f0d592]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center border border-white/45 px-7 py-3.5 text-sm font-medium text-white transition-colors duration-150 hover:border-white hover:bg-white/10"
                >
                  {t.hero.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPANY INTRODUCTION */}
      <section className="bg-[#F8F5ED] border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6">
              <SmartImage
                src={getImageSrc(images.about, { width: 1200 })}
                alt={images.about.alt[language]}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                containerClassName="border border-[#DDD6C7]"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <SectionHeading
                kicker={t.home.intro.kicker}
                title={t.home.intro.title}
              />
              <p className="text-base leading-[1.7] text-[#525B54]">
                {t.home.intro.body}
              </p>
              <p className="text-xs leading-relaxed text-[#6D541D] pt-2 border-t border-[#DDD6C7]">
                {t.home.intro.note}
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#263E2B] border-b border-[#263E2B] pb-1 transition-colors hover:text-[#6D541D] hover:border-[#6D541D]"
                >
                  <span>{t.home.intro.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PRODUCT CATEGORIES */}
      <section className="bg-white border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-28">
          <SectionHeading
            kicker={t.home.categories.kicker}
            title={t.home.categories.title}
            subtitle={t.home.categories.subtitle}
          />

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {categories.map((cat) => {
              const imgEntry = cat.id === 'pasta' ? images.pasta : images.couscous;
              return (
                <Link
                  key={cat.id}
                  to={cat.path}
                  className="group flex flex-col bg-[#F8F5ED] border border-[#DDD6C7] transition-colors duration-200 hover:border-[#263E2B]"
                >
                  <div className="overflow-hidden">
                    <SmartImage
                      src={getImageSrc(imgEntry, { width: 1200 })}
                      alt={imgEntry.alt[language]}
                      aspectClass="aspect-[4/3]"
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-8 flex flex-1 flex-col justify-between space-y-5">
                    <div>
                      <h3 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420]">
                        {cat.name[language]}
                      </h3>
                      <p className="mt-3 text-sm md:text-base leading-relaxed text-[#525B54]">
                        {cat.shortDescription[language]}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#263E2B]">
                      <span>{t.common.exploreCollection}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PRODUCTS */}
      <section className="bg-[#F8F5ED] border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
            <SectionHeading
              kicker={t.home.featured.kicker}
              title={t.home.featured.title}
              subtitle={t.home.featured.subtitle}
            />
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#263E2B] border-b border-[#263E2B] pb-1 whitespace-nowrap shrink-0 self-start md:self-auto hover:text-[#6D541D] hover:border-[#6D541D] transition-colors"
            >
              <span>{t.home.featured.viewAllCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE ATLAS COUSCOUS */}
      <section className="bg-white border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-28">
          <SectionHeading
            kicker={t.home.pillars.kicker}
            title={t.home.pillars.title}
            subtitle={t.home.pillars.subtitle}
          />

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4 border-t border-[#DDD6C7] pt-10">
            {t.home.pillars.items.map((pillar) => (
              <div key={pillar.number} className="space-y-3">
                <p className="text-xs font-medium tracking-[0.12em] text-[#6D541D] tabular-nums">
                  {pillar.number}.
                </p>
                <h3 className="font-serif-editorial text-xl md:text-2xl font-normal text-[#1F2420]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-[1.65] text-[#525B54]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FACTORY & PRODUCTION */}
      <section className="bg-[#F8F5ED] border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6 order-2 lg:order-1">
              <SectionHeading
                kicker={t.home.factory.kicker}
                title={t.home.factory.title}
              />
              <p className="text-base leading-[1.7] text-[#525B54]">
                {t.home.factory.body}
              </p>
              <ul className="divide-y divide-[#DDD6C7] border-t border-b border-[#DDD6C7]">
                {t.home.factory.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center justify-between py-3 text-sm text-[#1F2420]"
                  >
                    <span>{item}</span>
                    <span className="text-xs text-[#6D541D] tabular-nums">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  to="/factory"
                  className="inline-flex items-center gap-2 bg-[#263E2B] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1B2D1F]"
                >
                  <span>{t.home.factory.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <SmartImage
                src={getImageSrc(images.factory, { width: 1400 })}
                alt={images.factory.alt[language]}
                aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                containerClassName="border border-[#DDD6C7]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: QUALITY & FOOD SAFETY */}
      <section className="bg-white border-b border-[#DDD6C7]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6">
              <SmartImage
                src={getImageSrc(images.quality, { width: 1200 })}
                alt={images.quality.alt[language]}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                containerClassName="border border-[#DDD6C7]"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <SectionHeading
                kicker={t.home.quality.kicker}
                title={t.home.quality.title}
                subtitle={t.home.quality.body}
              />
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-4 border-t border-[#DDD6C7]">
                {t.home.quality.items.map((item) => (
                  <li
                    key={item}
                    className="py-2 text-sm text-[#1F2420] border-b border-[#EFEAE0]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  to="/quality"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#263E2B] border-b border-[#263E2B] pb-1 hover:text-[#6D541D] hover:border-[#6D541D] transition-colors"
                >
                  <span>{t.home.quality.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: RECIPES & INSPIRATION */}
      <section className="bg-[#F8F5ED]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
            <SectionHeading
              kicker={t.home.recipes.kicker}
              title={t.home.recipes.title}
              subtitle={t.home.recipes.subtitle}
            />
            <Link
              to="/recipes"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#263E2B] border-b border-[#263E2B] pb-1 whitespace-nowrap shrink-0 self-start md:self-auto hover:text-[#6D541D] hover:border-[#6D541D] transition-colors"
            >
              <span>{t.home.recipes.viewAllCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {featuredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: BUSINESS PARTNERSHIPS */}
      <PartnershipBanner />
    </div>
  );
}

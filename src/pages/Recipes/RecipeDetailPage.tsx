import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SmartImage } from '../../components/common/SmartImage';
import { PartnershipBanner } from '../../components/sections/PartnershipBanner';
import { getRecipeImageSrc } from '../../config/images';
import { recipes } from '../../data/recipes';
import { products } from '../../data/products';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function RecipeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const recipe = recipes.find((r) => r.slug === slug);
  const pairedProduct = recipe
    ? products.find((p) => p.slug === recipe.pairedProductSlug)
    : undefined;

  useDocumentSeo({
    title: recipe
      ? `${recipe.title[language]} — Atlas Couscous`
      : t.recipesPage.metaTitle,
    description: recipe ? recipe.summary[language] : t.recipesPage.metaDescription,
    language,
    canonicalPath: recipe ? `/recipes/${recipe.slug}` : '/recipes',
    structuredData: recipe
      ? {
          '@context': 'https://schema.org',
          '@type': 'Recipe',
          name: recipe.title[language],
          description: recipe.summary[language],
          recipeYield: recipe.servings,
          recipeIngredient: recipe.ingredients[language],
          recipeInstructions: recipe.steps[language].map((step) => ({
            '@type': 'HowToStep',
            text: step,
          })),
        }
      : null,
  });

  if (!recipe) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-24 text-center space-y-5">
        <h1 className="font-serif-editorial text-3xl font-normal text-[#1F2420]">
          {t.recipesPage.title}
        </h1>
        <Link
          to="/recipes"
          className="inline-flex items-center gap-2 bg-[#263E2B] px-6 py-3 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.common.backToRecipes}</span>
        </Link>
      </section>
    );
  }

  return (
    <div>
      <section className="bg-[#F8F5ED]">
        <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-12 py-12 md:py-20">
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 text-xs text-[#525B54] hover:text-[#263E2B] mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.common.backToRecipes}</span>
          </Link>

          <p className="text-xs font-medium tracking-[0.12em] text-[#6D541D] mb-3">
            {recipe.category === 'pasta'
              ? t.recipesPage.filterPasta
              : t.recipesPage.filterCouscous}
          </p>
          <h1 className="font-serif-editorial text-4xl md:text-5xl font-normal text-[#1F2420] leading-[1.1]">
            {recipe.title[language]}
          </h1>
          <p className="mt-5 text-base md:text-lg leading-[1.65] text-[#525B54] max-w-3xl">
            {recipe.summary[language]}
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-6 max-w-md border-t border-b border-[#DDD6C7] py-4">
            <div>
              <dt className="text-xs text-[#525B54]">{t.recipesPage.prepLabel}</dt>
              <dd className="text-sm font-medium text-[#1F2420] tabular-nums mt-0.5">
                {recipe.prepTime}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#525B54]">{t.recipesPage.cookLabel}</dt>
              <dd className="text-sm font-medium text-[#1F2420] tabular-nums mt-0.5">
                {recipe.cookTime}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#525B54]">
                {t.recipesPage.servingsLabel}
              </dt>
              <dd className="text-sm font-medium text-[#1F2420] tabular-nums mt-0.5">
                {recipe.servings}
              </dd>
            </div>
          </dl>

          <div className="mt-10 border border-[#DDD6C7] bg-white">
            <SmartImage
              src={getRecipeImageSrc(recipe.slug, recipe.category, { width: 1400 })}
              alt={recipe.title[language]}
              aspectClass="aspect-[16/10]"
              priority
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5 space-y-5">
              <h2 className="font-serif-editorial text-2xl font-normal text-[#1F2420]">
                {t.recipesPage.ingredientsTitle}
              </h2>
              <ul className="divide-y divide-[#DDD6C7] border-t border-b border-[#DDD6C7]">
                {recipe.ingredients[language].map((item) => (
                  <li key={item} className="py-3 text-sm text-[#1F2420]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-7 space-y-5">
              <h2 className="font-serif-editorial text-2xl font-normal text-[#1F2420]">
                {t.recipesPage.stepsTitle}
              </h2>
              <ol className="space-y-6">
                {recipe.steps[language].map((step, index) => (
                  <li
                    key={step}
                    className="grid grid-cols-[2rem_1fr] gap-4 pb-6 border-b border-[#DDD6C7] last:border-b-0"
                  >
                    <span className="text-xs font-medium text-[#6D541D] tabular-nums pt-1">
                      0{index + 1}.
                    </span>
                    <p className="text-base leading-[1.7] text-[#1F2420]">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {pairedProduct ? (
            <div className="mt-14 bg-white border border-[#DDD6C7] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-[#6D541D] mb-1">
                  {t.recipesPage.pairedProductTitle}
                </p>
                <p className="font-serif-editorial text-2xl text-[#1F2420]">
                  {pairedProduct.name[language]}
                </p>
              </div>
              <Link
                to={`/products/${pairedProduct.slug}`}
                className="inline-flex items-center gap-2 bg-[#263E2B] px-5 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1B2D1F]"
              >
                <span>{t.common.viewProduct}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <PartnershipBanner />
    </div>
  );
}

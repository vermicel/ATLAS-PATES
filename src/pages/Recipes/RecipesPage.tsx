import { useState } from 'react';
import { PageHero } from '../../components/common/PageHero';
import { RecipeCard } from '../../components/sections/RecipeCard';
import { PartnershipBanner } from '../../components/sections/PartnershipBanner';
import { recipes } from '../../data/recipes';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';
import type { ProductCategoryId } from '../../types';

type RecipeFilter = 'all' | ProductCategoryId;

export function RecipesPage() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<RecipeFilter>('all');

  useDocumentSeo({
    title: t.recipesPage.metaTitle,
    description: t.recipesPage.metaDescription,
    language,
    canonicalPath: '/recipes',
  });

  const visibleRecipes =
    filter === 'all' ? recipes : recipes.filter((r) => r.category === filter);

  const tabs: { value: RecipeFilter; label: string }[] = [
    { value: 'all', label: t.recipesPage.filterAll },
    { value: 'couscous', label: t.recipesPage.filterCouscous },
    { value: 'pasta', label: t.recipesPage.filterPasta },
  ];

  return (
    <div>
      <PageHero
        kicker={t.recipesPage.kicker}
        title={t.recipesPage.title}
        subtitle={t.recipesPage.subtitle}
      />

      <section className="bg-[#F8F5ED]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-16 md:py-24">
          <div
            role="tablist"
            aria-label={t.nav.recipes}
            className="inline-flex flex-wrap items-center gap-2 pb-8 mb-10 border-b border-[#DDD6C7] w-full"
          >
            {tabs.map((tab) => {
              const active = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.value)}
                  className={`cursor-pointer px-4 py-2 text-sm whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? 'bg-[#263E2B] text-white font-medium'
                      : 'bg-transparent text-[#525B54] border border-[#DDD6C7] hover:border-[#263E2B] hover:text-[#263E2B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {visibleRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      <PartnershipBanner />
    </div>
  );
}

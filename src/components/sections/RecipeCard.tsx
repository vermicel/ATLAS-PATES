import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SmartImage } from '../common/SmartImage';
import { getRecipeImageSrc } from '../../config/images';
import { useLanguage } from '../../hooks/LanguageContext';
import type { RecipeRecord } from '../../types';

interface RecipeCardProps {
  recipe: RecipeRecord;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const { language, t } = useLanguage();
  const src = getRecipeImageSrc(recipe.slug, recipe.category, { width: 900 });

  return (
    <article className="group flex flex-col bg-white border border-[#DDD6C7] transition-colors duration-200 hover:border-[#263E2B]/50">
      <Link to={`/recipes/${recipe.slug}`} className="block overflow-hidden">
        <SmartImage
          src={src}
          alt={recipe.title[language]}
          aspectClass="aspect-[4/3]"
          fallbackLabel={recipe.title[language]}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-[#6D541D] mb-2">
          <span>
            {recipe.category === 'pasta'
              ? t.recipesPage.filterPasta
              : t.recipesPage.filterCouscous}
          </span>
          <span aria-hidden="true" className="text-[#DDD6C7]">
            ·
          </span>
          <span className="text-[#525B54] tabular-nums">{recipe.prepTime}</span>
          <span aria-hidden="true" className="text-[#DDD6C7]">
            ·
          </span>
          <span className="text-[#525B54] tabular-nums">
            {recipe.servings} {t.recipesPage.servingsLabel.toLowerCase()}
          </span>
        </div>

        <h3 className="font-serif-editorial text-xl md:text-2xl font-normal text-[#1F2420] leading-snug">
          <Link
            to={`/recipes/${recipe.slug}`}
            className="hover:text-[#263E2B] transition-colors"
          >
            {recipe.title[language]}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#525B54] flex-1">
          {recipe.summary[language]}
        </p>

        <div className="mt-6 pt-4 border-t border-[#EFEAE0]">
          <Link
            to={`/recipes/${recipe.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#263E2B] hover:text-[#6D541D] transition-colors"
          >
            <span>{t.common.viewRecipe}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

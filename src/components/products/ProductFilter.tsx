import { Search, X } from 'lucide-react';
import { useLanguage } from '../../hooks/LanguageContext';
import type { ProductCategoryId } from '../../types';

export type CategoryFilterValue = 'all' | ProductCategoryId;

interface ProductFilterProps {
  selectedCategory: CategoryFilterValue;
  onCategoryChange: (category: CategoryFilterValue) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
  hideCategoryTabs?: boolean;
}

export function ProductFilter({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  totalCount,
  hideCategoryTabs = false,
}: ProductFilterProps) {
  const { t } = useLanguage();

  const tabs: { value: CategoryFilterValue; label: string }[] = [
    { value: 'all', label: t.productsPage.filterAll },
    { value: 'pasta', label: t.productsPage.filterPasta },
    { value: 'couscous', label: t.productsPage.filterCouscous },
  ];

  return (
    <div className="flex flex-col gap-6 pb-8 mb-10 border-b border-[#DDD6C7] lg:flex-row lg:items-center lg:justify-between">
      {!hideCategoryTabs ? (
        <div
          role="tablist"
          aria-label={t.nav.products}
          className="inline-flex flex-wrap items-center gap-2"
        >
          {tabs.map((tab) => {
            const active = selectedCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(tab.value)}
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
      ) : (
        <p className="text-sm text-[#525B54] tabular-nums">
          <span className="font-medium text-[#1F2420]">{totalCount}</span>{' '}
          {t.productsPage.resultsCount}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525B54]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.productsPage.searchPlaceholder}
            aria-label={t.productsPage.searchPlaceholder}
            className="w-full bg-white border border-[#DDD6C7] pl-10 pr-9 py-2.5 text-sm text-[#1F2420] placeholder:text-[#525B54]/70 focus:border-[#263E2B] focus:outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={t.productsPage.resetFilters}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#525B54] hover:text-[#263E2B] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {!hideCategoryTabs ? (
          <p className="text-xs text-[#525B54] tabular-nums whitespace-nowrap">
            <span className="font-medium text-[#1F2420]">{totalCount}</span>{' '}
            {t.productsPage.resultsCount}
          </p>
        ) : null}
      </div>
    </div>
  );
}

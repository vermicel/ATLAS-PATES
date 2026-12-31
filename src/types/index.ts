export type Language = 'fr' | 'en';

export type LocalizedText = {
  fr: string;
  en: string;
};

export type ProductCategoryId = 'pasta' | 'couscous';

export interface ProductRecord {
  id: string;
  slug: string;
  category: ProductCategoryId;
  subCategory: LocalizedText;
  featured: boolean;
  /** Marks proposed catalogue entries awaiting final company confirmation. */
  status: 'pending_confirmation';
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  /** Editable specification placeholders — null indicates pending official data. */
  specifications: {
    reference: string | null;
    barcode: string | null;
    ingredients: LocalizedText | null;
    nutrition: LocalizedText | null;
    packagingSizes: LocalizedText | null;
    cookingInstructions: LocalizedText | null;
    storageInstructions: LocalizedText | null;
    grainOrCutProfile: LocalizedText | null;
  };
}

export interface CategoryRecord {
  id: ProductCategoryId;
  slug: string;
  path: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  editorialIntro: LocalizedText;
}

export interface RecipeRecord {
  id: string;
  slug: string;
  category: ProductCategoryId;
  title: LocalizedText;
  summary: LocalizedText;
  prepTime: string;
  cookTime: string;
  servings: string;
  pairedProductSlug: string;
  ingredients: {
    fr: string[];
    en: string[];
  };
  steps: {
    fr: string[];
    en: string[];
  };
}

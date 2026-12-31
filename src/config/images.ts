import heroAtlasWheat from '../assets/images/hero_atlas_wheat_1798729184131.jpg';
import collectionPastaStudio from '../assets/images/collection_pasta_studio_1798729184489.jpg';
import collectionCouscousStudio from '../assets/images/collection_couscous_studio_1798729185372.jpg';
import factoryModernHall from '../assets/images/factory_modern_hall_1798729185966.jpg';
import qualitySemolinaLab from '../assets/images/quality_semolina_lab_1798729186183.jpg';
import recipeMediterraneanTable from '../assets/images/recipe_mediterranean_table_1798729185286.jpg';

/**
 * CENTRALIZED MEDIA & CLOUDINARY CONFIGURATION
 * --------------------------------------------
 * All official company photography and product packaging images will be hosted on Cloudinary.
 *
 * To replace any image with an official Cloudinary asset:
 *   1. Paste the exact Cloudinary URL into the matching field inside `cloudinaryUrls`.
 *   2. Do NOT modify component files.
 *   3. `getImageSrc()` automatically injects `f_auto,q_auto` optimization parameters
 *      on Cloudinary URLs (`res.cloudinary.com/.../upload/...`).
 *
 * Local editorial images imported above serve strictly as unbranded visual fallbacks
 * until official Atlas Couscous photography is uploaded.
 * No Cloudinary URLs are invented or hardcoded.
 */

export interface ImageAssetEntry {
  /** Official Cloudinary URL supplied by the owner. Leave empty until provided. */
  cloudinaryUrl: string;
  /** Optional local unbranded editorial fallback shown while cloudinaryUrl is empty. */
  fallbackAsset: string;
  /** Accessible alt text in French and English. */
  alt: {
    fr: string;
    en: string;
  };
}

export const images = {
  logo: {
    cloudinaryUrl: '',
    fallbackAsset: '',
    alt: {
      fr: 'Logo Atlas Couscous',
      en: 'Atlas Couscous logo',
    },
  } satisfies ImageAssetEntry,

  hero: {
    cloudinaryUrl: '',
    fallbackAsset: heroAtlasWheat,
    alt: {
      fr: 'Blé dur doré, grains de couscous et pâtes sèches sur une table en pierre sombre',
      en: 'Golden durum wheat, couscous grains, and dry pasta on a dark stone table',
    },
  } satisfies ImageAssetEntry,

  about: {
    cloudinaryUrl: '',
    fallbackAsset: qualitySemolinaLab,
    alt: {
      fr: 'Sélection de semoule de blé dur et grains contrôlés sur paillasse',
      en: 'Selection of durum wheat semolina and inspected grains on workbench',
    },
  } satisfies ImageAssetEntry,

  pasta: {
    cloudinaryUrl: '',
    fallbackAsset: collectionPastaStudio,
    alt: {
      fr: 'Assortiment de pâtes sèches dorées en bols en céramique sur pierre claire',
      en: 'Assortment of golden dry pasta varieties in ceramic bowls on pale limestone',
    },
  } satisfies ImageAssetEntry,

  couscous: {
    cloudinaryUrl: '',
    fallbackAsset: collectionCouscousStudio,
    alt: {
      fr: 'Grains de couscous fin et moyen dans des bols en céramique avec épis de blé',
      en: 'Fine and medium couscous grains in ceramic bowls with wheat stalks',
    },
  } satisfies ImageAssetEntry,

  factory: {
    cloudinaryUrl: '',
    fallbackAsset: factoryModernHall,
    alt: {
      fr: 'Hall industriel moderne équipé de silos en acier inoxydable et lignes automatisées',
      en: 'Modern industrial hall equipped with stainless-steel silos and automated lines',
    },
  } satisfies ImageAssetEntry,

  quality: {
    cloudinaryUrl: '',
    fallbackAsset: qualitySemolinaLab,
    alt: {
      fr: 'Laboratoire de contrôle qualité avec tamis en acier inoxydable et échantillons de semoule',
      en: 'Quality control laboratory with stainless-steel testing sieves and semolina samples',
    },
  } satisfies ImageAssetEntry,

  recipeCouscous: {
    cloudinaryUrl: '',
    fallbackAsset: recipeMediterraneanTable,
    alt: {
      fr: 'Plat de couscous méditerranéen aux légumes rôtis, pois chiches et herbes fraîches',
      en: 'Mediterranean couscous platter with roasted vegetables, chickpeas, and fresh herbs',
    },
  } satisfies ImageAssetEntry,

  recipePasta: {
    cloudinaryUrl: '',
    fallbackAsset: collectionPastaStudio,
    alt: {
      fr: 'Pâtes alimentaires sèches prêtes à être cuisinées',
      en: 'Dry pasta varieties prepared for cooking',
    },
  } satisfies ImageAssetEntry,

  /**
   * Individual product image slots (13 pasta varieties + 6 couscous varieties).
   * Paste exact Cloudinary packaging/product URLs into the corresponding key.
   */
  products: {
    macaroni: '',
    vermicelli: '',
    spaghetti: '',
    penne: '',
    fusilli: '',
    rigatoni: '',
    farfalle: '',
    linguine: '',
    tagliatelle: '',
    lasagne: '',
    orzo: '',
    coquillettes: '',
    conchiglie: '',
    'couscous-fin': '',
    'couscous-moyen': '',
    'couscous-gros': '',
    'couscous-complet': '',
    'couscous-orge': '',
    'couscous-restauration': '',
  } as Record<string, string>,

  /**
   * Secondary recipe image slots for future Cloudinary uploads.
   */
  recipes: {
    'couscous-legumes-rotis': '',
    'salade-couscous-fin-agrumes': '',
    'pates-mediterraneennes-herbes': '',
    'vermicelles-bouillon-parfume': '',
  } as Record<string, string>,
};

export interface CloudinaryTransformOptions {
  width?: number;
  quality?: 'auto' | number;
  format?: 'auto' | 'webp' | 'avif';
}

/**
 * Applies Cloudinary delivery optimizations (`f_auto,q_auto`, optional width)
 * when the URL is a valid Cloudinary delivery URL. Non-Cloudinary URLs are returned unchanged.
 */
export function optimizeCloudinaryUrl(
  url: string,
  options: CloudinaryTransformOptions = {}
): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (!trimmed.includes('res.cloudinary.com') || !trimmed.includes('/upload/')) {
    return trimmed;
  }

  const transforms: string[] = [
    `f_${options.format ?? 'auto'}`,
    `q_${options.quality ?? 'auto'}`,
  ];
  if (options.width) {
    transforms.push(`w_${options.width}`, 'c_limit');
  }

  const marker = '/upload/';
  const index = trimmed.indexOf(marker);
  if (index === -1) return trimmed;

  const afterUpload = trimmed.slice(index + marker.length);
  // Avoid duplicating transforms if caller already supplied f_auto/q_auto
  if (/^(f_auto|q_auto|w_\d+)/.test(afterUpload)) {
    return trimmed;
  }

  return `${trimmed.slice(0, index + marker.length)}${transforms.join(',')}/${afterUpload}`;
}

/**
 * Resolves the best available image source for a core site entry.
 */
export function getImageSrc(
  entry: ImageAssetEntry,
  options?: CloudinaryTransformOptions
): string {
  if (entry.cloudinaryUrl && entry.cloudinaryUrl.trim().length > 0) {
    return optimizeCloudinaryUrl(entry.cloudinaryUrl, options);
  }
  return entry.fallbackAsset;
}

/**
 * Resolves a product image URL from `images.products[slug]`, falling back
 * to the unbranded category editorial photograph if not yet supplied.
 */
export function getProductImageSrc(
  slug: string,
  category: 'pasta' | 'couscous',
  options?: CloudinaryTransformOptions
): { src: string; isOfficialAsset: boolean } {
  const cloudUrl = images.products[slug];
  if (cloudUrl && cloudUrl.trim().length > 0) {
    return {
      src: optimizeCloudinaryUrl(cloudUrl, options),
      isOfficialAsset: true,
    };
  }
  return {
    src: getImageSrc(category === 'pasta' ? images.pasta : images.couscous, options),
    isOfficialAsset: false,
  };
}

/**
 * Resolves a recipe image URL from `images.recipes[slug]`, falling back
 * to the unbranded culinary editorial photograph if not yet supplied.
 */
export function getRecipeImageSrc(
  slug: string,
  category: 'pasta' | 'couscous',
  options?: CloudinaryTransformOptions
): string {
  const cloudUrl = images.recipes[slug];
  if (cloudUrl && cloudUrl.trim().length > 0) {
    return optimizeCloudinaryUrl(cloudUrl, options);
  }
  return getImageSrc(
    category === 'couscous' ? images.recipeCouscous : images.recipePasta,
    options
  );
}

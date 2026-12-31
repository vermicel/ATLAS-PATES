import type { ProductRecord } from '../types';

const emptySpecs = {
  reference: null,
  barcode: null,
  ingredients: null,
  nutrition: null,
  packagingSizes: null,
  cookingInstructions: null,
  storageInstructions: null,
  grainOrCutProfile: null,
};

/**
 * Scalable product catalogue structure:
 *   - 13 proposed Pasta entries
 *   - 6 proposed Couscous entries
 *
 * No unverified specifications (ingredients, nutrition, weights, barcodes, references)
 * are fabricated. All null fields display clean editable placeholders in the UI.
 */
export const products: ProductRecord[] = [
  // --- PASTA COLLECTION (13 varieties) ---
  {
    id: 'pasta-01',
    slug: 'macaroni',
    category: 'pasta',
    subCategory: { fr: 'Pâtes courtes', en: 'Short pasta' },
    featured: true,
    status: 'pending_confirmation',
    name: { fr: 'Macaroni', en: 'Macaroni' },
    shortDescription: {
      fr: 'Format coudé incontournable, pensé pour les plats gratinés et préparations en sauce.',
      en: 'Classic curved format suited to baked dishes and rich sauces.',
    },
    description: {
      fr: 'Fiche catalogue dédiée à la variété Macaroni. Les informations officielles sur la composition, le calibre de coupe, les temps de cuisson et les conditionnements seront renseignées après confirmation.',
      en: 'Catalogue entry dedicated to the Macaroni variety. Official details on composition, cut size, cooking times, and packaging formats will be populated upon confirmation.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-02',
    slug: 'vermicelli',
    category: 'pasta',
    subCategory: { fr: 'Pâtes fines', en: 'Fine pasta' },
    featured: true,
    status: 'pending_confirmation',
    name: { fr: 'Vermicelle', en: 'Vermicelli' },
    shortDescription: {
      fr: 'Format fin et délicat destiné aux potages, bouillons et recettes traditionnelles.',
      en: 'Fine, delicate cut designed for broths, soups, and traditional preparations.',
    },
    description: {
      fr: 'Fiche catalogue dédiée à la variété Vermicelle. La présentation finale précisera le format exact (vrac ou nids), les ingrédients et les instructions officielles de cuisson.',
      en: 'Catalogue entry dedicated to the Vermicelli variety. Final specifications will confirm exact format, ingredients, and official cooking guidance.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-03',
    slug: 'spaghetti',
    category: 'pasta',
    subCategory: { fr: 'Pâtes longues', en: 'Long pasta' },
    featured: true,
    status: 'pending_confirmation',
    name: { fr: 'Spaghetti', en: 'Spaghetti' },
    shortDescription: {
      fr: 'Pâte longue emblématique, adaptée aux sauces légères comme aux recettes méditerranéennes.',
      en: 'Signature long pasta cut suited to light sauces and Mediterranean dishes.',
    },
    description: {
      fr: 'Fiche catalogue dédiée à la variété Spaghetti. Les caractéristiques officielles (épaisseur, poids des sachets, valeurs nutritionnelles) restent à compléter.',
      en: 'Catalogue entry dedicated to the Spaghetti variety. Official attributes including thickness, pack weights, and nutritional values remain to be provided.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-04',
    slug: 'penne',
    category: 'pasta',
    subCategory: { fr: 'Pâtes courtes', en: 'Short pasta' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Penne', en: 'Penne' },
    shortDescription: {
      fr: 'Cylindres biseautés conçus pour retenir les sauces onctueuses et les préparations au four.',
      en: 'Diagonal-cut tubes designed to hold sauces and baked preparations.',
    },
    description: {
      fr: 'Fiche catalogue dédiée à la variété Penne. Détails techniques, code-barres et formats de distribution à insérer après validation.',
      en: 'Catalogue entry dedicated to the Penne variety. Technical details, barcode, and distribution pack sizes will be inserted after validation.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-05',
    slug: 'fusilli',
    category: 'pasta',
    subCategory: { fr: 'Pâtes courtes', en: 'Short pasta' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Fusilli', en: 'Fusilli' },
    shortDescription: {
      fr: 'Forme spiralée polyvalente pour les salades composées et les sauces parfumées.',
      en: 'Versatile spiral shape for composed salads and aromatic sauces.',
    },
    description: {
      fr: 'Fiche catalogue dédiée à la variété Fusilli. Les données officielles relatives à la recette et au conditionnement seront publiées ici.',
      en: 'Catalogue entry dedicated to the Fusilli variety. Official recipe and packaging specifications will be published here.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-06',
    slug: 'rigatoni',
    category: 'pasta',
    subCategory: { fr: 'Pâtes courtes', en: 'Short pasta' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Rigatoni', en: 'Rigatoni' },
    shortDescription: {
      fr: 'Tubes généreux prévus pour les sauces riches et les cuissons mijotées.',
      en: 'Generous tubular cut suited to hearty sauces and slow-simmered recipes.',
    },
    description: {
      fr: 'Entrée proposée pour la variété Rigatoni. À confirmer selon la gamme définitive de l’entreprise.',
      en: 'Proposed catalogue entry for Rigatoni. Subject to confirmation against the final company product line.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-07',
    slug: 'farfalle',
    category: 'pasta',
    subCategory: { fr: 'Pâtes fantaisie', en: 'Specialty cuts' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Farfalle', en: 'Farfalle' },
    shortDescription: {
      fr: 'Format papillon apprécié pour les assiettes familiales et les salades froides.',
      en: 'Bow-tie shape appreciated in family dishes and chilled salads.',
    },
    description: {
      fr: 'Entrée proposée pour la variété Farfalle. Spécifications techniques et disponibilités à confirmer.',
      en: 'Proposed catalogue entry for Farfalle. Technical specifications and availability to be confirmed.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-08',
    slug: 'linguine',
    category: 'pasta',
    subCategory: { fr: 'Pâtes longues', en: 'Long pasta' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Linguine', en: 'Linguine' },
    shortDescription: {
      fr: 'Rubans fins et légèrement aplatis pour les préparations à l’huile d’olive et aux herbes.',
      en: 'Slender flat ribbons ideal for olive oil and herb preparations.',
    },
    description: {
      fr: 'Entrée proposée pour la variété Linguine. Les informations nutritionnelles et de conditionnement restent à renseigner.',
      en: 'Proposed catalogue entry for Linguine. Nutritional and packaging information remains to be provided.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-09',
    slug: 'tagliatelle',
    category: 'pasta',
    subCategory: { fr: 'Pâtes longues', en: 'Long pasta' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Tagliatelle', en: 'Tagliatelle' },
    shortDescription: {
      fr: 'Larges rubans destinés aux recettes gastronomiques et familiales généreuses.',
      en: 'Broad ribbon cut suited to generous family and culinary dishes.',
    },
    description: {
      fr: 'Entrée proposée pour la variété Tagliatelle. Disponibilité réelle et caractéristiques à confirmer.',
      en: 'Proposed catalogue entry for Tagliatelle. Active availability and product attributes to be confirmed.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-10',
    slug: 'lasagne',
    category: 'pasta',
    subCategory: { fr: 'Feuilles', en: 'Sheets' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Lasagne', en: 'Lasagne' },
    shortDescription: {
      fr: 'Feuilles de pâte conçues pour les préparations étagées cuites au four.',
      en: 'Flat pasta sheets designed for layered oven-baked preparations.',
    },
    description: {
      fr: 'Entrée proposée pour la variété Lasagne. Les dimensions et conseils de cuisson seront ajoutés dès validation.',
      en: 'Proposed catalogue entry for Lasagne. Dimensions and baking instructions will be added upon confirmation.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-11',
    slug: 'orzo',
    category: 'pasta',
    subCategory: { fr: 'Pâtes fines', en: 'Fine pasta' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Orzo (Langues d’oiseau)', en: 'Orzo' },
    shortDescription: {
      fr: 'Petites pâtes en forme de grains pour les soupes, pilafs et salades méditerranéennes.',
      en: 'Grain-shaped small pasta suited to soups, pilafs, and Mediterranean salads.',
    },
    description: {
      fr: 'Entrée proposée pour la variété Orzo. Données officielles à renseigner avant publication commerciale définitive.',
      en: 'Proposed catalogue entry for Orzo. Official details to be supplied prior to final commercial release.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-12',
    slug: 'coquillettes',
    category: 'pasta',
    subCategory: { fr: 'Pâtes courtes', en: 'Short pasta' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Coquillettes', en: 'Elbow Macaroni (Coquillettes)' },
    shortDescription: {
      fr: 'Petit format tubulaire courbé particulièrement apprécié au quotidien.',
      en: 'Small curved tubular shape popular for everyday meals.',
    },
    description: {
      fr: 'Entrée proposée pour la variété Coquillettes. Informations de référence et formats d’emballage à compléter.',
      en: 'Proposed catalogue entry for Coquillettes. Reference codes and packaging options to be provided.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'pasta-13',
    slug: 'conchiglie',
    category: 'pasta',
    subCategory: { fr: 'Pâtes fantaisie', en: 'Specialty cuts' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Conchiglie', en: 'Conchiglie' },
    shortDescription: {
      fr: 'Forme de coquillage conçue pour capturer délicatement les sauces et garnitures.',
      en: 'Shell-shaped format engineered to cradle sauces and vegetable garnishes.',
    },
    description: {
      fr: 'Entrée proposée pour la variété Conchiglie. Détails officiels à intégrer après validation du catalogue.',
      en: 'Proposed catalogue entry for Conchiglie. Official details to be integrated once the catalogue is finalized.',
    },
    specifications: { ...emptySpecs },
  },

  // --- COUSCOUS COLLECTION (6 varieties / grain sizes) ---
  {
    id: 'couscous-01',
    slug: 'couscous-fin',
    category: 'couscous',
    subCategory: { fr: 'Granulométrie fine', en: 'Fine grain' },
    featured: true,
    status: 'pending_confirmation',
    name: { fr: 'Couscous Fin', en: 'Fine Couscous' },
    shortDescription: {
      fr: 'Grain fin pensé pour les salades, taboulés et préparations délicates.',
      en: 'Fine grain profile suited to salads, tabbouleh, and delicate dishes.',
    },
    description: {
      fr: 'Fiche catalogue dédiée au Couscous Fin. La granulométrie exacte, les ingrédients, le tableau nutritionnel et les instructions de préparation restent à compléter.',
      en: 'Catalogue entry dedicated to Fine Couscous. Exact grain diameter, ingredients, nutrition panel, and steaming instructions remain to be provided.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'couscous-02',
    slug: 'couscous-moyen',
    category: 'couscous',
    subCategory: { fr: 'Granulométrie moyenne', en: 'Medium grain' },
    featured: true,
    status: 'pending_confirmation',
    name: { fr: 'Couscous Moyen', en: 'Medium Couscous' },
    shortDescription: {
      fr: 'Grain polyvalent de référence pour les recettes traditionnelles et quotidiennes.',
      en: 'Versatile classic grain suited to traditional and everyday dishes.',
    },
    description: {
      fr: 'Fiche catalogue dédiée au Couscous Moyen. Les spécifications techniques officielles et visuels d’emballage seront ajoutés via la configuration centrale.',
      en: 'Catalogue entry dedicated to Medium Couscous. Verified specifications and official packaging photography will be added through central configuration.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'couscous-03',
    slug: 'couscous-gros',
    category: 'couscous',
    subCategory: { fr: 'Gros grain', en: 'Coarse grain' },
    featured: true,
    status: 'pending_confirmation',
    name: { fr: 'Couscous Gros', en: 'Coarse Couscous' },
    shortDescription: {
      fr: 'Grains plus généreux destinés aux plats mijotés et présentations de caractère.',
      en: 'Larger rounded grains suited to hearty simmered recipes and centerpiece dishes.',
    },
    description: {
      fr: 'Fiche catalogue dédiée au Couscous Gros. Les paramètres exacts de calibrage, cuisson et conditionnement seront complétés ultérieurement.',
      en: 'Catalogue entry dedicated to Coarse Couscous. Exact sizing, cooking, and packaging parameters will be inserted upon confirmation.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'couscous-04',
    slug: 'couscous-complet',
    category: 'couscous',
    subCategory: { fr: 'Céréales complètes', en: 'Whole grain' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Couscous Complet', en: 'Whole Wheat Couscous' },
    shortDescription: {
      fr: 'Variété complète proposée en option catalogue pour élargir l’offre nutritionnelle.',
      en: 'Whole-grain variety structured as a proposed catalogue option.',
    },
    description: {
      fr: 'Entrée proposée pour le Couscous Complet. À confirmer selon la disponibilité réelle dans la gamme Atlas Couscous.',
      en: 'Proposed catalogue entry for Whole Wheat Couscous. Subject to confirmation against active Atlas Couscous production.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'couscous-05',
    slug: 'couscous-orge',
    category: 'couscous',
    subCategory: { fr: 'Spécialité', en: 'Specialty' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Couscous d’Orge', en: 'Barley Couscous' },
    shortDescription: {
      fr: 'Déclinaison céréalière traditionnelle prévue comme emplacement catalogue évolutif.',
      en: 'Traditional cereal variant prepared as a configurable catalogue slot.',
    },
    description: {
      fr: 'Entrée proposée pour le Couscous d’Orge. Aucune composition ni allégation n’est affirmée avant validation officielle.',
      en: 'Proposed catalogue entry for Barley Couscous. No composition or nutritional claims are stated prior to official verification.',
    },
    specifications: { ...emptySpecs },
  },
  {
    id: 'couscous-06',
    slug: 'couscous-restauration',
    category: 'couscous',
    subCategory: { fr: 'Format professionnel', en: 'Foodservice format' },
    featured: false,
    status: 'pending_confirmation',
    name: { fr: 'Couscous Format Restauration', en: 'Foodservice Couscous' },
    shortDescription: {
      fr: 'Structure dédiée aux conditionnements professionnels destinés aux grossistes et collectivités.',
      en: 'Structured entry reserved for bulk and foodservice packaging formats.',
    },
    description: {
      fr: 'Fiche réservée aux conditionnements professionnels (sacs et formats grands volumes). Les poids exacts et paliers logistiques restent à compléter.',
      en: 'Entry reserved for bulk and catering packaging formats. Exact weights and palletization details remain to be provided.',
    },
    specifications: { ...emptySpecs },
  },
];

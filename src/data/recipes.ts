import type { RecipeRecord } from '../types';

export const recipes: RecipeRecord[] = [
  {
    id: 'rec-01',
    slug: 'couscous-legumes-rotis',
    category: 'couscous',
    title: {
      fr: 'Couscous méditerranéen aux légumes rôtis',
      en: 'Mediterranean Roasted Vegetable Couscous',
    },
    summary: {
      fr: 'Un couscous aéré servi avec des carottes, courgettes, pois chiches et herbes fraîches relevés d’huile d’olive.',
      en: 'Fluffy steamed couscous topped with roasted carrots, zucchini, chickpeas, olive oil, and fresh herbs.',
    },
    prepTime: '20 min',
    cookTime: '35 min',
    servings: '4',
    pairedProductSlug: 'couscous-moyen',
    ingredients: {
      fr: [
        'Couscous moyen (selon portions)',
        'Carottes et courgettes coupées en bâtonnets',
        'Pois chiches cuits',
        'Oignons émincés',
        'Huile d’olive vierge extra',
        'Persil plat et coriandre fraîche',
        'Sel et poivre noir',
      ],
      en: [
        'Medium couscous (per serving)',
        'Carrots and zucchini cut into batons',
        'Cooked chickpeas',
        'Sliced onions',
        'Extra virgin olive oil',
        'Flat-leaf parsley and fresh herbs',
        'Salt and black pepper',
      ],
    },
    steps: {
      fr: [
        'Rôtir les légumes assaisonnés d’huile d’olive au four jusqu’à ce qu’ils soient tendres et légèrement dorés.',
        'Préparer le couscous selon les instructions officielles du paquet en l’égrenant soigneusement à la fourchette.',
        'Dresser le couscous dans un grand plat, disposer les légumes rôtis, les pois chiches et parsemer d’herbes fraîches.',
      ],
      en: [
        'Roast the seasoned vegetables with olive oil until tender and lightly caramelized.',
        'Prepare the couscous according to official packaging instructions, fluffing gently with a fork.',
        'Arrange the couscous on a wide serving platter, top with roasted vegetables and chickpeas, and finish with fresh herbs.',
      ],
    },
  },
  {
    id: 'rec-02',
    slug: 'salade-couscous-fin-agrumes',
    category: 'couscous',
    title: {
      fr: 'Salade tiède de couscous fin aux herbes',
      en: 'Warm Herb & Fine Couscous Salad',
    },
    summary: {
      fr: 'Une préparation légère associant couscous fin, zestes d’agrumes, menthe et légumes croquants.',
      en: 'A light salad pairing fine couscous with citrus zest, fresh mint, and crisp seasonal vegetables.',
    },
    prepTime: '15 min',
    cookTime: '10 min',
    servings: '4',
    pairedProductSlug: 'couscous-fin',
    ingredients: {
      fr: [
        'Couscous fin',
        'Concombre et tomates cerises',
        'Zeste et jus de citron',
        'Feuilles de menthe et persil ciselés',
        'Huile d’olive et assaisonnement',
      ],
      en: [
        'Fine couscous',
        'Cucumber and cherry tomatoes',
        'Lemon zest and juice',
        'Chopped fresh mint and parsley',
        'Olive oil and seasoning',
      ],
    },
    steps: {
      fr: [
        'Hydrater le couscous fin selon les recommandations du fabricant puis laisser tiédir.',
        'Tailler le concombre et les tomates en petits dés réguliers.',
        'Mélanger délicatement avec le jus de citron, l’huile d’olive et les herbes fraîches avant de servir.',
      ],
      en: [
        'Hydrate the fine couscous following package instructions, then let cool slightly.',
        'Dice the cucumber and halve the cherry tomatoes evenly.',
        'Fold gently with lemon juice, olive oil, and chopped herbs before serving.',
      ],
    },
  },
  {
    id: 'rec-03',
    slug: 'pates-mediterraneennes-herbes',
    category: 'pasta',
    title: {
      fr: 'Pâtes courtes aux légumes du soleil',
      en: 'Mediterranean Garden Short Pasta',
    },
    summary: {
      fr: 'Une assiette simple mettant à l’honneur la tenue des pâtes courtes avec tomates, basilic et huile d’olive.',
      en: 'A simple dish highlighting short pasta paired with ripe tomatoes, fresh basil, and olive oil.',
    },
    prepTime: '15 min',
    cookTime: '20 min',
    servings: '4',
    pairedProductSlug: 'penne',
    ingredients: {
      fr: [
        'Penne ou macaroni',
        'Tomates mûres concassées',
        'Ail émincé',
        'Huile d’olive vierge extra',
        'Feuilles de basilic frais',
      ],
      en: [
        'Penne or macaroni',
        'Ripe crushed tomatoes',
        'Minced garlic',
        'Extra virgin olive oil',
        'Fresh basil leaves',
      ],
    },
    steps: {
      fr: [
        'Faire revenir doucement l’ail dans l’huile d’olive puis ajouter les tomates concassées.',
        'Cuire les pâtes dans un grand volume d’eau salée en respectant le temps indiqué sur l’emballage.',
        'Égoutter, enrober de sauce et parsemer de basilic frais juste avant de servir.',
      ],
      en: [
        'Gently warm the garlic in olive oil, then add the crushed tomatoes and simmer.',
        'Cook the pasta in generously salted water according to package directions.',
        'Drain, toss with the warm sauce, and finish with fresh basil leaves.',
      ],
    },
  },
  {
    id: 'rec-04',
    slug: 'vermicelles-bouillon-parfume',
    category: 'pasta',
    title: {
      fr: 'Bouillon clair aux vermicelles et épices douces',
      en: 'Fragrant Vermicelli & Herb Broth',
    },
    summary: {
      fr: 'Un bouillon réconfortant aux légumes fins, herbes fraîches et vermicelles dorés.',
      en: 'A comforting clear broth with finely diced vegetables, fresh herbs, and delicate vermicelli.',
    },
    prepTime: '10 min',
    cookTime: '20 min',
    servings: '4',
    pairedProductSlug: 'vermicelli',
    ingredients: {
      fr: [
        'Vermicelles',
        'Bouillon de légumes maison',
        'Branche de céleri et carotte en brunoise',
        'Coriandre ou persil frais',
        'Filet de jus de citron',
      ],
      en: [
        'Vermicelli',
        'Vegetable broth',
        'Finely diced celery and carrot',
        'Fresh cilantro or parsley',
        'Squeeze of fresh lemon juice',
      ],
    },
    steps: {
      fr: [
        'Porter le bouillon à frémissement avec la brunoise de légumes jusqu’à tendreté.',
        'Ajouter les vermicelles et poursuivre la cuisson selon le temps indiqué sur le sachet.',
        'Servir chaud avec des herbes ciselées et quelques gouttes de citron.',
      ],
      en: [
        'Bring the broth to a gentle simmer with the diced vegetables until tender.',
        'Add the vermicelli and cook according to official package guidance.',
        'Serve warm topped with fresh herbs and a light squeeze of lemon.',
      ],
    },
  },
];

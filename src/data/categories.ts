import type { CategoryRecord } from '../types';

export const categories: CategoryRecord[] = [
  {
    id: 'pasta',
    slug: 'pasta',
    path: '/pasta',
    name: {
      fr: 'Collection Pâtes',
      en: 'Pasta Collection',
    },
    shortDescription: {
      fr: 'Macaroni, vermicelle, spaghetti, penne, fusilli et variétés complémentaires structurées pour un catalogue d’environ 13 formats.',
      en: 'Macaroni, vermicelli, spaghetti, penne, fusilli, and complementary shapes organized for an approximately 13-variety catalogue.',
    },
    editorialIntro: {
      fr: 'Notre gamme de pâtes alimentaires réunit des coupes courtes, longues et fines adaptées à la cuisine familiale comme à la distribution professionnelle.',
      en: 'Our pasta division organizes short, long, and fine cuts suited to everyday home cooking as well as commercial distribution.',
    },
  },
  {
    id: 'couscous',
    slug: 'couscous',
    path: '/couscous',
    name: {
      fr: 'Collection Couscous',
      en: 'Couscous Collection',
    },
    shortDescription: {
      fr: 'Différentes variétés, granulométries et formats de conditionnement prêts à intégrer les fiches techniques officielles.',
      en: 'Multiple varieties, grain sizes, and packaging formats ready for official technical specifications.',
    },
    editorialIntro: {
      fr: 'Déclinée par taille de grain et profil céréalier, la collection couscous est pensée pour la vente au détail et les circuits professionnels.',
      en: 'Structured by grain size and cereal profile, the couscous collection serves both retail shelves and foodservice channels.',
    },
  },
];

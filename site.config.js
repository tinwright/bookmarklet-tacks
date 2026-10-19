/** Branding and curation for the catalog site. */
export default {
  title: 'bookmarklet-tacks',
  tagline: 'One-click tools for any page, from your bookmarks bar',
  intro: 'Drag one to your bookmarks bar, then click it on any page. Nothing to install, nothing that runs until you click.',
  languages: ['en', 'fr', 'es'],
  translations: {
    fr: {
      tagline: 'Des outils en un clic pour n’importe quelle page, depuis votre barre de favoris',
      intro: 'Faites-en glisser un dans votre barre de favoris, puis cliquez dessus sur n’importe quelle page. Rien à installer, rien ne s’exécute avant votre clic.',
    },
    es: {
      tagline: 'Herramientas de un clic para cualquier página, desde tu barra de marcadores',
      intro: 'Arrastra una a tu barra de marcadores y haz clic en ella en cualquier página. Nada que instalar y nada se ejecuta hasta que haces clic.',
    },
  },
  repoUrl: 'https://github.com/tinwright/bookmarklet-tacks',
  siteUrl: 'https://tinwright.github.io/bookmarklet-tacks',
  license: 'MIT',
  branch: 'main',
  itemsDir: 'bookmarklets',
  items: {
    // The template's example: kept as a model for new tools and for the tests, but not listed.
    example: { hidden: true },
  },
};

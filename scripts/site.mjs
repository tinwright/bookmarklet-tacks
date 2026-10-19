// This workshop's part of the tinwright site, which tinwright.github.io builds from a checkout of
// this repo: its nouns, its own words, and what its pages add to the shell there. Each hook gets
// the site, the tool, where the page sits (ctx) and the site's helpers (kit), and returns HTML;
// escape anything that comes from the repo with kit.escapeHTML().

/**
 * @typedef {import('./items.mjs').Item} Item
 * @typedef {import('./items.mjs').SiteConfig} Site
 * @typedef {{ lang: string, root: string, home: string }} Ctx
 * @typedef {{
 *   escapeHTML: (text: string) => string,
 *   commandHTML: (lang: string, command: string) => string,
 *   itemsPath: (site: Site) => string,
 * }} Kit
 */

/** The nouns on this workshop's pages, per language. */
export const nouns = {
  en: {
    item: 'Bookmarklet',
    allItems: 'All bookmarklets',
    count: (/** @type {number} */ n) => `${n} ${n === 1 ? 'bookmarklet' : 'bookmarklets'}`,
    emptyTitle: 'No bookmarklets yet',
    emptyText: 'The first ones are on their way. Watch the repository on GitHub to hear when they land.',
    back: '← All bookmarklets',
    moreItems: 'More bookmarklets',
  },
  fr: {
    item: 'Bookmarklet',
    allItems: 'Tous les bookmarklets',
    count: (/** @type {number} */ n) => `${n} ${n === 1 ? 'bookmarklet' : 'bookmarklets'}`,
    emptyTitle: 'Pas encore de bookmarklets',
    emptyText: 'Les premiers arrivent bientôt. Suivez le dépôt sur GitHub pour savoir quand ils seront là.',
    back: '← Tous les bookmarklets',
    moreItems: 'Autres bookmarklets',
  },
  es: {
    item: 'Bookmarklet',
    allItems: 'Todos los bookmarklets',
    count: (/** @type {number} */ n) => `${n} ${n === 1 ? 'bookmarklet' : 'bookmarklets'}`,
    emptyTitle: 'Todavía no hay bookmarklets',
    emptyText: 'Los primeros están en camino. Sigue el repositorio en GitHub para enterarte cuando lleguen.',
    back: '← Todos los bookmarklets',
    moreItems: 'Más bookmarklets',
  },
};

/** This workshop's own words, per language. */
const WORDS = {
  en: {
    size: 'Size',
    characters: (/** @type {number} */ n) => `${n.toLocaleString('en')} characters`,
    drag: 'Drag this button to your bookmarks bar. Then click the bookmark on any page.',
    tryIt: 'Or click it to try it on this page.',
    noBar: 'No bookmarks bar? Show it with Ctrl+Shift+B (⌘+Shift+B on a Mac).',
  },
  fr: {
    size: 'Taille',
    characters: (/** @type {number} */ n) => `${n.toLocaleString('fr')} caractères`,
    drag: 'Faites glisser ce bouton dans votre barre de favoris. Cliquez ensuite sur le favori depuis n’importe quelle page.',
    tryIt: 'Ou cliquez dessus pour l’essayer sur cette page.',
    noBar: 'Pas de barre de favoris ? Affichez-la avec Ctrl+Maj+B (⌘+Maj+B sur Mac).',
  },
  es: {
    size: 'Tamaño',
    characters: (/** @type {number} */ n) => `${n.toLocaleString('es')} caracteres`,
    drag: 'Arrastra este botón a tu barra de marcadores. Después, haz clic en el marcador en cualquier página.',
    tryIt: 'O haz clic en él para probarlo en esta página.',
    noBar: '¿No ves la barra de marcadores? Muéstrala con Ctrl+Mayús+B (⌘+Mayús+B en Mac).',
  },
};
/** @param {string} lang */
const wordsOf = (lang) => WORDS[/** @type {keyof typeof WORDS} */ (lang)] ?? WORDS.en;

/**
 * The built link's size.
 * @param {Site} site
 * @param {Item} item
 * @param {Ctx} ctx
 * @param {Kit} kit
 */
export function facts(site, item, ctx, kit) {
  return item.link ? `<dt>${wordsOf(ctx.lang).size}</dt><dd>${wordsOf(ctx.lang).characters(item.link.length)}</dd>` : '';
}

/**
 * The installer: the bookmarklet itself, as a button to drag to the bookmarks bar.
 * @param {Site} site
 * @param {Item} item
 * @param {Ctx} ctx
 * @param {Kit} kit
 */
export function install(site, item, ctx, kit) {
  if (!item.link) return '';
  const words = wordsOf(ctx.lang);
  return `<div class="install">
              <p>${words.drag}</p>
              <p><a class="button bookmarklet" href="${kit.escapeHTML(item.link)}" title="${kit.escapeHTML(item.title)}">${kit.escapeHTML(item.title)}</a></p>
              <p class="hint">${words.tryIt} ${words.noBar}</p>
            </div>`;
}

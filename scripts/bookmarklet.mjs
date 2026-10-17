// Turns a bookmarklet's source into the javascript: link people drag to their bookmarks bar, and
// back. npm run build writes each one to build/<name>.txt, which the site and the tests read.

import fs from 'node:fs';
import path from 'node:path';
import { minify } from 'terser';
import { ITEMS_DIR, ROOT_DIR, itemNames } from './workshop.mjs';

export const BUILD_DIR = path.join(ROOT_DIR, 'build');

/** Browsers cut bookmarks somewhere past this; past it, load a hosted script instead. */
export const MAX_LENGTH = 2000;

/**
 * A bookmarklet's source, minified, as a javascript: link. Only the characters a URL can't hold
 * as-is are escaped, to keep it short.
 * @param {string} source
 */
export async function linkOf(source) {
  const { code } = await minify(source, { compress: true, mangle: true, format: { comments: false } });
  if (!code) throw new Error('minifying gave no code');
  return `javascript:${code.replace(/[%\s"<>#]/g, (char) => encodeURIComponent(char))}`;
}

/** The code a javascript: link runs. @param {string} link */
export const codeOf = (link) => decodeURIComponent(link.replace(/^javascript:/, ''));

/** Writes build/<name>.txt for every bookmarklet. */
export async function buildAll() {
  fs.mkdirSync(BUILD_DIR, { recursive: true });
  for (const name of itemNames()) {
    const source = path.join(ITEMS_DIR, name, 'bookmarklet.js');
    if (!fs.existsSync(source)) continue;
    fs.writeFileSync(path.join(BUILD_DIR, `${name}.txt`), await linkOf(fs.readFileSync(source, 'utf8')));
  }
}

/** A bookmarklet's built link, building it first if needed. @param {string} name */
export async function builtLink(name) {
  const file = path.join(BUILD_DIR, `${name}.txt`);
  const source = path.join(ITEMS_DIR, name, 'bookmarklet.js');
  if (!fs.existsSync(file) || fs.statSync(file).mtimeMs < fs.statSync(source).mtimeMs) await buildAll();
  return fs.readFileSync(file, 'utf8');
}

// This workshop's rules for npm run check, and its build step: every bookmarklet minified into the
// javascript: link the site offers, before the site reads them.

import fs from 'node:fs';
import path from 'node:path';
import { MAX_LENGTH, buildAll, builtLink } from './bookmarklet.mjs';

export default {
  /**
   * @param {import('./items.mjs').Item} item
   * @param {string[]} files
   */
  async check(item, files) {
    if (!files.includes('bookmarklet.js')) return ['no bookmarklet.js'];
    /** @type {string[]} */
    const problems = [];
    let link = '';
    try {
      link = await builtLink(item.name);
    } catch (error) {
      return [`bookmarklet.js doesn't build: ${/** @type {Error} */ (error).message}`];
    }
    if (link.length > MAX_LENGTH)
      problems.push(`the built link is ${link.length} characters; keep it under ${MAX_LENGTH}, or load a hosted script`);
    const source = fs.readFileSync(path.join(item.dir, 'bookmarklet.js'), 'utf8');
    if (/\beval\(|new Function\(/.test(source)) problems.push('bookmarklet.js uses eval or new Function');
    return problems;
  },

  beforeBuild: buildAll,
};

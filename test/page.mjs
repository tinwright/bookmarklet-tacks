// Runs a bookmarklet's built link on a fixture page in a real browser (Chromium, through
// Playwright), the way a click on the bookmark would, and hands the page back to the test.

import { chromium } from 'playwright';
import { builtLink, codeOf } from '../scripts/bookmarklet.mjs';

/**
 * @param {string} name the bookmarklet's folder under bookmarklets/
 * @param {string} html the fixture page
 * @returns {Promise<{ page: import('playwright').Page, run: () => Promise<void>, close: () => Promise<void> }>}
 */
export async function onPage(name, html) {
  const code = codeOf(await builtLink(name));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html);
  return {
    page,
    run: async () => {
      await page.addScriptTag({ content: code });
    },
    close: () => browser.close(),
  };
}

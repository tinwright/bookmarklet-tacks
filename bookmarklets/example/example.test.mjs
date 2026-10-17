// The built link, run on a real page: it counts the words, and a second run removes the badge.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MAX_LENGTH, builtLink } from '../../scripts/bookmarklet.mjs';
import { onPage } from '../../test/page.mjs';

const PAGE = `<main><h1>A title</h1><p>${'word '.repeat(458)}</p></main>`;

test('counts the words and the minutes to read them, then goes away', async () => {
  const { page, run, close } = await onPage('example', PAGE);
  try {
    await run();
    assert.equal(await page.textContent('#tinwright-example'), '460 words · 2 min read');
    await run();
    assert.equal(await page.$('#tinwright-example'), null);
  } finally {
    await close();
  }
});

test('fits in a bookmark', async () => {
  assert.ok((await builtLink('example')).length <= MAX_LENGTH);
});

// The built link, run on a real page.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MAX_LENGTH, builtLink } from '../../scripts/bookmarklet.mjs';
import { onPage } from '../../test/page.mjs';

test('runs on a page, and a second run removes what it added', async () => {
  const { page, run, close } = await onPage('__NAME__', '<title>A page</title><p>Some text.</p>');
  try {
    await run();
    assert.equal(await page.textContent('#tinwright-__NAME__'), '__TITLE__ ran on “A page”');
    await run();
    assert.equal(await page.$('#tinwright-__NAME__'), null);
  } finally {
    await close();
  }
});

test('fits in a bookmark', async () => {
  assert.ok((await builtLink('__NAME__')).length <= MAX_LENGTH);
});

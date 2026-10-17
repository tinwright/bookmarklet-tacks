# bookmarklet-tacks

One-click tools for any page, kept in your bookmarks bar: for when an extension is overkill, or
can't be installed. Part of [tinwright](https://github.com/tinwright).

| Bookmarklet | What it does |
|---|---|
| [**example**](bookmarklets/example) | Counts a page's words and its reading time. |

## Install

The [catalog site](https://tinwright.github.io/bookmarklet-tacks) is the installer: on a
bookmarklet's page, drag its button to your bookmarks bar. Then click the bookmark on any page.

## Make one

```sh
npm install
npx playwright install chromium   # once, for the tests
npm run create -- my-bookmarklet --description "What it does, in one sentence."
npm run check   # this workshop's rules (the 2,000-character limit...) and a scan for secrets
npm test        # the site, and every bookmarklet run on a real page
npm run dev     # the catalog site at http://localhost:3000, where you can drag them
```

[`CLAUDE.md`](CLAUDE.md) is the full guide, written so Claude can follow it too.

## Licence

[MIT](LICENSE)

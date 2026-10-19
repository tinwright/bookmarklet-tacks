# bookmarklet-tacks

Bookmarklets: small scripts saved as bookmarks, which run on the current page when clicked. One
folder each under `bookmarklets/`, each with its source in `bookmarklet.js`, and a catalog site
whose pages are the installers. This file has two halves: helping someone install a bookmarklet,
and building a new one.

## Helping someone install a bookmarklet

Assume the person has never heard the word. It's a bookmark that does something instead of opening
a page.

1. Their bookmarks bar must be showing: Ctrl+Shift+B (⌘+Shift+B on a Mac) in Chrome, Edge and
   Firefox. In Safari, **View → Show Favorites Bar**.
2. Open the bookmarklet's page on https://tinwright.github.io/bookmarklet-tacks.
3. Drag the button under the description (it has the bookmarklet's name) up onto the bookmarks bar,
   and let go. A new bookmark appears.
4. Go to any page and click that bookmark.

Clicking the button on the catalog page tries it there, without installing anything.

On a phone, dragging doesn't work. Bookmark any page, then edit that bookmark and paste the
bookmarklet's link (copy it with a long press on the button) in place of its address.

Some sites block bookmarklets with a Content Security Policy. If clicking it does nothing on one
site but works on others, that's why, and there's no way round it from a bookmarklet.

## Building a bookmarklet

### Start

```sh
npm run create -- <name> --description "What it does, in one sentence."
```

This copies `template/` to `bookmarklets/<name>/`. The name is lowercase with hyphens.

### The source

`bookmarklet.js` is plain JavaScript, wrapped in `(() => { … })()` so nothing leaks into the page.
`npm run build` minifies it with terser into the `javascript:` link the site offers
(`build/<name>.txt`); `scripts/bookmarklet.mjs` does the work.

- It runs inside someone else's page: leave it as you found it. Add one element with an id of your
  own (`tinwright-<name>`), style it inline, and remove it on the next run.
- Keep the built link under 2,000 characters; `npm run check` fails past that. If a tool needs more,
  load a hosted script from the catalog site, and only then.
- No `eval` or `new Function`, nothing sent anywhere, nothing stored.

### Tests

Each `*.test.mjs` runs the built link (not the source) on a fixture page in a real Chromium, with
`onPage(name, html)` from `test/page.mjs`: `run()` is one click on the bookmark, and `page` is the
Playwright page to check what it did.

### Before a pull request

```sh
npm run check   # it builds, its size, READMEs, tests, template leftovers, secrets
npm test        # every bookmarklet on a real page
```

CI runs both, and the private-data guard, which fails on company hosts, internal IDs and work
email addresses anywhere in the change or its commits. Use `example.com` in examples and tests.

Commit messages are conventional commits scoped to the bookmarklet: `feat(example): count a selection`.

### Site

The catalog site at https://tinwright.github.io/bookmarklet-tacks is built by `tinwright.github.io` from a
checkout of this repo, hourly and on demand; nothing here builds or deploys it. Its build runs
`scripts/rules.mjs` `beforeBuild` first, which minifies every bookmarklet, and each page's drag
button and size come from `scripts/site.mjs`. To see it, run `npm run dev` in
`tinwright.github.io`, cloned next to this repo; its `npm test` checks every page and link.

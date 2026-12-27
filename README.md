# Aryan Kamal's portfolio

**[See it live →](https://portfolio-aryan-ide.vercel.app)**

[![The Experience page, laid out as a git history inside a code editor](docs/screenshot.png)](https://portfolio-aryan-ide.vercel.app/#experience)

A portfolio that works like a code editor. Every page is a file, and some look
the part: my [jobs](https://portfolio-aryan-ide.vercel.app/#experience) are a git
history, my [achievements](https://portfolio-aryan-ide.vercel.app/#achievements)
are a passing test run, and my
[skills](https://portfolio-aryan-ide.vercel.app/#skills) are valid JSON.

- **Two runtime dependencies:** React and React DOM. No UI library, no router.
- **Interview questions doing real work:** a trie runs the search, an LRU cache
  remembers recent pages, and a stack takes you back when you close a tab.
- **Made to be used:** press ⌘P or Ctrl+P to search. It has dark and light
  themes, and it works on phones.
- **Built with the help of AI.**
  [AGENTS.md](https://portfolio-aryan-ide.vercel.app/#agents) on the site explains
  how I work with it.

## Run it

Needs Node 18, 20, or 22 and up.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck, then build into dist/
npm run preview  # serve the build
```

The output is static, so `dist/` can be hosted anywhere. Vercel publishes `main`.

## How it fits together

```
src/
  App.tsx        the editor shell: explorer, tabs, page, status bar
  data/          files.ts lists every page, links.ts holds every outbound link
  hooks/         tabs, history, hash routing, search, theme
  lib/           the trie, LRU cache and stack
  components/    the editor's parts, and the building blocks pages share
  routes/        one component per page
  styles/        colours, editor, page content
```

### The three data structures

- **[`lib/trie.ts`](src/lib/trie.ts)** indexes every page by keyword, so search
  matches from the first letter.
- **[`lib/lru.ts`](src/lib/lru.ts)** keeps the last four pages you opened, and
  search lists them before you type.
- **[`lib/stack.ts`](src/lib/stack.ts)** holds your visit history. Close a tab and
  you land on the page you were reading before it, not the one sitting next to it.

### Styling

Each theme is four colours, set in [`tokens.css`](src/styles/tokens.css). Every
other tone is one of them mixed with transparency. The one exception is `--pf-ok`,
the green on the achievements page.

Pages are put together from
[`components/primitives.tsx`](src/components/primitives.tsx). If a page needs a new
look, add it to `content.css` instead of styling it in place.

## Add a page

1. In `src/data/files.ts`, add its id to the `FileId` type, then to `FILES`,
   `ORDER`, `TREE` and `SLUGS`.
2. Create its component in `src/routes/`.
3. Add a case for it in `src/routes/index.tsx`.

Two pages are copies of real files: `index.css` shows `tokens.css`, and
`package.json` shows itself. Update them when those files change.

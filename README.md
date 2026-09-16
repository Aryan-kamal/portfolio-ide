# Portfolio IDE

Aryan Kamal's developer portfolio, laid out like a code editor: a file explorer,
tabs, a breadcrumb, a status bar and a ⌘P command palette. Each "file" in the
tree is a page.

Built from the `Portfolio IDE.dc.html` design concept.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build into dist/
npm run preview  # serve the built output
```

Static output. Deploy `dist/` anywhere (Vercel, Netlify, GitHub Pages).

## How it fits together

```
src/
  App.tsx              the editor shell: explorer, tabs, pane, status bar
  data/files.ts        the file tree: names, paths, breadcrumbs, outline, search keywords
  data/links.ts        every outbound URL, in one place
  data/images.ts       project screenshots
  hooks/useIde.ts      tabs, active file, history, hash routing, palette
  hooks/useTheme.ts    dark/light, persisted to localStorage
  lib/                 trie, LRU cache, history stack
  components/          shell chrome + shared content primitives
  routes/              one component per file in the tree
  styles/              tokens.css, ide.css, content.css
```

### The three data structures

The About page claims a trie, an LRU cache and a stack power the site. They do:

- **`lib/trie.ts`** every file is indexed by keyword prefix, so ⌘P matches on
  the first keystroke instead of scanning.
- **`lib/lru.ts`** an empty palette shows the four most recently opened files;
  the least recently used is evicted. Immutable, so it lives in React state.
- **`lib/stack.ts`** visit history. Closing the active tab pops back to the
  last file you were actually reading, not whatever sits next to it.

### Styling

Four colours per theme (`--pf-bg`, `--pf-ink`, `--pf-acc`, `--pf-shade`) in
`styles/tokens.css`. Every muted tone on the site is the ink mixed down with
transparency via the `--ink-*` ramp, so no page introduces a new colour.

Pages compose the primitives in `components/primitives.tsx`
(`PageTitle`, `Section`, `Def`, `Bullets`, `Tags`, `CodeBlock`, …). If a page
needs a look that isn't there, add it to `content.css` rather than styling in
place. That's what keeps the 13 pages consistent.

## Adding a page

1. Add an entry to `FILES` in `src/data/files.ts` (name, path, tag, breadcrumb,
   outline, search keywords).
2. Add its id to `ORDER` (drives prev/next paging) and to `SLUGS` (its URL hash).
3. Place it in `TREE`.
4. Add a component in `src/routes/` and a case in `src/routes/index.tsx`.

## Still to fill in

- `src/data/images.ts` holds the four project screenshots. They render placeholder
  captions until you drop files into `public/` and point the entries at them.

All outbound links (profiles, employers, project repos and demos, resume) are
real and live in `src/data/links.ts`. The resume is the hosted Drive link, not a
file in this repo.

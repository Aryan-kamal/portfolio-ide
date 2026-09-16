import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { LRU } from '../lib/lru';
import { popUntilOpen, push } from '../lib/stack';
import {
  FILES,
  LRU_CAPACITY,
  ORDER,
  SLUGS,
  TRIE,
  hashFor,
  idFromHash,
  type FileId,
} from '../data/files';

const MIN_W = 190;
const MAX_W = 420;
const DEFAULT_W = 252;

export interface PaletteResult {
  id: FileId;
  label: string;
  hint: string;
}

export function useIde(paneRef: RefObject<HTMLElement | null>, compact: boolean) {
  const initial = useMemo(() => idFromHash() ?? 'home', []);

  const [tabs, setTabs] = useState<FileId[]>([initial]);
  const [active, setActive] = useState<FileId | null>(initial);
  const [history, setHistory] = useState<readonly string[]>([]);
  const [recents, setRecents] = useState(() => LRU.empty<FileId>(LRU_CAPACITY));

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarW, setSidebarW] = useState(DEFAULT_W);
  const [rootOpen, setRootOpen] = useState(true);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    src: true,
    projects: true,
  });

  const scrollTop = useCallback(() => {
    paneRef.current?.scrollTo({ top: 0 });
  }, [paneRef]);

  const writeHash = useCallback((id: FileId, replace = false) => {
    const target = hashFor(id);
    if (window.location.hash === target) return;
    const url = window.location.pathname + window.location.search + target;
    if (replace) window.history.replaceState(null, '', url);
    else window.location.hash = SLUGS[id];
  }, []);

  /** Open a file: focus it, add a tab if needed, record the visit. */
  const open = useCallback(
    (id: FileId) => {
      if (!FILES[id]) return;
      writeHash(id);
      setTabs((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setActive((prev) => {
        if (prev && prev !== id) {
          setHistory((h) => push(h, prev));
          setRecents((r) => r.touch(prev));
        }
        return id;
      });
      if (compact) setSidebarOpen(false);
      setPaletteOpen(false);
      setQuery('');
      scrollTop();
    },
    [compact, scrollTop, writeHash],
  );

  // Browser back/forward and hand-edited hashes.
  useEffect(() => {
    const onHash = () => {
      const id = idFromHash();
      if (!id) return;
      setActive((prev) => {
        if (prev === id) return prev;
        if (prev) {
          setHistory((h) => push(h, prev));
          setRecents((r) => r.touch(prev));
        }
        setTabs((t) => (t.includes(id) ? t : [...t, id]));
        return id;
      });
      setPaletteOpen(false);
      setQuery('');
      scrollTop();
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [scrollTop]);

  // Normalise the address bar on first paint.
  useEffect(() => {
    if (!idFromHash()) writeHash(initial, true);
  }, [initial, writeHash]);

  /** Close a tab; if it was the active one, pop history back to a still-open file. */
  const closeTab = useCallback((id: FileId) => {
    setTabs((prevTabs) => {
      const index = prevTabs.indexOf(id);
      const nextTabs = prevTabs.filter((t) => t !== id);

      setActive((prevActive) => {
        if (prevActive !== id) return prevActive;
        const { top, rest } = popUntilOpen(history, nextTabs);
        setHistory(rest);
        const fallback = nextTabs[Math.max(0, index - 1)] ?? null;
        const next = (top as FileId | null) ?? fallback;
        if (next) writeHash(next);
        return next;
      });

      return nextTabs;
    });
    setRecents((r) => r.touch(id));
  }, [history, writeHash]);

  const openPalette = useCallback(() => {
    setPaletteOpen(true);
    setQuery('');
  }, []);

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
    setQuery('');
  }, []);

  // ⌘P / Ctrl+P toggles the palette; Escape closes it.
  const paletteOpenRef = useRef(paletteOpen);
  paletteOpenRef.current = paletteOpen;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'p' || e.key === 'P') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (paletteOpenRef.current) closePalette();
        else openPalette();
      } else if (e.key === 'Escape' && paletteOpenRef.current) {
        closePalette();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closePalette, openPalette]);

  /** Trie hit when there's a query; LRU recents when there isn't. */
  const results = useMemo<PaletteResult[]>(() => {
    const q = query.trim();
    const ids: FileId[] = q
      ? (TRIE.search(q) as FileId[]).sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b))
      : recents.size
        ? [...recents.keys()]
        : ORDER.slice(0, LRU_CAPACITY);
    return ids
      .filter((id) => FILES[id])
      .map((id) => ({ id, label: FILES[id].name, hint: FILES[id].path }));
  }, [query, recents]);

  // Drag-to-resize the explorer.
  const startResize = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const startX = e.clientX;
      const startW = sidebarW;
      const move = (ev: MouseEvent) => {
        setSidebarW(Math.max(MIN_W, Math.min(MAX_W, startW + (ev.clientX - startX))));
      };
      const up = () => {
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseup', up);
        document.body.style.cursor = '';
      };
      document.body.style.cursor = 'col-resize';
      window.addEventListener('mousemove', move);
      window.addEventListener('mouseup', up);
    },
    [sidebarW],
  );

  // The explorer is an overlay on narrow shells, so it starts hidden there.
  useEffect(() => {
    setSidebarOpen(!compact);
  }, [compact]);

  const toggleFolder = useCallback((name: string) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  }, []);

  const position = active ? ORDER.indexOf(active) : -1;
  const prevId = position > 0 ? ORDER[position - 1] : null;
  const nextId = position >= 0 && position < ORDER.length - 1 ? ORDER[position + 1] : null;

  return {
    active,
    tabs,
    open,
    closeTab,
    prevId,
    nextId,
    paletteOpen,
    openPalette,
    closePalette,
    query,
    setQuery,
    results,
    hasQuery: query.trim().length > 0,
    sidebarOpen,
    toggleSidebar: () => setSidebarOpen((v) => !v),
    sidebarW,
    startResize,
    rootOpen,
    toggleRoot: () => setRootOpen((v) => !v),
    expanded,
    toggleFolder,
  };
}

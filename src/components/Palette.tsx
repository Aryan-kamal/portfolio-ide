import { useEffect, useRef, useState } from 'react';
import type { FileId } from '../data/files';
import type { PaletteResult } from '../hooks/useIde';

interface Props {
  query: string;
  hasQuery: boolean;
  results: PaletteResult[];
  onQuery: (value: string) => void;
  onPick: (id: FileId) => void;
  onClose: () => void;
}

export function Palette({ query, hasQuery, results, onQuery, onPick, onClose }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Keep the highlight in range as the result set shrinks under typing.
  useEffect(() => {
    setCursor((c) => (c < results.length ? c : 0));
  }, [results.length]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCursor((c) => (results.length ? (c + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCursor((c) => (results.length ? (c - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const hit = results[cursor];
      if (hit) onPick(hit.id);
    }
  };

  return (
    <div
      className="palette"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="palette__box"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Go to file"
      >
        <input
          ref={inputRef}
          className="palette__input"
          placeholder="Go to file or section…"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Go to file or section"
        />
        <div className="palette__list pf-scroll">
          <div className="palette__label">{hasQuery ? 'matches · trie' : 'recent · lru'}</div>
          {results.map((r, i) => (
            <button
              type="button"
              key={r.id}
              className={i === cursor ? 'palette__row palette__row--cursor' : 'palette__row'}
              onMouseEnter={() => setCursor(i)}
              onClick={() => onPick(r.id)}
            >
              <span className="palette__name">{r.label}</span>
              <span className="palette__hint">{r.hint}</span>
            </button>
          ))}
          {hasQuery && results.length === 0 ? <div className="palette__none">no match</div> : null}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState, type RefObject } from 'react';
import { COMPACT_AT } from '../data/files';

/**
 * Watches the shell's own width rather than the viewport's, so the layout
 * behaves the same whether it's full-screen or embedded in a narrower frame.
 */
export function useCompact(ref: RefObject<HTMLElement | null>): boolean {
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < COMPACT_AT,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof ResizeObserver === 'undefined') {
      const onResize = () => setCompact(window.innerWidth < COMPACT_AT);
      onResize();
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    const ro = new ResizeObserver(([entry]) => {
      setCompact(entry.contentRect.width < COMPACT_AT);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  return compact;
}

import type { TocItem } from '../data/files';

/** Right-hand section list. Clicking scrolls to the matching heading anchor. */
export function Outline({ items }: { items: TocItem[] }) {
  return (
    <nav className="outline" aria-label="On this page">
      <div className="outline__label">Outline</div>
      <div className="outline__list">
        {items.map((item) => (
          <button
            type="button"
            className="outline__item"
            key={item.anchor}
            onClick={() =>
              document
                .getElementById(item.anchor)
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

import type { Shot } from '../data/images';

/**
 * Renders the screenshot when one is configured, and a quiet caption when not.
 * The box is sized by its container either way, so filling a slot never
 * reflows the page around it.
 */
export function ImageSlot({ shot }: { shot: Shot }) {
  if (!shot.src) {
    return <div className="slot">{shot.placeholder}</div>;
  }
  return (
    <div className="slot">
      <img src={shot.src} alt={shot.alt} loading="lazy" />
    </div>
  );
}

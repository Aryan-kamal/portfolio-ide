/** Inline SVG, all stroked with `currentColor` so they inherit hover states. */

export function SidebarIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="1" y="2" width="12" height="10" stroke="currentColor" strokeWidth="1.2" />
      <line x1="5.4" y1="2" x2="5.4" y2="12" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <line x1="2" y1="4" x2="14" y2="4" stroke="currentColor" strokeWidth="1.4" />
      <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.4" />
      <line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.4" stroke="currentColor" strokeWidth="1.4" />
      <line x1="10.4" y1="10.4" x2="14" y2="14" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ChevronIcon({ open, size = 12 }: { open: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={open ? 'chev chev--open' : 'chev'}
    >
      <path d="M2 4.5L6 8.5L10 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

export function BranchIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <circle cx="3" cy="3" r="1.7" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="3" cy="9.2" r="1.7" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="9" cy="6" r="1.7" stroke="currentColor" strokeWidth="1.1" />
      <path d="M3 4.7v2.8M4.7 3H7.3" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

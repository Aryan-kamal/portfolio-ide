import { FILES, type FileId } from '../data/files';
import { MenuIcon, SearchIcon } from './icons';

/** Narrow-shell header: the tab strip collapses to the active filename. */
export function TopBar({
  active,
  onMenu,
  onSearch,
}: {
  active: FileId | null;
  onMenu: () => void;
  onSearch: () => void;
}) {
  const meta = active ? FILES[active] : null;
  return (
    <div className="topbar">
      <button type="button" className="topbar__icon" onClick={onMenu} title="Files" aria-label="Files">
        <MenuIcon />
      </button>
      <span className="topbar__file">
        <span className="topbar__tag" aria-hidden="true">
          {meta?.tag ?? ''}
        </span>
        <span className="topbar__name">{meta?.name ?? 'no file open'}</span>
      </span>
      <button
        type="button"
        className="topbar__icon"
        onClick={onSearch}
        title="Search files"
        aria-label="Search files"
      >
        <SearchIcon />
      </button>
    </div>
  );
}

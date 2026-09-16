import { FILES, type FileId } from '../data/files';
import { SidebarIcon } from './icons';

interface Props {
  tabs: FileId[];
  active: FileId | null;
  showReveal: boolean;
  onOpen: (id: FileId) => void;
  onClose: (id: FileId) => void;
  onReveal: () => void;
}

export function TabStrip({ tabs, active, showReveal, onOpen, onClose, onReveal }: Props) {
  return (
    <div className="tabbar">
      {showReveal ? (
        <button type="button" className="tabbar__reveal" onClick={onReveal} title="Show sidebar">
          <SidebarIcon />
        </button>
      ) : null}
      <div className="tabbar__strip pf-scroll">
        {tabs.map((id) => {
          const meta = FILES[id];
          const isActive = id === active;
          return (
            <div
              key={id}
              className={isActive ? 'tab tab--active' : 'tab'}
              onClick={() => onOpen(id)}
              role="tab"
              tabIndex={0}
              aria-selected={isActive}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpen(id);
                }
              }}
            >
              <span className="tab__tag" aria-hidden="true">
                {meta.tag}
              </span>
              <span>{meta.name}</span>
              <button
                type="button"
                className="tab__close"
                title={`Close ${meta.name}`}
                aria-label={`Close ${meta.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onClose(id);
                }}
              >
                ×
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

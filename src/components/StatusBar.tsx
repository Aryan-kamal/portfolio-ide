import { RESUME_URL, SHOW_RESUME_LINK, STATUS_LINKS } from '../data/links';
import type { Theme } from '../hooks/useTheme';
import { BranchIcon } from './icons';

function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="status__btn status__theme"
      onClick={onToggle}
      title="Toggle theme"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      <span className="status__track" aria-hidden="true">
        <span
          className="status__knob"
          style={{ transform: `translateX(${theme === 'light' ? 14 : 0}px)` }}
        />
      </span>
      <span>{theme}</span>
    </button>
  );
}

interface Props {
  compact: boolean;
  openCount: number;
  lang: string;
  theme: Theme;
  onToggleTheme: () => void;
  onSearch: () => void;
}

export function StatusBar({ compact, openCount, lang, theme, onToggleTheme, onSearch }: Props) {
  if (compact) {
    return (
      <div className="status">
        {SHOW_RESUME_LINK ? (
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            resume ↗
          </a>
        ) : (
          <span />
        )}
        <span />
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    );
  }

  return (
    <div className="status">
      <div className="status__group">
        <span className="status__branch">
          <BranchIcon />
          <span>main</span>
        </span>
        <span className="status__item">
          {openCount} {openCount === 1 ? 'file open' : 'files open'}
        </span>
        {SHOW_RESUME_LINK ? (
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            resume ↗
          </a>
        ) : null}
        <a href={STATUS_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
          linkedin ↗
        </a>
      </div>
      <div className="status__group status__group--right">
        <span className="status__item">Bangalore, India</span>
        <span>{lang}</span>
        <button type="button" className="status__btn" onClick={onSearch}>
          ⌘P search
        </button>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </div>
  );
}

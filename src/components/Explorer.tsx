import { FILES, TREE, type FileId, type TreeNode } from '../data/files';
import { SidebarIcon } from './icons';

interface Row {
  key: string;
  label: string;
  chev: string;
  tag: string;
  depth: number;
  active: boolean;
  folder: boolean;
  onClick: () => void;
}

/** Flatten the visible tree into rows, carrying nesting depth for the guides. */
function flatten(
  nodes: TreeNode[],
  depth: number,
  expanded: Record<string, boolean>,
  active: FileId | null,
  onOpen: (id: FileId) => void,
  onToggle: (name: string) => void,
  out: Row[],
): void {
  for (const node of nodes) {
    if (node.kind === 'folder') {
      const open = !!expanded[node.name];
      out.push({
        key: `f-${node.name}`,
        label: node.name,
        chev: open ? '▾' : '▸',
        tag: '',
        depth,
        active: false,
        folder: true,
        onClick: () => onToggle(node.name),
      });
      if (open) flatten(node.children, depth + 1, expanded, active, onOpen, onToggle, out);
    } else {
      const meta = FILES[node.id];
      out.push({
        key: node.id,
        label: meta.name,
        chev: '',
        tag: meta.tag,
        depth,
        active: active === node.id,
        folder: false,
        onClick: () => onOpen(node.id),
      });
    }
  }
}

interface Props {
  active: FileId | null;
  expanded: Record<string, boolean>;
  rootOpen: boolean;
  width: number;
  overlay: boolean;
  resizable: boolean;
  onOpen: (id: FileId) => void;
  onToggleFolder: (name: string) => void;
  onToggleRoot: () => void;
  onHide: () => void;
  onSearch: () => void;
  onStartResize: (e: React.MouseEvent) => void;
}

export function Explorer({
  active,
  expanded,
  rootOpen,
  width,
  overlay,
  resizable,
  onOpen,
  onToggleFolder,
  onToggleRoot,
  onHide,
  onSearch,
  onStartResize,
}: Props) {
  const rows: Row[] = [];
  if (rootOpen) flatten(TREE, 0, expanded, active, onOpen, onToggleFolder, rows);

  return (
    <aside
      className={overlay ? 'explorer explorer--overlay' : 'explorer'}
      style={{ width: overlay ? 270 : width }}
      aria-label="Explorer"
    >
      <div className="explorer__scroll pf-scroll">
        <div className="explorer__head">
          <button type="button" className="explorer__headBtn" onClick={onHide} title="Hide sidebar">
            <SidebarIcon />
            <span>Explorer</span>
          </button>
          <button type="button" className="explorer__palBtn" onClick={onSearch} title="Search files">
            ⌘P
          </button>
        </div>

        <button type="button" className="explorer__root" onClick={onToggleRoot}>
          <span className="explorer__chev" aria-hidden="true">
            {rootOpen ? '▾' : '▸'}
          </span>
          <span>ARYAN-KAMAL</span>
        </button>

        <div className="explorer__tree">
          {rows.map((row) => (
            <button
              type="button"
              key={row.key}
              className={[
                'row',
                row.folder ? 'row--folder' : '',
                row.active ? 'row--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={row.onClick}
              aria-current={row.active ? 'page' : undefined}
              aria-expanded={row.folder ? !!expanded[row.label] : undefined}
            >
              {Array.from({ length: row.depth }, (_, i) => (
                <span className="row__guide" key={i} aria-hidden="true" />
              ))}
              <span className="row__label">
                <span className="row__chev" aria-hidden="true">
                  {row.chev}
                </span>
                <span className="row__tag" aria-hidden="true">
                  {row.tag}
                </span>
                <span className="row__name">{row.label}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {resizable ? (
        <div
          className="explorer__grip"
          onMouseDown={onStartResize}
          title="Drag to resize"
          role="separator"
          aria-orientation="vertical"
        />
      ) : null}
    </aside>
  );
}

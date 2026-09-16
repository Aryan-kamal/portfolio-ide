import { FILES, type FileId } from '../data/files';

interface Props {
  prevId: FileId | null;
  nextId: FileId | null;
  onGo: (id: FileId) => void;
}

export function Pager({ prevId, nextId, onGo }: Props) {
  if (!prevId && !nextId) return null;
  return (
    <div className="pager">
      {prevId ? (
        <button type="button" className="pager__btn" onClick={() => onGo(prevId)}>
          <div className="pager__dir">← previous</div>
          <div className="pager__name">{FILES[prevId].name}</div>
        </button>
      ) : null}
      {nextId ? (
        <button type="button" className="pager__btn pager__btn--next" onClick={() => onGo(nextId)}>
          <div className="pager__dir">next →</div>
          <div className="pager__name">{FILES[nextId].name}</div>
        </button>
      ) : null}
    </div>
  );
}

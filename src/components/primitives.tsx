import type { CSSProperties, ReactNode } from 'react';

export function PageTitle({
  children,
  variant = 'page',
}: {
  children: ReactNode;
  variant?: 'page' | 'home' | 'code';
}) {
  const cls = variant === 'home' ? 'h1 h1--home' : variant === 'code' ? 'h1 h1--code' : 'h1';
  return <h1 className={cls}>{children}</h1>;
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="lead">{children}</p>;
}

export function Para({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return <p className={muted ? 'p p--muted' : 'p'}>{children}</p>;
}

export function Section({
  title,
  anchor,
  children,
  gap,
  bare = false,
}: {
  title: string;
  /** Outline target. */
  anchor?: string;
  children?: ReactNode;
  /** Override the default 44px top margin where the design differs. */
  gap?: number;
  /** Drop the underline, for bodies that open with their own rule. */
  bare?: boolean;
}) {
  return (
    <>
      <div
        className={bare ? 'section' : 'section section__head'}
        style={gap === undefined ? undefined : { marginTop: gap }}
      >
        <h2 className="h2" id={anchor}>
          {title}
        </h2>
      </div>
      {children ? (
        <div className="section__body" style={bare ? { marginTop: 18 } : undefined}>
          {children}
        </div>
      ) : null}
    </>
  );
}

export function Bullets({ items, roomy = false }: { items: ReactNode[]; roomy?: boolean }) {
  return (
    <ul className={roomy ? 'bullets bullets--roomy' : 'bullets'}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Defs({ children }: { children: ReactNode }) {
  return <div className="defs">{children}</div>;
}

/**
 * The site's workhorse row: a label column and a body, separated by hairlines.
 */
export function Def({
  label,
  anchor,
  tall = false,
  accent = false,
  children,
}: {
  label: ReactNode;
  /** Outline target, for pages whose sections are rows rather than headings. */
  anchor?: string;
  tall?: boolean;
  accent?: boolean;
  children: ReactNode;
}) {
  const cls = tall ? 'def def--tall' : 'def';
  const keyCls = accent ? 'def__key def__key--accent' : 'def__key';
  return (
    <div className={cls} id={anchor}>
      <div className={keyCls}>{label}</div>
      <div>{children}</div>
    </div>
  );
}

export function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="callout">
      <div className="callout__label">{label}</div>
      <div className="callout__body">{children}</div>
    </div>
  );
}

/**
 * Read-only code viewer with a line-number gutter.
 * `lines` are pre-rendered so callers can accent strings and comments.
 */
export function CodeBlock({ lines }: { lines: ReactNode[] }) {
  return (
    <div className="code">
      <div className="code__inner">
        <div className="code__gutter" aria-hidden="true">
          {lines.map((_, i) => `${i + 1}\n`).join('')}
        </div>
        <pre className="code__body">
          {lines.map((line, i) => (
            <span key={i}>
              {line}
              {i < lines.length - 1 ? '\n' : ''}
            </span>
          ))}
        </pre>
      </div>
    </div>
  );
}

export interface CodeLine {
  /** Leading spaces. Wrapped text hangs from here too. */
  indent: number;
  body: ReactNode;
  /** Outline target. */
  anchor?: string;
}

/**
 * Code viewer that wraps long lines the way an editor's word wrap does, one
 * number per line however many rows it takes. For content people need to read
 * on a phone, where CodeBlock would scroll sideways.
 */
export function CodeLines({ lines }: { lines: CodeLine[] }) {
  return (
    <pre className="code codelines">
      {lines.map((line, i) => (
        <span className="codeline" id={line.anchor} key={i}>
          <span className="codeline__no" aria-hidden="true">
            {i + 1}
          </span>
          <span
            className="codeline__text"
            style={{ '--indent': `${line.indent}ch` } as CSSProperties}
          >
            {' '.repeat(line.indent)}
            {line.body}
          </span>
        </span>
      ))}
    </pre>
  );
}

export const Str = ({ children }: { children: ReactNode }) => (
  <span className="tok-str">{children}</span>
);

export const Com = ({ children }: { children: ReactNode }) => (
  <span className="tok-com">{children}</span>
);

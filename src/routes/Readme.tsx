import { SOURCE_URL } from '../data/links';
import { Def, Defs, Lead, PageTitle, Para, Section } from '../components/primitives';

/** Each of these is a real file in src/lib. Keep the copy true to the code. */
const PARTS = [
  {
    label: 'trie',
    headline: 'Powers ⌘P search.',
    detail: 'Every page is indexed by keyword, so matches show up from the first letter you type.',
  },
  {
    label: 'LRU cache',
    headline: 'Remembers where you were.',
    detail: 'Open search without typing and it lists the last four pages you visited.',
  },
  {
    label: 'stack',
    headline: 'Knows the way back.',
    detail: 'Close a tab and you land on the page you were reading before it.',
  },
];

export function Readme() {
  return (
    <div>
      <PageTitle variant="code">readme.md</PageTitle>
      <Lead>You found the readme. Most people never open it.</Lead>
      <Para>
        Built with the help of AI. React and TypeScript, no UI library, no router. The interview
        questions are in here too, doing actual work.
      </Para>

      <Section title="Under the hood" bare>
        <Defs>
          {PARTS.map((p) => (
            <Def key={p.label} label={p.label} tall accent>
              <div className="def__val">{p.headline}</div>
              <div className="def__sub">{p.detail}</div>
            </Def>
          ))}
        </Defs>
        <div className="btnrow">
          <a className="btn" href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
            read the source ↗
          </a>
        </div>
      </Section>
    </div>
  );
}

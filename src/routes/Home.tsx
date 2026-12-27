import type { FileId } from '../data/files';
import { RESUME_URL, SHOW_RESUME_LINK } from '../data/links';
import { PageTitle, Para, Section } from '../components/primitives';

const DESTINATIONS: { id: FileId; file: string; hint: string }[] = [
  { id: 'intro', file: 'about.tsx', hint: 'who I am' },
  { id: 'experience', file: 'experience.tsx', hint: "where I've worked" },
  { id: 'agents', file: 'AGENTS.md', hint: 'how I work with AI' },
  { id: 'achievements', file: 'achievements.tsx', hint: 'LeetCode Knight, 1000+ problems solved' },
  { id: 'contact', file: 'contact.tsx', hint: 'say hello' },
];

export function Home({ onOpen }: { onOpen: (id: FileId) => void }) {
  return (
    <div>
      <PageTitle variant="home">Aryan Kamal</PageTitle>
      <div className="home__role">Software developer, Bangalore</div>
      <div className="rule" />
      <p className="home__pitch">
        From the first pixel to the last query, I&nbsp;build web apps that hold up in production.
      </p>
      <Para>
        My go-to stack is React, Next.js, TypeScript, Node.js, PostgreSQL and MongoDB. When a
        product needs something new, I learn it.
      </Para>
      <Para>
        Right now I'm building an AI-native CRM at Superleap, used by 50+ enterprise customers.
        Before that: Xelron AI, AirDawg Labs, Prodigy Infotech and Shipd.ai.
      </Para>
      <Para>
        I've trained AI models, reviewed their output and built AI product features. So I know when
        to trust AI, and when not to.
      </Para>
      <Para muted>
        This site is laid out like an editor. The sidebar, tabs and ⌘P palette all work, so click
        around.
      </Para>

      <Section title="Start here" bare>
        <div className="navrows">
          {DESTINATIONS.map((d) => (
            <button type="button" className="navrow" key={d.id} onClick={() => onOpen(d.id)}>
              <span className="navrow__file">{d.file}</span>
              <span className="navrow__hint">{d.hint}</span>
            </button>
          ))}
          {SHOW_RESUME_LINK ? (
            <a className="navrow" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
              <span className="navrow__file">resume.pdf ↗</span>
              <span className="navrow__hint">everything on one page</span>
            </a>
          ) : null}
        </div>
      </Section>
    </div>
  );
}

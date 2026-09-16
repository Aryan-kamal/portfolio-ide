import type { FileId } from '../data/files';
import { RESUME_URL, SHOW_RESUME_LINK } from '../data/links';
import { PageTitle, Para, Section } from '../components/primitives';

const DESTINATIONS: { id: FileId; file: string; hint: string }[] = [
  { id: 'intro', file: 'about.tsx', hint: '~/background' },
  { id: 'experience', file: 'experience.tsx', hint: '~/five_roles' },
  { id: 'projects', file: 'projects/index.tsx', hint: '~/prior_work' },
  { id: 'achievements', file: 'achievements.tsx', hint: '~/numbers' },
  { id: 'contact', file: 'contact.tsx', hint: '~/lets_talk' },
];

export function Home({ onOpen }: { onOpen: (id: FileId) => void }) {
  return (
    <div>
      <PageTitle variant="home">Aryan Kamal</PageTitle>
      <div className="home__role">Software developer, Bangalore</div>
      <div className="rule" />
      <Para>
        I build web applications end to end: React and TypeScript on the front, Node and MongoDB
        behind it. I care about the part where the thing actually holds up in production.
      </Para>
      <Para>
        Right now I'm at Superleap AI CRM, working on an AI-native CRM used by enterprise sales
        teams. Before that: Xelron AI, AirDawg Labs, Prodigy Infotech and Shipd.ai.
      </Para>
      <Para muted>
        This site is laid out like an editor. The sidebar, tabs and ⌘P palette all work, so click
        around.
      </Para>

      <Section title="Where to go" bare>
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
              <span className="navrow__hint">~/one_page</span>
            </a>
          ) : null}
        </div>
      </Section>
    </div>
  );
}

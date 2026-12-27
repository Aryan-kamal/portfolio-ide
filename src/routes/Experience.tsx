import { useId, useState } from 'react';
import { COMPANIES } from '../data/links';
import { Bullets, Lead, PageTitle, Section } from '../components/primitives';

interface Role {
  role: string;
  when: string;
  company: string;
  place?: string;
  current?: boolean;
  points: string[];
}

const INDUSTRY: Role[] = [
  {
    role: 'Software Developer',
    when: 'Jun 2026 - Present',
    company: 'Superleap AI CRM',
    place: 'Bangalore',
    current: true,
    points: [
      'Shipped 60+ features and fixes to a CRM used by 50+ enterprise customers, including Outlook and X integrations and upgrades to Meta Ads, LinkedIn, WhatsApp and Gmail.',
      'Built Slack delivery for scheduled AI agent tasks, using Temporal and the Slack API.',
      'Redesigned the no-code workflow builder with React Flow and Next.js, so users can trace any run without opening each step.',
      'Built AI credit management end to end: Next.js APIs on PostgreSQL, Redis caching, and a dashboard with spend limits and per-team usage.',
    ],
  },
  {
    role: 'SDE Intern',
    when: 'Jan 2026 - Mar 2026',
    company: 'Xelron AI',
    place: 'Remote',
    points: [
      'Found and fixed issues across a range of open-source Python repositories.',
      'Refined AI prompts and gave structured feedback to improve code quality, and mentored interns on debugging and repository workflows.',
    ],
  },
  {
    role: 'AI Trainer (Freelance)',
    when: 'Aug 2025 - Dec 2025',
    company: 'AirDawg Labs',
    place: 'Remote',
    points: [
      'Trained AI models through human feedback, including on Terminal bench projects: comparing responses and refining prompts for more accurate, context-aware output.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    when: 'May 2025 - Jul 2025',
    company: 'Prodigy Infotech',
    place: 'Remote',
    points: [
      'Redesigned 5+ user-facing pages and improved routing performance.',
      'Connected the frontend to REST APIs, working in an Agile team with code reviews.',
    ],
  },
  {
    role: 'Problem Setter & Solver (Freelance)',
    when: 'Aug 2024 - Apr 2025',
    company: 'Shipd.ai',
    place: 'Remote',
    points: [
      'Designed, solved and tested 50+ coding problems to competitive programming standards.',
      'Refactored full-stack code for efficiency, quality and stability.',
    ],
  },
];

const RESPONSIBILITY: Role[] = [
  {
    role: 'Executive Lead',
    when: 'Aug 2024 - Aug 2025',
    company: 'INSPIRE, college spiritual club',
    points: [
      'Led 10+ spiritual and community events and grew student participation by around 40%.',
      'Mentored 20+ juniors through weekly DSA and web development sessions, which led to more peer-led projects.',
    ],
  },
];

/** One role, drawn as a commit. The title row toggles the details below it. */
function Commit({ role, startOpen }: { role: Role; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const bodyId = useId();
  return (
    <li className={role.current ? 'commit commit--head' : 'commit'}>
      <span className="commit__dot" aria-hidden="true" />
      <div className="commit__top">
        <div className="commit__row">
          <h3 className="commit__role">
            <button
              type="button"
              className="commit__btn"
              aria-expanded={open}
              aria-controls={bodyId}
              onClick={() => setOpen(!open)}
            >
              {role.role}
            </button>
            {role.current ? <span className="commit__ref">HEAD → main</span> : null}
          </h3>
          <div className="commit__when">{role.when}</div>
        </div>
        <div className="commit__where">
          {COMPANIES[role.company] ? (
            <a href={COMPANIES[role.company]} target="_blank" rel="noopener noreferrer">
              {role.company}
            </a>
          ) : (
            role.company
          )}
          {role.place ? ` · ${role.place}` : null}
        </div>
        <span className={open ? 'commit__chev commit__chev--open' : 'commit__chev'} aria-hidden="true">
          ›
        </span>
      </div>
      <div id={bodyId} hidden={!open}>
        <Bullets items={role.points} />
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <div>
      <PageTitle>Experience</PageTitle>
      <Lead>
        Five roles since 2024, from setting coding problems to building an enterprise CRM.
      </Lead>

      <Section title="Industry experience" anchor="s-industry" gap={42}>
        <ol className="commits">
          {INDUSTRY.map((r) => (
            <Commit key={r.role + r.company} role={r} startOpen={r.current === true} />
          ))}
        </ol>
      </Section>

      {/* A section of one, so there is nothing to gain by folding it away. */}
      <Section title="Leadership" anchor="s-por" gap={46}>
        <ol className="commits">
          {RESPONSIBILITY.map((r) => (
            <Commit key={r.role + r.company} role={r} startOpen />
          ))}
        </ol>
      </Section>
    </div>
  );
}

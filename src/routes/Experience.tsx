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
      'Shipped 25+ features and bug fixes across 3 production repositories for an AI-native CRM serving 50+ enterprise customers, contributing to Meta Ads, LinkedIn, WhatsApp integrations, and a shared design system.',
      'Redesigned the no-code workflow automation canvas using React, Next.js, TypeScript, and React Flow, adding run-path visualization, breadcrumbs, minimap, and inline condition previews.',
      'Created the AI Agent credit management module end-to-end with Node.js/TypeScript REST APIs and a React dashboard, implementing server-side pagination, analytics, infinite scrolling, and configurable usage limits.',
    ],
  },
  {
    role: 'SDE Intern',
    when: 'Jan 2026 - Mar 2026',
    company: 'Xelron AI',
    place: 'Remote',
    points: [
      'Analyzed and resolved issues in open-source Python repositories, delivering production-ready code across diverse codebases.',
      'Refined AI prompts and provided structured human feedback to improve code quality and solution reliability, while mentoring interns on repository workflows and debugging practices.',
    ],
  },
  {
    role: 'AI Trainer (Freelance)',
    when: 'Aug 2025 - Dec 2025',
    company: 'AirDawg Labs',
    place: 'Remote',
    points: [
      'Worked on multiple AI-driven projects, Terminal bench projects, training models through human feedback, comparing generated responses, and refining prompts to achieve more accurate and context-aware outputs.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    when: 'May 2025 - Jul 2025',
    company: 'Prodigy Infotech',
    place: 'Remote',
    points: [
      'Redesigned and optimized 5+ user-facing pages, improving UI/UX and routing performance.',
      'Integrated REST APIs between the frontend and backend, contributing to reliable feature delivery in an Agile environment using Git and code reviews.',
    ],
  },
  {
    role: 'Problem Setter & Solver (Freelance)',
    when: 'Aug 2024 - Apr 2025',
    company: 'Shipd.ai',
    place: 'Remote',
    points: [
      'Designed, solved, and validated 50+ DSA problems aligned with real-world constraints and competitive programming standards, delivering performance-optimized solutions, comprehensive test cases, and refactored full-stack code to improve efficiency, code quality, and system stability.',
    ],
  },
];

const RESPONSIBILITY: Role[] = [
  {
    role: 'Executive Lead',
    when: 'Aug 2024 - Aug 2025',
    company: 'INSPIRE, college spiritual club',
    points: [
      'Led and organized 10+ spiritual and community events, increasing student participation by around 40% and contributing to a more inclusive and engaged campus culture.',
      'Mentored 20+ juniors through weekly sessions on Data Structures & Algorithms and Web Development, leading to improved coding proficiency and an increase in peer-led project submissions.',
    ],
  },
];

function Entry({ role, timeline }: { role: Role; timeline: boolean }) {
  return (
    <div className={timeline ? 'entry' : 'entry entry--plain'}>
      {timeline ? (
        <span
          className={role.current ? 'entry__dot entry__dot--current' : 'entry__dot'}
          aria-hidden="true"
        />
      ) : null}
      <div className="entry__head">
        <div className="entry__role">{role.role}</div>
        <div className="entry__when">{role.when}</div>
      </div>
      <div className="entry__where">
        {COMPANIES[role.company] ? (
          <a href={COMPANIES[role.company]} target="_blank" rel="noopener noreferrer">
            {role.company}
          </a>
        ) : (
          role.company
        )}
        {role.place ? ` · ${role.place}` : null}
      </div>
      <Bullets items={role.points} />
    </div>
  );
}

export function Experience() {
  return (
    <div>
      <PageTitle>Experience</PageTitle>
      <Lead>
        Full-time, internship and freelance roles, most recent first, followed by positions of
        responsibility.
      </Lead>

      <Section title="Industry experience" anchor="s-industry" gap={42}>
        <div className="timeline">
          <div className="timeline__spine" aria-hidden="true" />
          {INDUSTRY.map((r) => (
            <Entry key={r.role + r.company} role={r} timeline />
          ))}
        </div>
      </Section>

      <Section title="Positions of responsibility" anchor="s-por" gap={46}>
        <div className="stack-list stack-list--roomy">
          {RESPONSIBILITY.map((r) => (
            <Entry key={r.role + r.company} role={r} timeline={false} />
          ))}
        </div>
      </Section>
    </div>
  );
}

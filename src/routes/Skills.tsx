import { Def, Defs, Lead, PageTitle } from '../components/primitives';

const GROUPS: { label: string; anchor?: string; items: string }[] = [
  { label: 'Languages', anchor: 's-languages', items: 'C · C++ · JavaScript · TypeScript · Python' },
  {
    label: 'Frontend',
    anchor: 's-frontend',
    items: 'HTML · CSS · React.js · Next.js · Tailwind CSS · Redux · Zustand',
  },
  {
    label: 'Backend & data',
    anchor: 's-backend',
    items:
      'Node.js · Express.js · Socket.io · MongoDB · SQL · PostgreSQL · Prisma · Redis · Temporal · System design · API design (REST, GraphQL)',
  },
  {
    label: 'Tools',
    anchor: 's-tools',
    items: 'Linux · Git · GitHub · VS Code · Postman · Vercel · Clerk · bcrypt',
  },
  {
    label: 'AI & LLM',
    anchor: 's-ai',
    items: 'AI-assisted development · OpenAI API · LLM evaluation & prompt refinement',
  },
];

export function Skills() {
  return (
    <div>
      <PageTitle>Skills</PageTitle>
      <Lead>
        What I reach for, from interface to database.
      </Lead>
      <div style={{ marginTop: 32 }}>
        <Defs>
          {GROUPS.map((g) => (
            <Def key={g.label} label={g.label} anchor={g.anchor} variant="wide" tall strong>
              <div className="def__val--mono">{g.items}</div>
            </Def>
          ))}
        </Defs>
      </div>
    </div>
  );
}

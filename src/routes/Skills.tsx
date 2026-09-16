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
      'Node.js · Express.js · Socket.io · MongoDB · SQL · PostgreSQL · System design · API design (REST, GraphQL)',
  },
  {
    label: 'Tools',
    anchor: 's-tools',
    items: 'Linux · Git · GitHub · VS Code · Postman · Vercel · JSON · Clerk · bcrypt',
  },
  { label: 'AI & LLM', items: 'OpenAI API · LLM evaluation & prompt refinement' },
  {
    label: 'Working style',
    items: 'Leadership · Team management · Team collaboration · Creativity · Quick learning',
  },
];

export function Skills() {
  return (
    <div>
      <PageTitle>Skills</PageTitle>
      <Lead>
        Tools I have used in shipped projects or professional work, grouped by where they sit in the
        stack.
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

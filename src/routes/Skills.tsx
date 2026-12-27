import { CodeLines, Lead, PageTitle, Str, type CodeLine } from '../components/primitives';

const GROUPS: { label: string; anchor: string; items: string[] }[] = [
  {
    label: 'Languages',
    anchor: 's-languages',
    items: ['C', 'C++', 'JavaScript', 'TypeScript', 'Python'],
  },
  {
    label: 'Frontend',
    anchor: 's-frontend',
    items: ['HTML', 'CSS', 'React.js', 'Next.js', 'Tailwind CSS', 'Redux', 'Zustand'],
  },
  {
    label: 'Backend & data',
    anchor: 's-backend',
    items: [
      'Node.js', 'Express.js', 'Socket.io', 'MongoDB', 'SQL', 'PostgreSQL', 'Prisma', 'Redis',
      'Temporal', 'System design', 'API design (REST, GraphQL)',
    ],
  },
  {
    label: 'Tools',
    anchor: 's-tools',
    items: ['Linux', 'Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Clerk', 'bcrypt'],
  },
  {
    label: 'AI & LLM',
    anchor: 's-ai',
    items: ['AI-assisted development', 'OpenAI API', 'LLM evaluation & prompt refinement'],
  },
];

/** The groups printed as JSON. It has to stay valid: people will copy it. */
const LINES: CodeLine[] = [
  { indent: 0, body: '{' },
  ...GROUPS.flatMap((group, g): CodeLine[] => [
    { indent: 2, anchor: group.anchor, body: `${JSON.stringify(group.label)}: [` },
    {
      indent: 4,
      body: group.items.map((item, i) => (
        <span key={item}>
          <span className="codeline__item">
            <Str>{JSON.stringify(item)}</Str>
            {i < group.items.length - 1 ? ',' : ''}
          </span>{' '}
        </span>
      )),
    },
    { indent: 2, body: g < GROUPS.length - 1 ? '],' : ']' },
  ]),
  { indent: 0, body: '}' },
];

export function Skills() {
  return (
    <div>
      <PageTitle>Skills</PageTitle>
      <Lead>
        What I reach for, from interface to database.
      </Lead>
      <CodeLines lines={LINES} />
    </div>
  );
}

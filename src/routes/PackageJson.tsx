import { CodeBlock, Lead, PageTitle, Str } from '../components/primitives';

// Mirrors the real package.json at the repo root. Keep the two in step.
const LINES = [
  '{',
  <>{'  "name": '}<Str>"aryan-kamal"</Str>,</>,
  <>{'  "private": '}<Str>true</Str>,</>,
  <>{'  "version": '}<Str>"2026.9.0"</Str>,</>,
  <>{'  "description": '}<Str>"Software developer at Superleap AI CRM, Bangalore"</Str>,</>,
  <>{'  "type": '}<Str>"module"</Str>,</>,
  '  "scripts": {',
  <>{'    "dev": '}<Str>"vite"</Str>,</>,
  <>{'    "build": '}<Str>"tsc -b && vite build"</Str>,</>,
  <>{'    "preview": '}<Str>"vite preview"</Str>,</>,
  <>{'    "typecheck": '}<Str>"tsc -b --noEmit"</Str></>,
  '  },',
  '  "dependencies": {',
  <>{'    "react": '}<Str>"^19.1.0"</Str>,</>,
  <>{'    "react-dom": '}<Str>"^19.1.0"</Str></>,
  '  },',
  '  "devDependencies": {',
  <>{'    "@types/react": '}<Str>"^19.1.0"</Str>,</>,
  <>{'    "@types/react-dom": '}<Str>"^19.1.0"</Str>,</>,
  <>{'    "@vitejs/plugin-react": '}<Str>"^4.3.4"</Str>,</>,
  <>{'    "typescript": '}<Str>"^5.6.3"</Str>,</>,
  <>{'    "vite": '}<Str>"^6.0.7"</Str></>,
  '  }',
  '}',
];

export function PackageJson() {
  return (
    <div>
      <PageTitle variant="code">package.json</PageTitle>
      <Lead>
        The actual manifest for this site. Two runtime dependencies: React and React DOM. No UI
        library, no CSS framework, no state manager; the routing, the command palette and the
        styling are all hand-written.
      </Lead>
      <CodeBlock lines={LINES} />
    </div>
  );
}

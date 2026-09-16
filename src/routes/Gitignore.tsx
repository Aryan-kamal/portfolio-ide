import { CodeBlock, Com, Lead, PageTitle } from '../components/primitives';

const LINES = [
  <Com># build output</Com>,
  'node_modules/',
  '.next/',
  'dist/',
  'coverage/',
  '',
  <Com># secrets: these never leave my machine</Com>,
  '.env',
  '.env.local',
  '',
  <Com># noise</Com>,
  '*.log',
  '.DS_Store',
  '.vscode/settings.json',
];

export function Gitignore() {
  return (
    <div>
      <PageTitle variant="code">.gitignore</PageTitle>
      <Lead>
        Build output, secrets and editor noise. The rule I care about most: no real credentials in
        version control.
      </Lead>
      <CodeBlock lines={LINES} />
    </div>
  );
}

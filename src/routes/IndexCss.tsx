import { CodeBlock, Com, Lead, PageTitle, Str } from '../components/primitives';

// Mirrors src/styles/tokens.css. Keep the two in step.
const LINES = [
  <Com>{'/* every colour on this site comes from these five. */'}</Com>,
  ':root {',
  <>{'  --pf-bg:    '}<Str>#21252b</Str>;</>,
  <>{'  --pf-ink:   '}<Str>#c8ced9</Str>;</>,
  <>{'  --pf-acc:   '}<Str>#61afef</Str>;</>,
  <>{'  --pf-shade: '}<Str>#000000</Str>;</>,
  <>{'  --pf-ok:    '}<Str>#98c379</Str>;  <Com>{'/* passing tests only */'}</Com></>,
  '',
  <>{'  --font-sans: '}<Str>'IBM Plex Sans'</Str>, system-ui, sans-serif;</>,
  <>{'  --font-mono: '}<Str>'IBM Plex Mono'</Str>, monospace;</>,
  <>{'  --font-code: '}<Str>'JetBrains Mono'</Str>, monospace;</>,
  '}',
  '',
  <>{'['}data-theme=<Str>'light'</Str>{'] {'}</>,
  <>{'  --pf-bg:    '}<Str>#fdfbf6</Str>;</>,
  <>{'  --pf-ink:   '}<Str>#2b3038</Str>;</>,
  <>{'  --pf-acc:   '}<Str>#1f6feb</Str>;</>,
  <>{'  --pf-shade: '}<Str>#3a3a35</Str>;</>,
  <>{'  --pf-ok:    '}<Str>#2e7d32</Str>;</>,
  '}',
  '',
  <Com>{'/* every muted tone is the ink mixed down, so no'}</Com>,
  <Com>{'   page can introduce a colour of its own. */'}</Com>,
  ':root {',
  <>{'  --ink-11: color-mix(in srgb, var(--pf-ink) '}<Str>11%</Str>, transparent);</>,
  <>{'  --ink-38: color-mix(in srgb, var(--pf-ink) '}<Str>38%</Str>, transparent);</>,
  <>{'  --ink-62: color-mix(in srgb, var(--pf-ink) '}<Str>62%</Str>, transparent);</>,
  <Com>{'  /* …30 more steps of the same ramp */'}</Com>,
  '}',
  '',
  'body {',
  '  background: var(--pf-bg);',
  '  color: var(--pf-ink);',
  '  font-family: var(--font-sans);',
  '}',
];

export function IndexCss() {
  return (
    <div>
      <PageTitle variant="code">index.css</PageTitle>
      <Lead>
        The whole palette. Four custom properties per theme, plus a green that only passing tests
        may use. Every other tone on the site is the ink colour mixed down with transparency, which
        is why a page can't drift off-palette without someone doing it on purpose.
      </Lead>
      <CodeBlock lines={LINES} />
    </div>
  );
}

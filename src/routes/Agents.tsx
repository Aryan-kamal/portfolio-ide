import { COMPANIES } from '../data/links';
import { Def, Defs, Lead, PageTitle, Section } from '../components/primitives';

const RULES = [
  {
    label: 'plan',
    headline: 'I think first.',
    detail: 'I choose the approach before AI writes a line.',
  },
  {
    label: 'draft',
    headline: 'AI drafts.',
    detail: 'It handles boilerplate and first versions, so I can spend time on the hard parts.',
  },
  {
    label: 'review',
    headline: 'I check everything.',
    detail: "If I can't explain it, it doesn't ship.",
  },
  {
    label: 'learn',
    headline: 'I learn daily.',
    detail: 'I use it to understand new tools and unfamiliar code faster.',
  },
];

/** Drawn from the Experience page. Keep the two in step. */
const PROOF = [
  {
    company: 'Superleap AI CRM',
    headline: 'Built Slack delivery for scheduled AI agent tasks.',
    detail: 'Also built the AI credit system end to end, from the APIs to the spend limits.',
  },
  {
    company: 'Xelron AI',
    headline: 'Refined AI prompts and gave structured feedback.',
    detail: 'The goal: better code from the model.',
  },
  {
    company: 'AirDawg Labs',
    headline: 'Trained AI models through human feedback.',
    detail: 'Compared responses and refined prompts for more accurate output.',
  },
];

export function Agents() {
  return (
    <div>
      <PageTitle variant="code">AGENTS.md</PageTitle>
      <Lead>
        Developers use this file to tell AI tools how to work. This one tells you how I work with
        them.
      </Lead>

      <Section title="Ground rules" anchor="s-rules" bare>
        <Defs>
          {RULES.map((r) => (
            <Def key={r.label} label={r.label} tall accent>
              <div className="def__val">{r.headline}</div>
              <div className="def__sub">{r.detail}</div>
            </Def>
          ))}
        </Defs>
      </Section>

      <Section title="Where I learned them" anchor="s-proof" bare>
        <Defs>
          {PROOF.map((p) => (
            <Def
              key={p.company}
              tall
              label={
                <a href={COMPANIES[p.company]} target="_blank" rel="noopener noreferrer">
                  {p.company}
                </a>
              }
            >
              <div className="def__val">{p.headline}</div>
              <div className="def__sub">{p.detail}</div>
            </Def>
          ))}
        </Defs>
      </Section>
    </div>
  );
}

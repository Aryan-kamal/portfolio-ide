import type { CSSProperties } from 'react';
import { PROFILE } from '../data/links';
import { Lead, PageTitle } from '../components/primitives';

interface Suite {
  label: string;
  anchor: string;
  href: string;
  tests: { headline: string; detail?: string }[];
}

const SUITES: Suite[] = [
  {
    label: 'LeetCode',
    anchor: 's-leetcode',
    href: PROFILE.leetcode,
    tests: [
      { headline: 'Knight badge, top 5.78% worldwide.', detail: 'Peak rating 1852.' },
      { headline: 'Top-900 finish among 29,000+ participants in one contest.' },
    ],
  },
  {
    label: 'CodeChef',
    anchor: 's-codechef',
    href: PROFILE.codechef,
    tests: [{ headline: '3-star, with top-500 global finishes.' }],
  },
  {
    label: 'DSA & CP',
    anchor: 's-dsa',
    href: PROFILE.codolio,
    tests: [
      {
        headline: '1000+ problems solved across LeetCode, GeeksforGeeks, CodeChef and Codeforces.',
        detail: 'All four profiles, counted in one place on Codolio.',
      },
    ],
  },
];

const TOTAL = SUITES.reduce((n, s) => n + s.tests.length, 0);

/** Position in the run. Sets how long a line waits before it ticks in. */
const step = (n: number) => ({ '--step': n }) as CSSProperties;

export function Achievements() {
  let n = 0;
  return (
    <div>
      <PageTitle>Achievements</PageTitle>
      <Lead>
        1000+ problems, four platforms, one Knight badge.
      </Lead>
      <div className="run">
        <div className="run__file">
          <span className="run__badge">PASS</span> src/achievements.tsx
        </div>
        {SUITES.map((s) => (
          <section className="run__suite" key={s.label} id={s.anchor}>
            <h2 className="run__name">
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label} ↗
              </a>
            </h2>
            <ul className="run__tests">
              {s.tests.map((t) => (
                <li className="run__test" key={t.headline} style={step(++n)}>
                  <span className="run__tick" aria-hidden="true">
                    ✓
                  </span>
                  <div>
                    {t.headline}
                    {t.detail ? <div className="run__detail">{t.detail}</div> : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="run__total" style={step(TOTAL + 1)}>
          Tests: <span className="run__passed">{TOTAL} passed</span>, {TOTAL} total
        </div>
      </div>
    </div>
  );
}

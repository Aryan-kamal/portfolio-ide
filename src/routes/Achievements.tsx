import { PROFILE } from '../data/links';
import { Def, Defs, Lead, PageTitle } from '../components/primitives';

const ITEMS: { label: string; anchor: string; href: string; headline: string; detail?: string }[] = [
  {
    label: 'LeetCode',
    anchor: 's-leetcode',
    href: PROFILE.leetcode,
    headline: 'Knight badge, top 5.78% worldwide.',
    detail: 'Peak rating 1852, and a top-900 finish among 29,000+ participants in one contest.',
  },
  {
    label: 'CodeChef',
    anchor: 's-codechef',
    href: PROFILE.codechef,
    headline: '3-star, with top-500 global finishes.',
  },
  {
    label: 'DSA & CP',
    anchor: 's-dsa',
    href: PROFILE.codolio,
    headline: '1000+ problems solved across LeetCode, GeeksforGeeks, CodeChef and Codeforces.',
    detail: 'All four profiles, counted in one place on Codolio.',
  },
];

export function Achievements() {
  return (
    <div>
      <PageTitle>Achievements</PageTitle>
      <Lead>
        1000+ problems, four platforms, one Knight badge.
      </Lead>
      <div style={{ marginTop: 30 }}>
        <Defs>
          {ITEMS.map((i) => (
            <Def
              key={i.label}
              anchor={i.anchor}
              tall
              accent
              label={
                <a href={i.href} target="_blank" rel="noopener noreferrer">
                  {i.label} ↗
                </a>
              }
            >
              <div className="def__val">{i.headline}</div>
              {i.detail ? <div className="def__sub">{i.detail}</div> : null}
            </Def>
          ))}
        </Defs>
      </div>
    </div>
  );
}

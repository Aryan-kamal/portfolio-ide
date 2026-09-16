import { PROFILE } from '../data/links';
import { Def, Defs, Lead, PageTitle } from '../components/primitives';

const ITEMS = [
  {
    label: 'LeetCode',
    anchor: 's-leetcode',
    href: PROFILE.leetcode,
    headline: 'Ranked in the top 5.78% globally.',
    detail: 'Knight badge, peak rating of 1852, and an under-900 rank in a contest with 29,000+ participants.',
  },
  {
    label: 'CodeChef',
    anchor: 's-codechef',
    href: PROFILE.codechef,
    headline: '3-star rating with global ranks within Top 500.',
    detail: 'Achieved top ranks in multiple contests on the platform.',
  },
  {
    label: 'DSA & CP',
    anchor: 's-dsa',
    href: PROFILE.codolio,
    headline: 'Solved over 1000 DSA problems on LeetCode, GeeksforGeeks, CodeChef, and Codeforces.',
    detail: 'Consistent problem-solving and competitive programming across multiple platforms.',
  },
  {
    label: 'Techsphurti',
    anchor: 's-techsphurti',
    headline:
      'Attended Techsphurti camp at IIT Kanpur in March 2023 alongside 50+ participants, gaining hands-on exposure to basic AI/ML concepts.',
    detail: 'Workshops and sessions led by IITK professors on emerging technologies and research applications.',
  },
];

export function Achievements() {
  return (
    <div>
      <PageTitle>Achievements</PageTitle>
      <Lead>
        Competitive programming ratings and training, with the numbers as stated on each platform.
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
                'href' in i && i.href ? (
                  <a href={i.href} target="_blank" rel="noopener noreferrer">
                    {i.label} ↗
                  </a>
                ) : (
                  i.label
                )
              }
            >
              <div className="def__val">{i.headline}</div>
              <div className="def__sub">{i.detail}</div>
            </Def>
          ))}
        </Defs>
      </div>
    </div>
  );
}

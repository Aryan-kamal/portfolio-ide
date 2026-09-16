import { RESUME_HINT, RESUME_URL, SHOW_RESUME_LINK } from '../data/links';
import { Callout, Lead, PageTitle, Para, Section } from '../components/primitives';

export function About() {
  return (
    <div>
      <PageTitle>About</PageTitle>
      <Lead>
        I'm Aryan Kamal, a software developer with a strong foundation in data structures,
        algorithms, and modern web technologies.
      </Lead>
      <Para>
        I thrive on solving complex problems, building scalable applications, and continuously
        learning to stay ahead in the tech world.
      </Para>

      <Callout label="Currently">
        Software Developer at Superleap AI CRM in Bangalore, India, building an AI-native CRM for
        enterprise sales teams.
      </Callout>

      {SHOW_RESUME_LINK ? (
        <div className="btnrow">
          <a className="btn" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            resume ↗
          </a>
          <span className="note">{RESUME_HINT}</span>
        </div>
      ) : null}

      <Section title="What I do" anchor="s-what" gap={46}>
        <div className="cells">
          <div className="cell">
            <div className="cell__title">Product engineering</div>
            <div className="cell__body">
              React, Next.js and TypeScript interfaces with Node.js REST APIs behind them.
            </div>
          </div>
          <div className="cell">
            <div className="cell__title">Problem solving</div>
            <div className="cell__body">
              1000+ DSA problems across LeetCode, CodeChef, Codeforces and GeeksforGeeks.
            </div>
          </div>
        </div>
      </Section>

      <Section title="Education" anchor="s-edu" gap={46}>
        <div className="stack-list">
          <div className="entry entry--plain">
            <div className="entry__head">
              <div>
                <div className="entry__role" style={{ fontSize: 15.5 }}>
                  Indian Institute of Information Technology (IIIT), Bhopal
                </div>
                <div className="entry__where">B.Tech, Information Technology · CGPA 7.7</div>
                <div className="note" style={{ marginTop: 4 }}>
                  Data Structures &amp; Algorithms, OOPs, OS, DBMS
                </div>
              </div>
              <div className="entry__when">Nov 2022 - May 2026</div>
            </div>
          </div>
          <div className="entry entry--plain">
            <div className="entry__head">
              <div>
                <div className="entry__role" style={{ fontSize: 15.5 }}>
                  Dr. Virendra Swarup Education Centre, Kanpur
                </div>
                <div className="entry__where">ICSE Class X 93.4% · ISC Class XII 91.5%</div>
              </div>
              <div className="entry__when">Apr 2019 - Apr 2021</div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Away from the keyboard" anchor="s-away" gap={46}>
        <p className="p">
          Outside work it's the gym and badminton, the two things that reliably get me away from a
          screen. Past that, I'll take almost any kind of exploration or adventure; the less familiar
          the place, the better.
        </p>
      </Section>
    </div>
  );
}

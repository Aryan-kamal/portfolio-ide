/**
 * Every outbound URL on the site, in one place.
 * All taken from the hyperlinks embedded in the resume PDF.
 */

export const CONTACT = {
  email: 'kamalaryan1234567@gmail.com',
  phone: '+91 8004190139',
  location: 'Bangalore, Karnataka, India',
} as const;

/** Keyed so callers never depend on the order of the tiles below. */
export const PROFILE = {
  linkedin: 'https://www.linkedin.com/in/aryan-kamal-934370234/',
  github: 'https://github.com/Aryan-kamal',
  leetcode: 'https://leetcode.com/u/aryan_kamal07/',
  codechef: 'https://www.codechef.com/users/kamaaal',
  codeforces: 'https://codeforces.com/profile/aryan_kamal07',
  gfg: 'https://www.geeksforgeeks.org/user/aryan_kamal07/',
  // Aggregates the solve counts across all four platforms above.
  codolio: 'https://codolio.com/profile/sDwTAR05',
} as const;

/** Order of the tiles on the contact page. */
export const PROFILES = [
  { label: 'LinkedIn', url: PROFILE.linkedin },
  { label: 'GitHub', url: PROFILE.github },
  { label: 'LeetCode', url: PROFILE.leetcode },
  { label: 'CodeChef', url: PROFILE.codechef },
  { label: 'Codeforces', url: PROFILE.codeforces },
  { label: 'GeeksforGeeks', url: PROFILE.gfg },
  { label: 'Codolio', url: PROFILE.codolio },
] as const;

/** Hosted on Drive rather than served from this repo. */
export const RESUME_URL =
  'https://drive.google.com/file/d/1PR7xkmLcQT2HxKTK0OGdDrU1sIVn-ti-/view?usp=sharing';
export const RESUME_HINT = 'opens in Google Drive';
export const SHOW_RESUME_LINK = true;

export const PROJECT_LINKS = {
  craft: {
    source: 'https://github.com/Aryan-kamal/craft_culture_frontend',
    demo: 'https://craft-culture-frontend.vercel.app/',
  },
  chatterly: {
    source: 'https://github.com/Aryan-kamal/chatterly',
    demo: 'https://chatterly-ivory.vercel.app',
  },
} as const;

/** Employers, linked from the experience timeline. */
export const COMPANIES: Record<string, string> = {
  'Superleap AI CRM': 'https://superleap.com/',
  'Xelron AI': 'https://www.xelron.in/',
  'AirDawg Labs': 'https://www.airdawglabs.com/',
  'Prodigy Infotech': 'https://prodigyinfotech.dev/',
  'Shipd.ai': 'http://shipd.ai',
};

/** Formspree endpoint, carried over from the previous portfolio. */
export const FORM_ENDPOINT = 'https://formspree.io/f/xyzdyywn';

/** Shown in the status bar next to the branch name. */
export const STATUS_LINKS = {
  linkedin: PROFILE.linkedin,
} as const;

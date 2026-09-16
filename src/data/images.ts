/**
 * Screenshots for the two project pages.
 *
 * Drop files into `public/` and point the entries at them, e.g.
 * `craftCover: '/craft-culture-cover.png'`. Anything left null renders the
 * placeholder caption instead. The layout reserves the same box either way,
 * so filling these in never shifts the page.
 */
export interface Shot {
  src: string | null;
  alt: string;
  placeholder: string;
}

export const SHOTS = {
  craftCover: {
    src: null,
    alt: 'Craft Culture: product listing',
    placeholder: 'Drop a Craft Culture screenshot',
  },
  craftHero: {
    src: null,
    alt: 'Craft Culture: overview',
    placeholder: 'Drop the Craft Culture overview screenshot',
  },
  chatterlyCover: {
    src: null,
    alt: 'Chatterly: chat window',
    placeholder: 'Drop a Chatterly screenshot',
  },
  chatterlyHero: {
    src: null,
    alt: 'Chatterly: overview',
    placeholder: 'Drop the Chatterly overview screenshot',
  },
} satisfies Record<string, Shot>;

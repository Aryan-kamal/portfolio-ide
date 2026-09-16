import type { FileId } from '../data/files';
import { SHOTS, type Shot } from '../data/images';
import { ImageSlot } from '../components/ImageSlot';
import { Lead, PageTitle } from '../components/primitives';

interface Card {
  id: FileId;
  anchor: string;
  slug: string;
  stack: string;
  title: string;
  blurb: string;
  shot: Shot;
}

const CARDS: Card[] = [
  {
    id: 'craft',
    anchor: 's-craft',
    slug: 'craft-culture',
    stack: 'MERN',
    title: 'Craft Culture',
    blurb:
      'A full-stack NGO commerce platform using React, Node.js, Express, and MongoDB to support 10+ artisan categories with 90+ product uploads and mock online transactions through RESTful APIs.',
    shot: SHOTS.craftCover,
  },
  {
    id: 'chatterly',
    anchor: 's-chatterly',
    slug: 'chatterly',
    stack: 'MERN · Socket.IO',
    title: 'Chatterly',
    blurb:
      'A full-stack real-time chat application using the MERN stack and Socket.IO, supporting 1:1 messaging and group chats (2+ users) with instant delivery.',
    shot: SHOTS.chatterlyCover,
  },
];

export function Projects({ onOpen }: { onOpen: (id: FileId) => void }) {
  return (
    <div>
      <PageTitle>Projects</PageTitle>
      <Lead>
        Two builds, front to back. Each page covers the problem, what I implemented, and the stack.
      </Lead>
      <div className="cards">
        {CARDS.map((c) => (
          <button
            type="button"
            className="card"
            key={c.id}
            id={c.anchor}
            onClick={() => onOpen(c.id)}
          >
            <div className="card__media">
              <ImageSlot shot={c.shot} />
            </div>
            <div className="card__body">
              <div className="card__meta">
                <div className="card__slug">{c.slug}</div>
                <div className="card__stack">{c.stack}</div>
              </div>
              <div className="card__title">{c.title}</div>
              <div className="card__blurb">{c.blurb}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

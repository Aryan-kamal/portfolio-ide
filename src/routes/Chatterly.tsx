import { SHOTS } from '../data/images';
import { PROJECT_LINKS } from '../data/links';
import { ProjectPage, type ProjectContent } from './ProjectPage';

const CHATTERLY: ProjectContent = {
  title: 'Chatterly',
  lead: 'A full-stack real-time chat application using the MERN stack and Socket.IO, supporting 1:1 messaging and group chats (2+ users) with instant delivery.',
  shot: SHOTS.chatterlyHero,
  source: PROJECT_LINKS.chatterly.source,
  demo: PROJECT_LINKS.chatterly.demo,
  built: [
    'Implemented secure authentication and user profiles, along with typing indicators and real-time notifications to improve engagement across 10+ core chat events.',
    'Developed a fully responsive (100% mobile-friendly) UI using Tailwind CSS and DaisyUI, implementing dark/light theme toggle, toast-based notifications, and group management features for chat rooms.',
  ],
  stack: ['React.js', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB', 'Tailwind', 'DaisyUI'],
};

export function Chatterly() {
  return <ProjectPage project={CHATTERLY} />;
}

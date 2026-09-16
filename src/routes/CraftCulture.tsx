import { SHOTS } from '../data/images';
import { PROJECT_LINKS } from '../data/links';
import { ProjectPage, type ProjectContent } from './ProjectPage';

const CRAFT: ProjectContent = {
  title: 'Craft Culture',
  lead: 'A full-stack NGO commerce platform using React, Node.js, Express, and MongoDB to support 10+ artisan categories with 90+ product uploads and mock online transactions through RESTful APIs.',
  shot: SHOTS.craftHero,
  source: PROJECT_LINKS.craft.source,
  demo: PROJECT_LINKS.craft.demo,
  built: [
    'Designed modules for job listings, donation tracking, and user feedback, with over 100 test entries seeded across the collections to simulate real-world interactions.',
    'Enabled secure authentication using JWT and built an admin interface with role-based access control for managing users, jobs, donations, moderation, and analytics.',
  ],
  stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind'],
};

export function CraftCulture() {
  return <ProjectPage project={CRAFT} />;
}

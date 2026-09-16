import type { Shot } from '../data/images';
import { ImageSlot } from '../components/ImageSlot';
import { Bullets, Lead, OutLinks, PageTitle, Section, Tags } from '../components/primitives';

export interface ProjectContent {
  title: string;
  lead: string;
  shot: Shot;
  source: string;
  demo: string;
  built: string[];
  stack: string[];
}

/** Craft Culture and Chatterly are the same page with different content. */
export function ProjectPage({ project }: { project: ProjectContent }) {
  return (
    <div>
      <div id="s-overview">
        <PageTitle>{project.title}</PageTitle>
        <Lead>{project.lead}</Lead>
        <div className="hero">
          <ImageSlot shot={project.shot} />
        </div>
        <OutLinks source={project.source} demo={project.demo} />
      </div>

      <Section title="What I built" anchor="s-built" gap={42}>
        <Bullets items={project.built} roomy />
      </Section>

      <Section title="Stack" anchor="s-stack" gap={42}>
        <Tags items={project.stack} />
      </Section>
    </div>
  );
}

import type { ReactElement } from 'react';
import type { FileId } from '../data/files';
import { Home } from './Home';
import { About } from './About';
import { Experience } from './Experience';
import { Skills } from './Skills';
import { Projects } from './Projects';
import { CraftCulture } from './CraftCulture';
import { Chatterly } from './Chatterly';
import { Achievements } from './Achievements';
import { Contact } from './Contact';
import { IndexCss } from './IndexCss';
import { PackageJson } from './PackageJson';
import { Gitignore } from './Gitignore';
import { Readme } from './Readme';

/** One file id → one page. Adding a file means adding a case here and to FILES. */
export function renderRoute(id: FileId, onOpen: (next: FileId) => void): ReactElement {
  switch (id) {
    case 'home':
      return <Home onOpen={onOpen} />;
    case 'intro':
      return <About />;
    case 'experience':
      return <Experience />;
    case 'skills':
      return <Skills />;
    case 'projects':
      return <Projects onOpen={onOpen} />;
    case 'craft':
      return <CraftCulture />;
    case 'chatterly':
      return <Chatterly />;
    case 'achievements':
      return <Achievements />;
    case 'contact':
      return <Contact />;
    case 'css':
      return <IndexCss />;
    case 'pkg':
      return <PackageJson />;
    case 'gitignore':
      return <Gitignore />;
    case 'readme':
      return <Readme />;
  }
}

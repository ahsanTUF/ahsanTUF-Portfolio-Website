import { CATEGORIES } from '../../data/projects';
import About from './About';
import Contact from './Contact';
import Home from './Home';
import ThreeD from './ThreeD';
import Work from './Work';

// Everything on the page. Order and visibility are set in look/look.json.
//   name   in the side menu; short: in the bottom bar of phones, leave out to skip
export const SECTIONS = [
    { id: 'home', name: 'HOME', short: 'HOME', accent: 'neon', Component: Home },
    ...CATEGORIES.map((category) => ({ ...category, Component: Work })),
    { id: '3d', name: '3D ART', accent: 'olive', Component: ThreeD },
    { id: 'about', name: 'ABOUT', short: 'ABOUT', accent: 'orange', Component: About },
    { id: 'contact', name: 'CONTACT', short: 'TALK', accent: 'neon', Component: Contact },
];

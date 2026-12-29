// Every setting that decides how the site looks, with its default and limits. To change a
// value, use the Garage (npm run garage) or look.json; this file only says what is allowed.
import character from '../components/Character/layer.js';
import cursor from '../components/Cursor/layer.js';
import news from '../components/Shell/layer.js';
import { colour, number } from './settings.js';

// The site itself
export const GROUPS = [
    {
        name: 'Colour',
        settings: [
            colour('asphalt', 'Background', '#0b0c0a'),
            colour('concrete', 'Panels and form fields', '#1d1f1b'),
            colour('bone', 'Text', '#e6e3d6'),
            colour('neon', 'Neon green', '#5cff2e'),
            colour('blue', 'Blue', '#3f7bff'),
            colour('orange', 'Orange', '#e0662b'),
            colour('olive', 'Olive green', '#8a9050'),
        ],
    },
    {
        name: 'Type',
        settings: [
            // cqi is 1% of the width the text has, so headlines always fit their column
            number('hero-size', 'Headline size', 'cqi', [4, 24, 0.1], 9.9, 19.2),
            number('hero-stretch', 'Headline width', '%', [50, 125, 1], 125),
            number('heading-min', 'Section heading, smallest', 'px', [20, 80, 1], 44),
            number('heading-max', 'Section heading, largest', 'px', [24, 140, 1], 72, 60),
            number('heading-stretch', 'Section heading width', '%', [50, 125, 1], 62),
            number('title-size', 'Card title size', 'px', [14, 40, 1], 22),
            number('body-size', 'Text size', 'px', [14, 24, 0.5], 18, 17),
            number('small-size', 'Small text size', 'px', [12, 20, 0.5], 15.5, 15),
            number('measure', 'Longest line of text', 'ch', [30, 80, 1], 62),
            number('leading', 'Line spacing', '', [1.2, 2, 0.05], 1.55, 1.5),
        ],
    },
    {
        name: 'Space',
        settings: [
            number('section-gap', 'Above and below a section', 'px', [24, 240, 4], 104, 64),
            number('gutter', 'Page edge', 'px', [12, 120, 2], 56, 20),
            number('gap', 'Between things', 'px', [8, 64, 2], 28, 16),
            number('page-width', 'Widest the page gets', 'px', [900, 2400, 20], 1680),
            number('header-height', 'Header height', 'px', [44, 120, 2], 64, 56),
            number('menu-width', 'Side menu width', 'px', [200, 420, 10], 280),
        ],
    },
    {
        name: 'Shape',
        settings: [
            number('slant', 'Slant of labels and buttons', 'deg', [0, 24, 1], 12),
        ],
    },
];

// Things that can be switched off without breaking the page. Each keeps its settings in its
// own folder: { id, name, settings }. To add one, list it here and wrap what it draws in
// <Layer id="...">.
export const LAYERS = [character, news, cursor];

// Where a layer shows. The first one is the default.
export const PLACES = ['everywhere', 'computer', 'phone', 'off'];

export const SETTINGS = [...GROUPS, ...LAYERS].flatMap(({ settings }) => settings);

import { number } from '../../look/settings.js';

export default {
    id: 'character',
    name: 'Character',
    settings: [
        // svh is 1% of the height of the screen
        number('character-height', 'Height', 'svh', [20, 100, 1], 80, 44),
        number('character-speed', 'Seconds per breath', 's', [0.5, 6, 0.1], 1.5),
    ],
};

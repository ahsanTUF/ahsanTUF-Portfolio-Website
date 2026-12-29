import { number } from '../../look/settings.js';

export default {
    id: 'cursor',
    name: 'Cursor',
    settings: [
        number('cursor-size', 'Ring size', 'px', [10, 60, 1], 20),
        number('cursor-line', 'Ring thickness', 'px', [1, 8, 0.5], 2),
    ],
};

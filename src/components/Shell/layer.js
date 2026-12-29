import { number } from '../../look/settings.js';

export default {
    id: 'news',
    name: 'News in the header',
    settings: [
        number('news-speed', 'Seconds per round', 's', [8, 120, 1], 40),
    ],
};

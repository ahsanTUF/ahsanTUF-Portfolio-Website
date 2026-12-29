import { createLayer } from '../../lib/canvas';
import { brush, sparkle, spiral } from '../../lib/ink';
import { spriteArt } from '../../lib/pixelText';
import { ACID, HOT, INK, LIGHT, PINK, TEAL, TOXIC } from '../../lib/palette';

// What gets sprayed on the wall. Each entry returns a drawing no bigger than the box it
// is given. To add your own, return a canvas with your image drawn into it.
const TAG = '"Sedgwick Ave Display", cursive';
const WET = '"Rubik Wet Paint", sans-serif';
const BLOCK = '"Protest Guerrilla", sans-serif';

const sheet = (width, height) => {
    const canvas = createLayer(width, height, true);
    return [canvas, canvas.getContext('2d')];
};

// A full piece: deep block shadow, ink, a second outline, colour fade and shine
const piece = (text, width, height, { font, top, bottom, depth, rim, tilt = 0 }) => {
    const [canvas, ctx] = sheet(width, height);
    ctx.font = `100px ${font}`;
    const box = ctx.measureText(text);
    const tall = box.actualBoundingBoxAscent + box.actualBoundingBoxDescent;
    const wide = box.actualBoundingBoxLeft + box.actualBoundingBoxRight;
    const size = Math.min((width * 0.88) / wide, (height * 0.76) / tall) * 100 * (1 - Math.abs(tilt));
    const ink = size * 0.08;
    ctx.font = `${size}px ${font}`;
    ctx.translate(width / 2 - ink, height / 2 - ink);
    ctx.rotate(tilt);
    const x = ((box.actualBoundingBoxLeft - box.actualBoundingBoxRight) / 2) * (size / 100);
    const y = ((box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2) * (size / 100);
    ctx.lineJoin = 'round';

    ctx.strokeStyle = rim;
    ctx.lineWidth = ink * 3.6;
    ctx.strokeText(text, x + ink * 0.6, y + ink * 0.6);
    for (let i = 8; i > 0; i -= 1) {
        ctx.strokeStyle = i > 7 ? INK : depth;
        ctx.lineWidth = ink * 1.6;
        ctx.strokeText(text, x + (ink * 1.9 * i) / 8, y + (ink * 1.9 * i) / 8);
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = ink * 1.5;
    ctx.strokeText(text, x, y);
    const up = y - box.actualBoundingBoxAscent * (size / 100);
    const down = y + box.actualBoundingBoxDescent * (size / 100);
    const fade = ctx.createLinearGradient(0, up, 0, down);
    fade.addColorStop(0, top);
    fade.addColorStop(1, bottom);
    ctx.fillStyle = fade;
    ctx.fillText(text, x, y);
    const shine = ctx.createLinearGradient(0, up, 0, down);
    shine.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
    shine.addColorStop(0.42, 'rgba(255, 255, 255, 0.12)');
    shine.addColorStop(0.44, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = shine;
    ctx.fillText(text, x, y);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    sparkle(ctx, width * 0.13, height * 0.2, size * 0.2, '#ffffff');
    sparkle(ctx, width * 0.88, height * 0.74, size * 0.14, '#ffffff');
    return canvas;
};

const strokes = (width, height, lines) => {
    const [canvas, ctx] = sheet(width, height);
    const thick = Math.min(width, height) * 0.085;
    const place = (points) => points.map(([x, y]) => [x * width, y * height]);
    lines.forEach(([points]) => brush(ctx, place(points), INK, thick * 1.9, { edge: 0, boil: 0 }));
    lines.forEach(([points, colour]) => brush(ctx, place(points), colour, thick, { edge: 0, boil: 0 }));
    lines.forEach(([points]) => brush(ctx, place(points).map(([x, y]) => [x - thick * 0.1, y - thick * 0.16]), 'rgba(255, 255, 255, 0.7)', thick * 0.22, { edge: 0, boil: 0 }));
    return canvas;
};

// The one piece that stays in pixels
const DINO = [
    '..........p.......',
    '.........ppp......',
    '........#######...',
    '.......#ggggggg#..',
    '.......#gkwgggggg#',
    '.......#gkkgggggg#',
    '.......#ggggggggg#',
    '.......#ggggwkwkw#',
    '#......#gggg#####.',
    'g#....#ggggggg#...',
    'gg#..#gggggg##....',
    '#gg##ggggggg#g#...',
    '.#gggggggggg#.....',
    '..#ggggggggg#.....',
    '...#ggg###gg#.....',
    '...#gg#..#gg#.....',
    '...#ggg#.#ggg#....',
];

export const GRAFFITI = [
    (w, h) => piece('ahsanTUF', w, h, { font: TAG, top: LIGHT, bottom: TOXIC, depth: '#14532d', rim: ACID, tilt: -0.05 }),
    (w, h) => spriteArt(DINO, { '#': INK, g: TOXIC, k: INK, w: '#ffffff', p: PINK }, Math.max(1, Math.floor(Math.min(w / DINO[0].length, h / DINO.length)))),
    (w, h) => piece('TUF', w, h, { font: WET, top: '#ffb3f3', bottom: PINK, depth: '#5b0f73', rim: TEAL, tilt: 0.04 }),
    // Crown
    (w, h) => strokes(Math.min(w, h * 1.35), h, [
        [[[0.12, 0.84], [0.1, 0.55], [0.07, 0.26]], ACID],
        [[[0.05, 0.24], [0.18, 0.42], [0.32, 0.58]], ACID],
        [[[0.28, 0.6], [0.4, 0.34], [0.5, 0.08]], LIGHT],
        [[[0.48, 0.08], [0.6, 0.34], [0.72, 0.6]], LIGHT],
        [[[0.68, 0.58], [0.82, 0.42], [0.95, 0.24]], ACID],
        [[[0.93, 0.26], [0.9, 0.55], [0.88, 0.84]], ACID],
        [[[0.08, 0.82], [0.5, 0.88], [0.92, 0.82]], ACID],
        [[[0.16, 0.95], [0.5, 0.99], [0.86, 0.94]], PINK],
    ]),
    (w, h) => piece('WUB WUB', w, h, { font: BLOCK, top: '#d9fbff', bottom: TEAL, depth: '#0b474b', rim: HOT, tilt: -0.05 }),
    // Face
    (w, h) => {
        const size = Math.min(w, h);
        const round = Array.from({ length: 26 }, (_, i) => [0.5 + Math.cos(i * 0.262) * 0.4, 0.5 + Math.sin(i * 0.262) * 0.4]);
        return strokes(size, size, [
            [round, HOT],
            [[[0.27, 0.32], [0.35, 0.4], [0.43, 0.48]], ACID],
            [[[0.43, 0.32], [0.35, 0.4], [0.27, 0.48]], ACID],
            [spiral(0.65, 0.4, 0.09), ACID],
            [[[0.26, 0.62], [0.38, 0.73], [0.52, 0.75], [0.66, 0.71], [0.75, 0.6]], HOT],
        ]);
    },
    (w, h) => piece('渋谷', w, h, { font: '"DotGothic16", sans-serif', top: '#ffffff', bottom: ACID, depth: '#14532d', rim: PINK }),
];

export const GRAFFITI_FONTS = ['40px "Sedgwick Ave Display"', '40px "Rubik Wet Paint"', '40px "Protest Guerrilla"'];

import { createLayer } from '../../lib/canvas';
import { createGel } from '../../lib/gel';
import { createFits, tear } from '../../lib/glitch';
import { chaos, pointer } from '../../lib/motion';
import { tint } from '../../lib/pixelText';
import { ACID, INK, PINK, TEAL } from '../../lib/palette';
import { createDrips } from '../Fx/drips';

// "rgb(1, 2, 3) 5px 5px 0px, ..." into a list of flat offset copies
const readShadows = (value) => [...value.matchAll(/(rgba?\([^)]+\)) (-?[\d.]+)px (-?[\d.]+)px/g)]
    .map(([, colour, x, y]) => ({ colour, x: parseFloat(x), y: parseFloat(y) }));

const readText = (element) => {
    const node = element.firstChild;
    const range = document.createRange();
    const isUpper = getComputedStyle(element).textTransform === 'uppercase';
    return [...node.data].flatMap((char, i) => {
        if (!char.trim()) return [];
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        return [{ char: isUpper ? char.toUpperCase() : char, box: range.getBoundingClientRect() }];
    });
};

// Tilted headings can only be measured straight. Undone before the browser paints.
const layFlat = (element) => {
    const tilted = [];
    for (let node = element; node && node !== document.body; node = node.parentElement) {
        if (getComputedStyle(node).transform !== 'none') tilted.push([node, node.style.transform]);
    }
    tilted.forEach(([node]) => {
        node.style.transform = 'none';
    });
    return () => tilted.forEach(([node, before]) => {
        node.style.transform = before;
    });
};

// Repaints a heading exactly over the real letters, then ruins it: colour ghosts, torn
// slices, and datamoshed gel poured over every letter.
export const createGlitchText = (ctx, width, height, scale, { element, canvas, slime }) => {
    const style = getComputedStyle(element);
    const straighten = layFlat(element);
    const origin = canvas.getBoundingClientRect();
    const fontSize = parseFloat(style.fontSize) / scale;
    const mask = createLayer(width, height, true);
    const maskCtx = mask.getContext('2d');
    maskCtx.font = `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
    const ascent = maskCtx.measureText('H').fontBoundingBoxAscent;
    const letters = readText(element).map(({ char, box }) => {
        const left = (box.left - origin.left) / scale;
        const top = (box.top - origin.top) / scale;
        maskCtx.fillText(char, left, top + ascent);
        return { left: Math.floor(left), right: Math.ceil(left + box.width / scale), top: Math.floor(top), bottom: Math.ceil(top + box.height / scale) };
    });

    straighten();

    // Clean lettering: solid block shadow, then the letters with shine on the upper half
    const clean = createLayer(width, height);
    const cleanCtx = clean.getContext('2d');
    readShadows(style.textShadow).reverse().forEach(({ colour, x, y }) => {
        const shadow = tint(mask, colour);
        const steps = Math.max(1, Math.ceil(Math.max(Math.abs(x), Math.abs(y)) / scale));
        for (let i = steps; i > 0; i -= 1) cleanCtx.drawImage(shadow, (x / scale) * (i / steps), (y / scale) * (i / steps));
    });
    // An ink line around every letter keeps the word readable over anything
    const line = tint(mask, INK);
    const thick = Math.max(1.5, fontSize * 0.035);
    for (let i = 0; i < 16; i += 1) cleanCtx.drawImage(line, Math.cos(i * 0.393) * thick, Math.sin(i * 0.393) * thick);
    const face = tint(mask, style.color);
    const faceCtx = face.getContext('2d');
    faceCtx.globalCompositeOperation = 'source-atop';
    [...new Set(letters.map(({ top }) => top))].forEach((top) => {
        const middle = top + ascent * 0.62;
        const shine = faceCtx.createLinearGradient(0, top, 0, top + ascent * 1.1);
        shine.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        shine.addColorStop(0.52, 'rgba(255, 255, 255, 0.15)');
        shine.addColorStop(0.54, 'rgba(0, 0, 0, 0.06)');
        shine.addColorStop(1, 'rgba(255, 255, 255, 0.35)');
        faceCtx.fillStyle = shine;
        faceCtx.fillRect(0, top, width, middle - top + ascent);
    });
    cleanCtx.drawImage(face, 0, 0);
    const ghosts = [tint(mask, TEAL), tint(mask, PINK)];

    // Slime sits on top of each letter and hangs from under it. The face stays clean, so
    // the word can always be read.
    const { data } = maskCtx.getImageData(0, 0, width, height);
    const isInk = (x, y) => x >= 0 && x < width && y >= 0 && y < height && data[(y * width + x) * 4 + 3] > 120;
    const caps = [];
    const spots = [];
    letters.forEach(({ left, right, top, bottom }) => {
        const tall = fontSize * 0.7;
        const hanging = [];
        let cap = bottom;
        for (let x = Math.max(0, left); x < Math.min(width, right); x += 1) {
            let y = top;
            while (y < bottom && !isInk(x, y)) y += 1;
            if (y >= bottom) continue;
            cap = Math.min(cap, y);
            let end = bottom;
            while (!isInk(x, end)) end -= 1;
            if (isInk(x - 2, end - 2) && isInk(x + 2, end - 2)) hanging.push({ x, y: end - 1 });
        }
        if (cap >= bottom) return;
        caps.push({ left, right, y: cap, depth: tall * 0.24 });
        const count = Math.min(hanging.length, 1 + (Math.random() < 0.5 ? 1 : 0));
        for (let i = 0; i < count; i += 1) {
            spots.push({
                ...hanging[Math.floor(((i + Math.random()) / count) * hanging.length)],
                radius: Math.max(1.4, tall * (0.028 + Math.random() * 0.05)),
                reach: tall * (0.2 + Math.random() ** 1.5 * 0.95),
            });
        }
    });

    const goo = createLayer(width, height);
    const gooCtx = goo.getContext('2d');
    const content = createLayer(width, height);
    const contentCtx = content.getContext('2d');
    const gel = createGel(width, height, { unit: Math.max(0.55, Math.min(1.1, fontSize / 76)) });
    const drips = createDrips(spots, { seed: letters.length + spots.length });
    const fits = createFits(38);

    const pour = (frame, colour) => {
        gooCtx.globalCompositeOperation = 'source-over';
        gooCtx.clearRect(0, 0, width, height);
        gooCtx.fillStyle = colour;
        gooCtx.beginPath();
        caps.forEach(({ left, right, y, depth }) => {
            gooCtx.moveTo(left - 2, y - 6);
            for (let x = left - 2; x <= right + 3; x += 3) gooCtx.lineTo(x, y + depth * (0.8 + 0.45 * Math.sin((x / fontSize) * 21) + 0.3 * Math.sin((x / fontSize) * 9 + frame * 0.09)));
            gooCtx.lineTo(right + 3, y - 6);
        });
        gooCtx.fill();
        // Keep only what lies on a letter, bulging a little over its top
        gooCtx.globalCompositeOperation = 'destination-in';
        gooCtx.drawImage(fat, 0, 0);
        gooCtx.globalCompositeOperation = 'source-over';
        drips.draw(gooCtx, colour);
    };
    const fat = createLayer(width, height);
    const fatCtx = fat.getContext('2d');
    [[0, -3], [-2, -1.5], [2, -1.5], [0, 0]].forEach(([x, y]) => fatCtx.drawImage(mask, x, y));

    return {
        draw(frame) {
            const amount = fits();
            const box = canvas.getBoundingClientRect();
            const isNear = pointer.y > box.top && pointer.y < box.bottom;
            drips.step(height, (x) => {
                const gap = Math.abs(box.left + x * scale - pointer.x);
                return chaos() * 0.3 + (isNear && gap < 130 ? (1 - gap / 130) * 0.8 : 0);
            });
            const spread = (1.5 + amount * 13) / scale;
            contentCtx.clearRect(0, 0, width, height);
            contentCtx.drawImage(ghosts[0], -spread, frame % 3 === 0 ? 1 : 0);
            contentCtx.drawImage(ghosts[1], spread, frame % 4 === 0 ? -1 : 0);
            contentCtx.drawImage(clean, 0, 0);
            tear(contentCtx, width, height, amount * 0.65, { reach: 34 / scale });
            pour(frame, slime === 'pink' ? PINK : ACID);
            gel.render(ctx, { goo, content, mosh: 0.05 + amount * 0.5 });
        },
        destroy: gel.destroy,
    };
};

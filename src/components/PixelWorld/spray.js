import { createLayer } from '../../lib/canvas';
import { NEON } from '../../lib/palette';
import { pick } from '../../lib/random';
import { GRAFFITI } from './graffiti';

const PAINT_FRAMES = 34;
const STAGGER = 9;
const HOLD_FRAMES = 130; // Between one piece being buffed away and the next
const BUFF_FRAMES = 12;
const MAX_DRIPS = 80;

// A soft round cloud of paint with loose drops around it, one per colour
const createMist = (radius) => {
    const cache = {};
    return (colour) => {
        if (cache[colour]) return cache[colour];
        const canvas = createLayer(radius * 4, radius * 4);
        const ctx = canvas.getContext('2d');
        const middle = radius * 2;
        const cloud = ctx.createRadialGradient(middle, middle, 0, middle, middle, radius);
        cloud.addColorStop(0, colour);
        cloud.addColorStop(0.45, `${colour}aa`);
        cloud.addColorStop(1, `${colour}00`);
        ctx.fillStyle = cloud;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = colour;
        for (let i = 0; i < 70; i += 1) {
            const angle = Math.random() * 6.3;
            const distance = radius * (0.5 + Math.random() ** 2 * 1.4);
            ctx.globalAlpha = 0.25 + Math.random() * 0.6;
            ctx.beginPath();
            ctx.arc(middle + Math.cos(angle) * distance, middle + Math.sin(angle) * distance, 0.4 + Math.random() * radius * 0.05, 0, 6.3);
            ctx.fill();
        }
        cache[colour] = canvas;
        return canvas;
    };
};

// Paints graffiti onto the wall by itself, and lets the visitor paint over it.
export const createSpray = (width, height, spots, unit) => {
    const wall = createLayer(width, height);
    const ctx = wall.getContext('2d');
    const own = createLayer(width, height);
    const ownCtx = own.getContext('2d');
    const drips = [];
    const can = createMist(Math.max(9, 24 * unit));
    const haze = createMist(Math.max(16, 62 * unit));

    const stamp = (target, mist, x, y, alpha = 1, size = 1) => {
        const wide = mist.width * size;
        target.globalAlpha = alpha;
        target.save();
        target.translate(x, y);
        target.rotate(Math.random() * 6.3);
        target.drawImage(mist, -wide / 2, -wide / 2, wide, wide);
        target.restore();
        target.globalAlpha = 1;
    };

    const addDrip = (target, x, y, colour, length) => {
        if (drips.length < MAX_DRIPS) drips.push({ target, x, y, colour, left: length, wide: (1.5 + Math.random() * 3) * unit });
    };

    let next = 0;
    const start = (spot, delay) => {
        spot.art = GRAFFITI[next % GRAFFITI.length](spot.w, spot.h);
        next += 1;
        spot.left = Math.round(spot.x + (spot.w - spot.art.width) / 2);
        spot.top = Math.round(spot.y + (spot.h - spot.art.height) / 2);
        spot.age = -delay;
        spot.colour = pick(NEON);
    };
    const pieces = spots.map((spot, i) => {
        const piece = { ...spot };
        start(piece, i * STAGGER);
        return piece;
    });

    const finish = ({ art, left, top }) => {
        ctx.drawImage(art, left, top);
        // Let it run from wherever the paint ends
        const pixels = art.getContext('2d').getImageData(0, 0, art.width, art.height).data;
        for (let i = 0; i < 9; i += 1) {
            const x = Math.floor(Math.random() * art.width);
            for (let y = art.height - 1; y > art.height * 0.4; y -= 1) {
                const at = (y * art.width + x) * 4;
                if (pixels[at + 3] > 200 && pixels[at] + pixels[at + 1] + pixels[at + 2] > 120) {
                    addDrip(ctx, left + x, top + y - 2, `rgb(${pixels[at]}, ${pixels[at + 1]}, ${pixels[at + 2]})`, (20 + Math.random() * 70) * unit);
                    break;
                }
            }
        }
    };

    const paint = (piece) => {
        piece.age += 1;
        if (piece.age < 0 || piece.age > PAINT_FRAMES) return;
        if (piece.age === PAINT_FRAMES) {
            finish(piece);
            return;
        }
        const { art, left, top } = piece;
        const radius = Math.max(8, art.height * 0.2);
        for (let i = 0; i < 5; i += 1) {
            const t = (piece.age + i / 5) / PAINT_FRAMES;
            const x = left + t * art.width;
            const y = top + (0.5 + 0.5 * Math.sin(t * 38)) * art.height;
            if (i % 2) stamp(ctx, haze(piece.colour), x, y, 0.16);
            ctx.save();
            ctx.beginPath();
            for (let a = 0; a < 6.2; a += 0.45) ctx.lineTo(x + Math.cos(a) * radius * (0.75 + Math.random() * 0.4), y + Math.sin(a) * radius * (0.75 + Math.random() * 0.4));
            ctx.clip();
            ctx.drawImage(art, left, top);
            ctx.restore();
        }
    };

    let wait = HOLD_FRAMES + pieces.length * STAGGER;
    let turn = 0;
    const cycle = () => {
        if (!pieces.length) return;
        wait -= 1;
        const piece = pieces[turn % pieces.length];
        const margin = 60 * unit;
        if (wait < BUFF_FRAMES && wait >= 0) {
            for (let i = 0; i < 9; i += 1) ctx.clearRect(piece.x - margin + Math.random() * piece.w, piece.y - margin + Math.random() * (piece.h + margin * 2), piece.w * 0.4, 22 * unit);
        } else if (wait < 0) {
            ctx.clearRect(piece.x - margin, piece.y - margin, piece.w + margin * 2, piece.h + margin * 3);
            start(piece, 0);
            turn += 1;
            wait = HOLD_FRAMES;
        }
    };

    return {
        draw(target) {
            pieces.forEach(paint);
            cycle();
            for (let i = drips.length - 1; i >= 0; i -= 1) {
                const drip = drips[i];
                const step = Math.max(0.5, Math.min(drip.left * 0.12, 4 * unit));
                drip.target.fillStyle = drip.colour;
                drip.target.beginPath();
                drip.target.arc(drip.x, drip.y, drip.wide / 2, 0, 6.3);
                drip.target.rect(drip.x - drip.wide / 2, drip.y, drip.wide, step);
                drip.target.arc(drip.x, drip.y + step, drip.wide * 0.62, 0, 6.3);
                drip.target.fill();
                drip.y += step;
                drip.left -= step;
                if (drip.left < 1) drips.splice(i, 1);
            }
            target.drawImage(wall, 0, 0);
            target.drawImage(own, 0, 0);
        },
        // Spray from one point to another
        spray(from, to, colour) {
            const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / (7 * unit)));
            for (let i = 1; i <= steps; i += 1) {
                const x = from.x + ((to.x - from.x) * i) / steps;
                const y = from.y + ((to.y - from.y) * i) / steps;
                stamp(ownCtx, can(colour), x, y, 0.7);
                if (Math.random() < 0.07) addDrip(ownCtx, x, y, colour, (30 + Math.random() * 110) * unit);
            }
        },
        splat(x, y, colour) {
            stamp(ownCtx, haze(colour), x, y, 0.75);
            stamp(ownCtx, can(colour), x, y, 1, 1.6);
            ownCtx.fillStyle = colour;
            for (let i = 0; i < 16; i += 1) {
                const angle = Math.random() * 6.3;
                const distance = (26 + Math.random() * 58) * unit;
                ownCtx.beginPath();
                ownCtx.ellipse(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, (2 + Math.random() * 7) * unit, (1.5 + Math.random() * 3) * unit, angle, 0, 6.3);
                ownCtx.fill();
            }
            for (let i = 0; i < 5; i += 1) addDrip(ownCtx, x + (Math.random() - 0.5) * 40 * unit, y + 8 * unit, colour, (40 + Math.random() * 130) * unit);
        },
    };
};

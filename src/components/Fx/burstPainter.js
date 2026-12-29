import { chaos } from '../../lib/motion';
import { brush, flames, jitter, sparkle, spiral, zigzag } from '../../lib/ink';
import { ACID, HOT, INK, LIGHT, PINK, TEAL, TOXIC } from '../../lib/palette';
import { createWings } from './wingsPainter';

// Hand-drawn effects that explode out of something, redrawn from scratch every frame so
// the lines boil. All of them work around a box in the middle of the canvas.
const rim = (box, t) => {
    // t from 0 to 1 walks around the edge of the box; the last number points outwards
    const along = t * 2 * (box.w + box.h);
    if (along < box.w) return [box.x + along, box.y, -Math.PI / 2];
    if (along < box.w + box.h) return [box.x + box.w, box.y + along - box.w, 0];
    if (along < box.w * 2 + box.h) return [box.x + box.w * 2 + box.h - along, box.y + box.h, Math.PI / 2];
    return [box.x, box.y + 2 * (box.w + box.h) - along, Math.PI];
};

const KINDS = {
    // Electricity crawling off the edges
    bolts: () => (ctx, box, power, room) => {
        const count = Math.max(8, Math.round((box.w + box.h) / 34));
        for (let i = 0; i < count; i += 1) {
            if (Math.random() < 0.3) continue;
            const [x, y, angle] = rim(box, (i + Math.random() * 0.7) / count);
            const inside = Math.random() * room * 0.3; // Start behind the edge, so no two begin on one line
            const long = room * power * (0.35 + Math.random() * 0.6) + inside;
            const wide = Math.min(11, 3 + long * 0.05);
            brush(ctx, zigzag(x - Math.cos(angle) * inside, y - Math.sin(angle) * inside, angle + jitter(0.6), long, 6, 0.12), [ACID, PINK, TEAL, LIGHT][i % 4], wide, { edge: Math.min(2.5, wide * 0.4) });
        }
    },
    // Flames licking upwards
    flames: () => (ctx, box, power, room) => {
        const tall = (box.h * 0.6 + room) * power;
        [[HOT, 1, 0], [ACID, 0.72, 0.04], [LIGHT, 0.46, 0.1]].forEach(([colour, size, inset]) => {
            flames(ctx, box.x + box.w * (inset - 0.03), box.y + box.h * 0.8, box.w * (1.06 - inset * 2), tall * size, colour, { edge: 2.5 });
        });
    },
    wings: createWings,
};

// Sparkles, crosses and loops thrown outwards
const debris = (ctx, box, age, room) => {
    for (let i = 0; i < 14; i += 1) {
        const angle = i * 2.4;
        const distance = Math.min(age * (9 + (i % 4) * 3), room * 0.72); // Whole marks, never cut off by the canvas
        const x = box.x + box.w / 2 + Math.cos(angle) * (box.w / 2 + distance);
        const y = box.y + box.h / 2 + Math.sin(angle) * (box.h / 2 + distance);
        const size = Math.min(8 + (i % 3) * 7, room * 0.18);
        const colour = [TOXIC, PINK, LIGHT, TEAL][i % 4];
        if (i % 3 === 0) sparkle(ctx, x, y, size * 1.4, colour);
        else if (i % 3 === 1) brush(ctx, spiral(x, y, size, 2, age), colour, 4, { edge: 2 });
        else {
            brush(ctx, [[x - size, y - size], [x, y], [x + size, y + size]], colour, 6, { edge: 2 });
            brush(ctx, [[x + size, y - size], [x, y], [x - size, y + size]], colour, 6, { edge: 2 });
        }
    }
};

// One frame of white light and speed lines before anything else
const impact = (ctx, box, width, height) => {
    const [x, y] = [box.x + box.w / 2, box.y + box.h * 0.45];
    for (let i = 0; i < 26; i += 1) {
        const angle = (i / 26) * 6.283 + jitter(0.08);
        const from = box.w * (0.55 + Math.random() * 0.2);
        const to = Math.max(width, height) * (0.35 + Math.random() * 0.2);
        brush(ctx, [[x + Math.cos(angle) * from, y + Math.sin(angle) * from], [x + Math.cos(angle) * (from + to) * 0.5, y + Math.sin(angle) * (from + to) * 0.5], [x + Math.cos(angle) * to, y + Math.sin(angle) * to]], i % 3 ? '#ffffff' : INK, 9, { edge: i % 3 ? 2 : 0 });
    }
};

const POP_FRAMES = 9;

// `room` is how much free space there is around the box: { x, y } in drawn pixels.
export const createBurst = (ctx, width, height, { kind, room, hold }) => {
    const box = { x: room.x, y: room.y, w: width - room.x * 2, h: height - room.y * 2 };
    const reach = Math.min(room.x, room.y);
    const paint = KINDS[kind](width, height);
    let age = 0;
    return {
        draw(frame) {
            age += 1;
            if (age > POP_FRAMES + 3 && !hold) {
                ctx.clearRect(0, 0, width, height);
                return;
            }
            if (kind !== 'wings') ctx.clearRect(0, 0, width, height); // Wings leave a trail on purpose
            const pop = age < POP_FRAMES ? Math.sin((age / POP_FRAMES) * Math.PI * 0.75) * 1.25 : 0;
            const power = Math.min(1.1, Math.max(pop, hold ? 0.55 + chaos() * 0.45 : 0));
            if (power > 0.05) paint(ctx, box, power, reach, frame, age);
            if (age < POP_FRAMES + 3) debris(ctx, box, age, reach);
            if (age <= 2 && reach > 90) impact(ctx, box, width, height);
        },
    };
};

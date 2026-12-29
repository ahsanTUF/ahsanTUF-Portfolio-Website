import { ACID, DEEP, HOT, INK, LIGHT, PINK, TEAL, TOXIC } from '../../lib/palette';

// Small looping pixel drawings, for projects without a cover image. Each entry draws one
// frame over the whole canvas. Name one in data/projects.js with `scene`.
const fillGrid = (ctx, w, h, base, dot, frame) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = dot;
    for (let y = 0; y < h; y += 4) for (let x = (y / 4 + Math.floor(frame / 3)) % 2 ? 2 : 0; x < w; x += 4) ctx.fillRect(x, y, 1, 1);
};

const disc = (ctx, cx, cy, r, colour) => {
    ctx.fillStyle = colour;
    for (let y = -r; y <= r; y += 1) {
        const half = Math.floor(Math.sqrt(r * r - y * y));
        ctx.fillRect(Math.round(cx - half), Math.round(cy + y), half * 2 + 1, 1);
    }
};

const limb = (ctx, x1, y1, x2, y2, colour) => {
    ctx.fillStyle = colour;
    const steps = Math.max(1, Math.round(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1))));
    for (let i = 0; i <= steps; i += 1) ctx.fillRect(Math.round(x1 + ((x2 - x1) * i) / steps) - 1, Math.round(y1 + ((y2 - y1) * i) / steps) - 1, 2, 2);
};

export const SCENES = {
    // Two speakers that are working very hard
    speakers(ctx, w, h, frame) {
        fillGrid(ctx, w, h, '#0c1f1c', DEEP, frame);
        for (let x = 0; x < w; x += 3) {
            const tall = Math.abs(Math.sin(frame * 0.6 + x * 0.35) * Math.sin(frame * 0.21 + x)) * h * 0.9;
            ctx.fillStyle = tall > h * 0.5 ? PINK : '#2b7a52';
            ctx.fillRect(x, h - tall, 2, tall);
        }
        const beat = frame % 6 < 2 ? 2 : 0;
        const wide = Math.floor(h * 0.42);
        [w * 0.27, w * 0.73].forEach((cx) => {
            ctx.fillStyle = INK;
            ctx.fillRect(Math.round(cx - wide / 2) - 2, 4 - beat, wide + 4, h);
            ctx.fillStyle = '#262a38';
            ctx.fillRect(Math.round(cx - wide / 2), 6 - beat, wide, h);
            disc(ctx, cx, h * 0.66, Math.round(h * 0.17) + beat, ACID);
            disc(ctx, cx, h * 0.66, Math.round(h * 0.12) + beat, INK);
            disc(ctx, cx, h * 0.66, Math.round(h * 0.05) + beat, LIGHT);
            disc(ctx, cx, h * 0.28, Math.round(h * 0.08) + beat, TEAL);
            disc(ctx, cx, h * 0.28, Math.round(h * 0.04), INK);
        });
    },

    // A skeleton walking, the way it looks inside a game engine
    walker(ctx, w, h, frame) {
        ctx.fillStyle = '#0a1420';
        ctx.fillRect(0, 0, w, h);
        const ground = Math.round(h * 0.84);
        ctx.fillStyle = '#1d4a52';
        for (let i = 0; i < 9; i += 1) ctx.fillRect(0, ground + Math.round((i * i) / 3), w, 1);
        for (let x = -(frame * 2 % 14); x < w; x += 14) ctx.fillRect(x, ground, 1, h);
        const t = frame * 0.45;
        const [cx, size] = [w / 2, h * 0.2];
        const hip = [cx, ground - size * 2 + Math.abs(Math.sin(t)) * 2];
        const neck = [cx + 1, hip[1] - size * 1.25];
        [[0, PINK], [Math.PI, TOXIC]].forEach(([phase, colour]) => {
            const swing = Math.sin(t + phase);
            const knee = [hip[0] + swing * size * 0.6 + 1, hip[1] + size * 0.85];
            const bend = Math.max(0, Math.cos(t + phase)) * size * 0.7;
            const foot = [knee[0] + swing * size * 0.4 - bend, Math.min(ground, knee[1] + size - bend * 0.4)];
            const elbow = [neck[0] - swing * size * 0.55, neck[1] + size * 0.65];
            const hand = [elbow[0] - swing * size * 0.3 + size * 0.35, elbow[1] + size * 0.45];
            limb(ctx, ...hip, ...knee, colour);
            limb(ctx, ...knee, ...foot, colour);
            limb(ctx, ...neck, ...elbow, colour);
            limb(ctx, ...elbow, ...hand, colour);
            [knee, elbow, foot, hand].forEach(([x, y]) => disc(ctx, x, y, 2, LIGHT));
        });
        limb(ctx, ...hip, ...neck, ACID);
        disc(ctx, neck[0] + 1, neck[1] - size * 0.45, Math.round(size * 0.36), ACID);
        disc(ctx, ...hip, 2, LIGHT);
    },

    // Somebody asking a computer for things
    prompt(ctx, w, h, frame) {
        fillGrid(ctx, w, h, '#17081a', '#3a1040', frame);
        ctx.fillStyle = INK;
        ctx.fillRect(6, 5, w - 12, h - 10);
        ctx.fillStyle = PINK;
        ctx.fillRect(6, 5, w - 12, 5);
        ctx.fillStyle = INK;
        ctx.fillRect(w - 12, 6, 3, 3);
        const typed = (frame * 2) % 220;
        let left = typed;
        for (let row = 0; 15 + row * 6 < h - 10; row += 1) {
            const isAnswer = row % 3 === 2;
            let x = isAnswer ? 18 : 11;
            const end = w - 18 - ((row * 37) % Math.floor(w * 0.35));
            ctx.fillStyle = isAnswer ? TOXIC : LIGHT;
            for (let word = 0; x < end && left > 0; word += 1) {
                const wide = Math.min(3 + ((row * 5 + word * 7) % 8), left);
                ctx.fillRect(x, 15 + row * 6, wide, 2);
                x += wide + 2;
                left -= wide;
            }
            if (left <= 0) {
                if (frame % 8 < 5) ctx.fillRect(x + 1, 13 + row * 6, 3, 5);
                break;
            }
        }
    },

    // A man in a squat, in space
    space(ctx, w, h, frame) {
        ctx.fillStyle = '#070414';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 46; i += 1) {
            const speed = 1 + (i % 3);
            ctx.fillStyle = [LIGHT, TEAL, PINK][i % 3];
            ctx.fillRect((i * 53 + frame * speed) % w, (i * 31) % h, speed, 1);
        }
        disc(ctx, w * 0.8, h * 0.28, Math.round(h * 0.15), HOT);
        ctx.fillStyle = LIGHT;
        ctx.fillRect(Math.round(w * 0.8 - h * 0.25), Math.round(h * 0.29), Math.round(h * 0.5), 2);
        const [x, y] = [w * 0.45, h * 0.52 + Math.sin(frame * 0.25) * 3];
        const s = h * 0.15;
        disc(ctx, x, y - s * 1.7, Math.round(s * 0.5), ACID);
        limb(ctx, x, y - s * 1.2, x, y + s * 0.4, ACID);
        [-1, 1].forEach((side) => {
            limb(ctx, x, y + s * 0.4, x + side * s * 1.4, y + s * 0.3, TOXIC);
            limb(ctx, x + side * s * 1.4, y + s * 0.3, x + side * s * 1.1, y + s * 1.7, TOXIC);
            limb(ctx, x, y - s, x + side * s * 1.1, y - s * 0.3, ACID);
            limb(ctx, x + side * s * 1.1, y - s * 0.3, x + side * s * 0.9, y + s * 0.3, ACID);
        });
    },
};

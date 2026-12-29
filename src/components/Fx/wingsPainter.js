import { chaos } from '../../lib/motion';
import { createLayer } from '../../lib/canvas';
import { brush, flames, jitter, sparkle, spiral, zigzag } from '../../lib/ink';
import { ACID, HOT, INK, LIGHT, PINK, TEAL, TOXIC } from '../../lib/palette';

// Three kinds of wings. Each hover gets the next one. They burst open past their final
// size, then flap, and every frame smears the last one outwards behind it.
const mix = (a, b, t) => a + (b - a) * t;

// Starts folded, shoots past 1 and settles
const spring = (t) => (t <= 0 ? 0 : 1 - Math.exp(-t * 0.42) * Math.cos(t * 0.85));

const feather = (ctx, angle, start, length, width, colours, scribble) => {
    ctx.save();
    ctx.rotate(angle);
    ctx.translate(start, 0);
    const w = width / 2;
    const paint = ctx.createLinearGradient(0, 0, length, 0);
    colours.forEach((colour, i) => paint.addColorStop(i / (colours.length - 1), colour));
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(length * 0.3, -w * 1.5 + jitter(2), length * 0.8, -w + jitter(2));
    ctx.quadraticCurveTo(length * 0.97, -w * 0.6, length + jitter(4), w * 0.5);
    ctx.lineTo(length * 0.86, w * 0.35);
    ctx.lineTo(length * 0.84, w * 1.05 + jitter(2));
    ctx.lineTo(length * 0.72, w * 0.5);
    ctx.quadraticCurveTo(length * 0.35, w * 1.4, 0, 0);
    ctx.closePath();
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = paint;
    ctx.fill();
    // Shine along the upper half
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.beginPath();
    ctx.moveTo(length * 0.08, -w * 0.2);
    ctx.quadraticCurveTo(length * 0.35, -w * 1.2, length * 0.78, -w * 0.75);
    ctx.quadraticCurveTo(length * 0.4, -w * 0.55, length * 0.08, -w * 0.2);
    ctx.fill();
    if (scribble) brush(ctx, zigzag(length * 0.16, w * 0.15, 0, length * 0.62, 7, 0.045), scribble, 5, { edge: 0, boil: 2.5 });
    ctx.restore();
};

const STYLES = [
    // Scribbled feathers in three layers
    (ctx, R, age, frame) => {
        const flap = Math.sin(frame * 0.62) * 0.17;
        [
            { count: 9, from: -1.42, to: 0.62, long: 1, wide: 0.15, colours: [PINK, '#9a2bff', TEAL], scribble: LIGHT },
            { count: 8, from: -1.3, to: 0.5, long: 0.7, wide: 0.14, colours: [ACID, TOXIC, TEAL], scribble: INK },
            { count: 6, from: -1.15, to: 0.38, long: 0.42, wide: 0.13, colours: ['#ffffff', LIGHT, ACID], scribble: PINK },
        ].forEach(({ count, from, to, long, wide, colours, scribble }, layer) => {
            for (let i = count - 1; i >= 0; i -= 1) {
                const open = spring(age - layer * 0.8 - i * 0.45);
                if (!open) continue;
                const t = i / (count - 1);
                // The tips arrive late, so the wing whips instead of turning like a door
                const lag = Math.sin(frame * 0.62 - t * 1.1) * 0.13;
                const angle = mix(1.5, mix(from, to, t), open) + flap * (1 - t * 0.5) + lag;
                feather(ctx, angle, R * 0.04, R * long * (1 - 0.42 * t ** 1.5) * open, R * wide, colours, i % 2 ? scribble : null);
            }
        });
    },

    // Glass butterfly
    (ctx, R, age, frame) => {
        const beat = 0.68 + 0.32 * Math.cos(frame * 0.75);
        [
            { turn: 0.5, long: 0.72, wide: 0.5, delay: 2, colours: [ACID, TOXIC, TEAL, '#ffffff'] },
            { turn: -0.62, long: 1.05, wide: 0.62, delay: 0, colours: [PINK, '#7a5cff', TEAL, '#ffffff'] },
        ].forEach(({ turn, long, wide, delay, colours }) => {
            const open = spring(age - delay);
            if (!open) return;
            const [L, W] = [R * long * open, R * wide * open];
            ctx.save();
            ctx.scale(beat, 1);
            ctx.rotate(mix(1.3, turn, open) + Math.sin(frame * 0.75) * 0.05);
            const shape = () => {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.bezierCurveTo(L * 0.2, -W * 0.75, L * 0.95, -W * 0.95, L, -W * 0.2);
                ctx.bezierCurveTo(L * 1.02, W * 0.1, L * 0.86, W * 0.12, L * 0.84, W * 0.3);
                ctx.bezierCurveTo(L * 0.7, W * 0.62, L * 0.25, W * 0.5, 0, 0);
                ctx.closePath();
            };
            const glass = ctx.createRadialGradient(0, 0, L * 0.05, L * 0.3, 0, L);
            colours.forEach((colour, i) => glass.addColorStop(i / (colours.length - 1), `${colour}${['ee', 'b0', '80', 'dd'][i]}`));
            shape();
            ctx.lineJoin = 'round';
            ctx.strokeStyle = INK;
            ctx.lineWidth = 13;
            ctx.stroke();
            ctx.fillStyle = glass;
            ctx.fill();
            ctx.strokeStyle = LIGHT;
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.save();
            shape();
            ctx.clip();
            for (let i = 0; i < 7; i += 1) {
                const a = -0.62 + i * 0.2;
                brush(ctx, [[0, 0], [L * 0.5 * Math.cos(a * 0.8), L * 0.5 * Math.sin(a * 0.8)], [L * 1.1 * Math.cos(a), L * 1.1 * Math.sin(a)]], 'rgba(255, 255, 255, 0.85)', 6, { edge: 0, boil: 2 });
            }
            [[0.72, -0.3, 0.13, HOT], [0.52, 0.12, 0.09, ACID], [0.86, -0.08, 0.06, LIGHT]].forEach(([x, y, r, colour]) => {
                ctx.fillStyle = INK;
                ctx.beginPath();
                ctx.arc(L * x, W * y, L * r, 0, 6.3);
                ctx.fill();
                ctx.fillStyle = colour;
                ctx.beginPath();
                ctx.arc(L * x, W * y, L * r * 0.68, 0, 6.3);
                ctx.fill();
                ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
                ctx.beginPath();
                ctx.ellipse(L * x - L * r * 0.2, W * y - L * r * 0.3, L * r * 0.28, L * r * 0.17, -0.5, 0, 6.3);
                ctx.fill();
            });
            const shine = ctx.createLinearGradient(0, -W, 0, 0);
            shine.addColorStop(0.1, 'rgba(255, 255, 255, 0.75)');
            shine.addColorStop(0.65, 'rgba(255, 255, 255, 0.05)');
            ctx.fillStyle = shine;
            ctx.beginPath();
            ctx.ellipse(L * 0.55, -W * 0.5, L * 0.5, W * 0.33, 0.1, 0, 6.3);
            ctx.fill();
            ctx.restore();
            ctx.restore();
        });
    },

    // Slime bat, dripping and electric
    (ctx, R, age, frame) => {
        const flap = Math.sin(frame * 0.7) * 0.24;
        const tips = [-1.25, -0.72, -0.18, 0.4].map((angle, i) => {
            const open = spring(age - i * 0.8);
            const at = mix(1.5, angle, open) + flap * (1 - i * 0.14) + Math.sin(frame * 0.7 - i * 0.7) * 0.09;
            const long = R * [1.05, 1, 0.84, 0.6][i] * open;
            return [Math.cos(at) * long, Math.sin(at) * long];
        });
        const valleys = tips.slice(1).map(([x, y], i) => [(x + tips[i][0]) * 0.36, (y + tips[i][1]) * 0.36]);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(...tips[0]);
        tips.slice(1).forEach((tip, i) => ctx.quadraticCurveTo(...valleys[i], ...tip));
        ctx.quadraticCurveTo(R * 0.12, R * 0.22, 0, 0);
        ctx.closePath();
        const gel = ctx.createLinearGradient(0, -R * 0.9, 0, R * 0.4);
        [[0, '#ffffff'], [0.18, LIGHT], [0.45, ACID], [0.75, '#3f8f2a'], [1, TOXIC]].forEach(([at, colour]) => gel.addColorStop(at, colour));
        ctx.lineJoin = 'round';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = gel;
        ctx.fill();
        ctx.save();
        ctx.clip();
        tips.slice(0, 3).forEach(([tx, ty], i) => {
            const shine = ctx.createLinearGradient(tx * 0.5, ty * 0.5 - R * 0.2, tx * 0.5, ty * 0.5 + R * 0.12);
            shine.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
            shine.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = shine;
            ctx.beginPath();
            ctx.ellipse(tx * 0.55, ty * 0.55 + R * 0.09, R * 0.3, R * 0.055, Math.atan2(ty, tx) + 0.1 * i, 0, 6.3);
            ctx.fill();
        });
        ctx.restore();
        // Hanging off the lower edges
        valleys.forEach(([vx, vy], i) => {
            for (let j = 0; j < 4; j += 1) {
                // A point on the curve between two tips
                const t = 0.2 + j * 0.2;
                const [a, b, c] = [(1 - t) ** 2, 2 * (1 - t) * t, t ** 2];
                const x = a * tips[i][0] + b * vx + c * tips[i + 1][0];
                const y = a * tips[i][1] + b * vy + c * tips[i + 1][1];
                const long = R * (0.08 + 0.13 * Math.abs(Math.sin(frame * 0.16 + i * 2 + j * 1.3)));
                brush(ctx, [[x, y - 6], [x + 1, y + long * 0.5], [x, y + long]], ACID, R * 0.035, { edge: 3, boil: 0.5 });
                ctx.fillStyle = ACID;
                ctx.beginPath();
                ctx.arc(x, y + long, R * 0.018, 0, 6.3);
                ctx.fill();
            }
        });
        tips.forEach(([x, y], i) => {
            brush(ctx, zigzag(0, 0, Math.atan2(y, x), Math.hypot(x, y) * 1.08, 8, 0.035), i % 2 ? TEAL : PINK, R * 0.035, { edge: 3, boil: 3 });
            sparkle(ctx, x, y, R * (0.05 + Math.random() * 0.05), '#ffffff');
        });
    },
];

let turn = -1;

export const createWings = (width, height) => {
    turn = (turn + 1) % STYLES.length;
    const drawWing = STYLES[turn];
    const last = createLayer(width, height);
    const lastCtx = last.getContext('2d');

    return (ctx, box, power, room, frame, age) => {
        const [x, y] = [box.x + box.w * 0.56, box.y + box.h * 0.3];
        const R = (box.w * 0.5 + box.x) * (0.86 + chaos() * 0.12);

        // Smear of the previous frame, pushed outwards in blocks
        lastCtx.globalCompositeOperation = 'copy';
        lastCtx.drawImage(ctx.canvas, 0, 0);
        ctx.clearRect(0, 0, width, height);
        ctx.globalAlpha = 0.46;
        const rows = 14;
        for (let i = 0; i < rows; i += 1) {
            const tall = Math.ceil(height / rows);
            const slip = Math.random() < 0.3 ? jitter(60) : 0;
            const grow = 1.05;
            ctx.drawImage(last, 0, i * tall, width, tall, x - x * grow + slip, y + (i * tall - y) * grow - 7, width * grow, tall * grow);
        }
        ctx.globalAlpha = 1;

        [-1, 1].forEach((side) => {
            ctx.save();
            ctx.translate(x + side * box.w * 0.1, y);
            ctx.scale(side, 1);
            drawWing(ctx, R, age, frame);
            ctx.restore();
        });

        // Halo, scribbles around the body, rockets at the feet
        const open = spring(age - 3);
        if (open) {
            const halo = Array.from({ length: 22 }, (_, i) => [x + Math.cos(i * 0.3 + frame * 0.5) * box.w * 0.38 * open, box.y - box.h * 0.0 + Math.sin(i * 0.3 + frame * 0.5) * box.w * 0.1]);
            brush(ctx, halo, LIGHT, 13, { edge: 4, boil: 2 });
        }
        for (let i = 0; i < 5; i += 1) {
            const at = frame * 0.32 + i * 1.257;
            const [sx, sy] = [x + Math.cos(at) * box.w * 0.85, box.y + box.h * 0.5 + Math.sin(at * 1.3) * box.h * 0.42];
            if (i % 2) brush(ctx, spiral(sx, sy, 22, 2, -frame * 0.6), [PINK, TEAL][i >> 1] ?? ACID, 6, { edge: 2.5 });
            else sparkle(ctx, sx, sy, 18 + Math.random() * 16, [LIGHT, '#ffffff', PINK][i >> 1]);
        }
        [[HOT, 1], [ACID, 0.68], ['#ffffff', 0.36]].forEach(([colour, size]) => {
            const long = box.w * (0.45 + size * 0.45);
            flames(ctx, box.x + box.w * 0.45 - long / 2, box.y + box.h * 1.01, long, box.h * 0.2 * power * size, colour, { tongues: 6 });
        });
    };
};

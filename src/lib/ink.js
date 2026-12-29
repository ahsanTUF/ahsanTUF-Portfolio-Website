import { INK } from './palette';

// Hand-drawn marks. Points shake a little every time, so redrawing them makes lines boil.
export const jitter = (amount) => (Math.random() - 0.5) * 2 * amount;

// A brush stroke: thin at the ends, fat in the middle, with an ink edge
export const brush = (ctx, points, colour, width, { edge = 3, boil = 1.2 } = {}) => {
    if (points.length < 2) return;
    const shaken = points.map(([x, y]) => [x + jitter(boil), y + jitter(boil)]);
    const left = [];
    const right = [];
    shaken.forEach(([x, y], i) => {
        const [ax, ay] = shaken[Math.max(0, i - 1)];
        const [bx, by] = shaken[Math.min(shaken.length - 1, i + 1)];
        const length = Math.hypot(bx - ax, by - ay) || 1;
        const half = (width / 2) * (0.25 + 0.75 * Math.sin((Math.PI * (i + 0.35)) / (shaken.length - 0.3)));
        const [nx, ny] = [(-(by - ay) / length) * half, ((bx - ax) / length) * half];
        left.push([x + nx, y + ny]);
        right.unshift([x - nx, y - ny]);
    });
    ctx.beginPath();
    [...left, ...right].forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    if (edge) {
        ctx.lineJoin = 'round';
        ctx.strokeStyle = INK;
        ctx.lineWidth = edge * 2;
        ctx.stroke();
    }
    ctx.fillStyle = colour;
    ctx.fill();
};

// A row of flames between two points on the ground, as one licking shape
export const flames = (ctx, x, y, length, height, colour, { tongues = Math.max(3, Math.round(length / 26)), edge = 3 } = {}) => {
    const step = length / tongues;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let i = 0; i < tongues; i += 1) {
        const left = x + i * step;
        const tall = height * (0.45 + Math.random() * 0.55) * (i % 2 ? 1 : 0.7);
        const tip = [left + step * (0.5 + jitter(0.7)), y - tall];
        const sway = jitter(step * 0.5);
        ctx.bezierCurveTo(left - step * 0.35 + sway, y - tall * 0.45, left + step * 0.55 + sway, y - tall * 0.6, ...tip);
        const valley = i === tongues - 1 ? 0 : height * (0.08 + Math.random() * 0.16);
        ctx.bezierCurveTo(left + step * 0.75 + sway, y - tall * 0.55, left + step * 1.35 + sway, y - tall * 0.4, left + step, y - valley);
    }
    ctx.closePath();
    if (edge) {
        ctx.lineJoin = 'round';
        ctx.strokeStyle = INK;
        ctx.lineWidth = edge * 2;
        ctx.stroke();
    }
    ctx.fillStyle = colour;
    ctx.fill();
};

export const zigzag = (x, y, angle, length, joints = 5, kick = 0.16) => Array.from({ length: joints + 1 }, (_, i) => {
    const t = i / joints;
    const side = i === 0 || i === joints ? 0 : (i % 2 ? 1 : -1) * length * kick;
    return [x + Math.cos(angle) * length * t - Math.sin(angle) * side, y + Math.sin(angle) * length * t + Math.cos(angle) * side];
});

export const spiral = (x, y, radius, turns = 2.2, start = 0) => Array.from({ length: 16 }, (_, i) => {
    const angle = start + (i / 15) * turns * 6.283;
    return [x + Math.cos(angle) * radius * (i / 15), y + Math.sin(angle) * radius * (i / 15)];
});

// The four-pointed Y2K sparkle
export const sparkle = (ctx, x, y, radius, colour) => {
    ctx.beginPath();
    for (let i = 0; i < 4; i += 1) {
        const a = (i * Math.PI) / 2;
        const b = a + Math.PI / 2;
        if (i === 0) ctx.moveTo(x + Math.cos(a) * radius, y + Math.sin(a) * radius);
        ctx.quadraticCurveTo(x, y, x + Math.cos(b) * radius, y + Math.sin(b) * radius);
    }
    ctx.closePath();
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = colour;
    ctx.fill();
};

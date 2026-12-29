// The clean frames: flat-shaded 3D shapes in a modelling viewport, drawn with plain canvas.
const TONES = ['#ff24da', '#8a1fd1', '#3b1673'];
const LIGHT = [-0.5, 0.7, 0.5];

const torus = () => {
    const [around, across] = [18, 9];
    const points = [];
    const faces = [];
    for (let i = 0; i < around; i += 1) {
        for (let j = 0; j < across; j += 1) {
            const [a, b] = [(i / around) * Math.PI * 2, (j / across) * Math.PI * 2];
            const ring = 0.95 + 0.42 * Math.cos(b);
            points.push([ring * Math.cos(a), ring * Math.sin(a), 0.42 * Math.sin(b)]);
            const [i2, j2] = [(i + 1) % around, (j + 1) % across];
            faces.push([i * across + j, i2 * across + j, i2 * across + j2, i * across + j2]);
        }
    }
    return { points, faces };
};

const cube = {
    points: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map((p) => p.map((n) => n * 0.85)),
    faces: [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [3, 0, 4, 7]],
};

const gem = {
    points: [[0, 1.4, 0], [1, 0.2, 0], [0, 0.2, 1], [-1, 0.2, 0], [0, 0.2, -1], [0, -1.3, 0]],
    faces: [[0, 2, 1], [0, 3, 2], [0, 4, 3], [0, 1, 4], [5, 1, 2], [5, 2, 3], [5, 3, 4], [5, 4, 1]],
};

const SHAPES = [torus(), cube, gem];

const rotate = ([x, y, z], a, b) => {
    const [x1, z1] = [x * Math.cos(a) + z * Math.sin(a), z * Math.cos(a) - x * Math.sin(a)];
    return [x1, y * Math.cos(b) - z1 * Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)];
};

const normalOf = ([p, q, r]) => {
    const [ux, uy, uz] = q.map((n, i) => n - p[i]);
    const [vx, vy, vz] = r.map((n, i) => n - p[i]);
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    const length = Math.hypot(...n) || 1;
    return n.map((value) => value / length);
};

const drawShape = (ctx, { points, faces }, x, y, size, a, b) => {
    const turned = points.map((p) => rotate(p, a, b));
    faces
        .map((face) => face.map((i) => turned[i]))
        .map((corners) => ({ corners, normal: normalOf(corners), depth: corners.reduce((sum, p) => sum + p[2], 0) / corners.length }))
        .filter(({ normal }) => normal[2] > 0)
        .sort((one, two) => one.depth - two.depth)
        .forEach(({ corners, normal }) => {
            const light = normal.reduce((sum, n, i) => sum + n * LIGHT[i], 0);
            ctx.fillStyle = TONES[light > 0.55 ? 0 : light > 0.1 ? 1 : 2];
            ctx.beginPath();
            corners.forEach(([px, py]) => ctx.lineTo(x + px * size, y - py * size));
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        });
};

export const drawScene = (canvas, cycle, time) => {
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    const horizon = height * 0.58;

    ctx.fillStyle = '#150b2e';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#0f4a52';
    ctx.fillRect(0, horizon, width, height - horizon);

    // Viewport grid
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#4cd0d9';
    ctx.beginPath();
    for (let i = -14; i <= 14; i += 1) {
        ctx.moveTo(width / 2 + i * width * 0.05, horizon);
        ctx.lineTo(width / 2 + i * width * 0.16, height);
    }
    for (let i = 0; i < 6; i += 1) {
        const y = horizon + (height - horizon) * (i / 6) ** 1.7;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#000';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 1.5;
    const size = height * 0.31;
    const count = Math.max(1, Math.min(3, Math.floor(width / (height * 0.9))));
    for (let i = 0; i < count; i += 1) {
        const shape = SHAPES[(i + cycle) % SHAPES.length];
        drawShape(ctx, shape, (width * (i + 0.5)) / count, height * 0.52, size, time * 1.6 + i, 0.5 + Math.sin(time + i) * 0.3);
    }
};

import { brush, jitter, sparkle, spiral, zigzag } from '../../lib/ink';
import { ACID, HOT, INK, LIGHT, PINK, TEAL } from '../../lib/palette';

const WAIT_FRAMES = 62; // Between visits
const PUFF_LIFE = 12;

// Side view facing right. 0, 0 is the ground under the back bumper, 1 is one car length.
const trace = (ctx, L, wobble, commands) => {
    const at = (x, y) => [x * L + jitter(wobble), -y * L + jitter(wobble)];
    ctx.beginPath();
    commands.forEach((c) => {
        if (c.length === 2) ctx.lineTo(...at(...c));
        else ctx.quadraticCurveTo(...at(c[0], c[1]), ...at(c[2], c[3]));
    });
};

const BODY = [[0.012, 0.075], [-0.004, 0.15], [0.02, 0.196], [0.12, 0.208], [0.25, 0.285, 0.385, 0.292], [0.5, 0.293, 0.635, 0.206], [0.83, 0.19, 0.955, 0.138], [1.005, 0.115, 1.0, 0.05], [0.93, 0.03], [0.08, 0.03]];
const GLASS = [[0.19, 0.208], [0.28, 0.266, 0.385, 0.27], [0.49, 0.27, 0.59, 0.208]];
const SHINE = [[0.02, 0.182], [0.13, 0.196], [0.63, 0.194], [0.93, 0.137], [0.6, 0.165], [0.05, 0.155]];

const drawCar = (ctx, L, frame) => {
    // Light on the ground and ahead
    const glow = ctx.createRadialGradient(L * 0.5, 0, 0, L * 0.5, 0, L * 0.62);
    glow.addColorStop(0, 'rgba(255, 36, 218, 0.75)');
    glow.addColorStop(1, 'rgba(255, 36, 218, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-L * 0.2, -L * 0.12, L * 1.4, L * 0.16);
    const beam = ctx.createLinearGradient(L, 0, L * 1.9, 0);
    beam.addColorStop(0, 'rgba(230, 255, 190, 0.7)');
    beam.addColorStop(1, 'rgba(230, 255, 190, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    [[0.96, 0.15], [1.9, 0.3], [1.9, -0.02]].forEach(([x, y]) => ctx.lineTo(x * L, -y * L));
    ctx.fill();

    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    // Spoiler
    trace(ctx, L, 1, [[-0.055, 0.285], [0.1, 0.268], [0.1, 0.246], [0.075, 0.2], [0.045, 0.2], [0.05, 0.248], [-0.055, 0.258]]);
    ctx.fillStyle = PINK;
    ctx.lineWidth = L * 0.018;
    ctx.stroke();
    ctx.fill();

    trace(ctx, L, 1, BODY);
    ctx.closePath();
    const paint = ctx.createLinearGradient(0, -L * 0.34, 0, -L * 0.05);
    [[0, LIGHT], [0.38, ACID], [0.6, '#7fa31a'], [0.62, '#cfe85a'], [1, '#2b5a2c']].forEach(([stop, colour]) => paint.addColorStop(stop, colour));
    ctx.lineWidth = L * 0.026;
    ctx.stroke();
    ctx.fillStyle = paint;
    ctx.fill();
    trace(ctx, L, 0.6, GLASS);
    ctx.closePath();
    ctx.fillStyle = '#071c26';
    ctx.lineWidth = L * 0.012;
    ctx.stroke();
    ctx.fill();
    ctx.fillStyle = 'rgba(180, 255, 250, 0.75)';
    trace(ctx, L, 0.6, [[0.27, 0.215], [0.33, 0.262], [0.4, 0.264], [0.34, 0.215]]);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    trace(ctx, L, 0.4, SHINE);
    ctx.fill();
    // Livery
    brush(ctx, zigzag(L * 0.06, -L * 0.11, 0.02, L * 0.84, 9, 0.028), PINK, L * 0.03, { edge: 1.5 });
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    [[0.88, 0.155], [0.965, 0.128], [0.98, 0.105], [0.9, 0.125]].forEach(([x, y]) => ctx.lineTo(x * L, -y * L));
    ctx.fill();
    ctx.fillStyle = HOT;
    ctx.fillRect(L * 0.002, -L * 0.172, L * 0.05, L * 0.022);

    [0.185, 0.81].forEach((x) => {
        ctx.save();
        ctx.translate(L * x, -L * 0.066);
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(0, 0, L * 0.083, 0, 6.3);
        ctx.fill();
        ctx.fillStyle = '#d8e6e8';
        ctx.beginPath();
        ctx.arc(0, 0, L * 0.061, 0, 6.3);
        ctx.fill();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(0, 0, L * 0.05, 0, 6.3);
        ctx.fill();
        ctx.rotate(frame * 1.9);
        for (let i = 0; i < 5; i += 1) {
            ctx.rotate(1.2566);
            ctx.fillStyle = TEAL;
            ctx.fillRect(-L * 0.009, 0, L * 0.018, L * 0.054);
        }
        ctx.restore();
    });
};

// Cartoon smoke, drawn by hand over a real-looking world
const drawPuff = (ctx, { x, y, size, age, colour, turn }) => {
    const life = age / PUFF_LIFE;
    const radius = size * (0.35 + Math.min(life * 2.4, 1) * 0.8) * (life > 0.65 ? 1 - (life - 0.65) * 2 : 1);
    if (radius <= 1) return;
    const bumps = 7;
    ctx.beginPath();
    for (let i = 0; i < bumps; i += 1) {
        const a = turn + (i / bumps) * 6.283;
        ctx.moveTo(x + Math.cos(a) * radius * 0.62 + radius * 0.46, y + Math.sin(a) * radius * 0.5);
        ctx.arc(x + Math.cos(a) * radius * 0.62, y + Math.sin(a) * radius * 0.5, radius * (0.4 + 0.1 * Math.sin(i * 2.3)), 0, 6.283);
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.fillStyle = colour;
    ctx.fill();
    brush(ctx, spiral(x, y, radius * 0.45, 1.6, turn + age * 0.2), INK, 4, { edge: 0 });
};

// A car that drives along the rail now and then, leaving scribbles behind it
export const createCar = (width, ground, unit) => {
    const L = 380 * unit;
    let puffs = [];
    let clock = -14;
    let direction = 1;
    let x = 0;

    return (ctx, frame) => {
        clock += 1;
        if (clock === 0) {
            direction = -direction;
            x = direction > 0 ? -L * 1.2 : width + L * 1.2;
        }
        const isDriving = clock >= 0;
        if (isDriving) {
            x += direction * 62 * unit;
            for (let i = 0; i < 2; i += 1) {
                puffs.push({ x: x - direction * (L * 0.35 + Math.random() * 30 * unit), y: ground - (12 + Math.random() * 26) * unit, size: (26 + Math.random() * 40) * unit, age: 0, turn: Math.random() * 6, colour: ['#f3fff0', '#ffd0f7', LIGHT, '#c8fbff'][Math.floor(Math.random() * 4)] });
            }
            if ((direction > 0 && x > width + L) || (direction < 0 && x < -L)) clock = -WAIT_FRAMES;
        }
        puffs.forEach((puff) => {
            puff.age += 1;
            puff.y -= 3.2 * unit;
            puff.x -= direction * 2 * unit;
        });
        puffs = puffs.filter((puff) => puff.age < PUFF_LIFE);
        puffs.forEach((puff) => drawPuff(ctx, puff));
        if (!isDriving) return;

        ctx.save();
        ctx.translate(x, ground + Math.abs(Math.sin(frame)) * 2);
        ctx.scale(direction, 1);
        ctx.rotate(-0.035);
        ctx.translate(-L / 2, 0);
        [[0.3, HOT], [0.24, ACID], [0.17, TEAL], [0.1, PINK]].forEach(([y, colour], i) => {
            brush(ctx, zigzag(-L * 0.02, -L * y, Math.PI + jitter(0.12), L * (0.5 + Math.random() * 0.6), 6, 0.07), colour, L * (0.05 - i * 0.006), { edge: 2 });
        });
        drawCar(ctx, L, frame);
        sparkle(ctx, L * 0.98, -L * 0.15, L * (0.08 + Math.random() * 0.06), '#ffffff');
        brush(ctx, zigzag(L * 0.2, -L * 0.33, -0.1 + jitter(0.1), L * 0.4, 5, 0.12), LIGHT, L * 0.022, { edge: 2 });
        ctx.restore();
    };
};

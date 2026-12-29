import { createLayer } from '../../lib/canvas';
import { createRandom, pick } from '../../lib/random';
import { ACID, INK, LIGHT, PINK, TEAL } from '../../lib/palette';

const JAPANESE = '"DotGothic16", sans-serif';
const LATIN = '"Protest Guerrilla", sans-serif';

// Things pasted on the wall. Each draws into a box of w by h starting at 0, 0.
const POSTERS = [
    // A very calm hill
    (ctx, w, h) => {
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#1b8fd6');
        sky.addColorStop(0.65, '#b9f3f4');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);
        const grass = ctx.createLinearGradient(0, h * 0.5, 0, h);
        grass.addColorStop(0, LIGHT);
        grass.addColorStop(1, '#2a8f3a');
        ctx.fillStyle = grass;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.72);
        ctx.bezierCurveTo(w * 0.3, h * 0.5, w * 0.6, h * 0.62, w, h * 0.78);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fill();
        [[0.3, 0.32, 0.17], [0.68, 0.24, 0.1], [0.62, 0.5, 0.07]].forEach(([x, y, r]) => {
            const ball = ctx.createRadialGradient(w * (x - r * 0.4), h * y - w * r * 0.5, 0, w * x, h * y, w * r);
            ball.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
            ball.addColorStop(0.35, 'rgba(255, 255, 255, 0.15)');
            ball.addColorStop(1, 'rgba(255, 255, 255, 0.75)');
            ctx.fillStyle = ball;
            ctx.beginPath();
            ctx.arc(w * x, h * y, w * r, 0, 6.3);
            ctx.fill();
        });
    },
    // One very large word
    (ctx, w, h) => {
        ctx.fillStyle = ACID;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = INK;
        ctx.font = `${w * 0.86}px ${JAPANESE}`;
        ctx.textAlign = 'center';
        ctx.fillText('遊', w / 2, h * 0.62);
        ctx.font = `${w * 0.2}px ${LATIN}`;
        ctx.fillText('ahsanTUF', w / 2, h * 0.84);
        for (let x = w * 0.12; x < w * 0.88; x += 5) ctx.fillRect(x, h * 0.89, 1 + ((x * 7) % 3), h * 0.06);
    },
    // Rays and a chrome star
    (ctx, w, h) => {
        ctx.fillStyle = PINK;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#7a0f8e';
        for (let i = 0; i < 12; i += 1) {
            ctx.beginPath();
            ctx.moveTo(w / 2, h * 0.45);
            ctx.arc(w / 2, h * 0.45, h, i * 0.5236, i * 0.5236 + 0.26);
            ctx.fill();
        }
        const chrome = ctx.createLinearGradient(0, h * 0.2, 0, h * 0.7);
        [[0, '#ffffff'], [0.45, '#8fd8e6'], [0.5, '#123'], [0.6, '#b9f3f4'], [1, '#ffffff']].forEach(([at, colour]) => chrome.addColorStop(at, colour));
        ctx.fillStyle = chrome;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i < 10; i += 1) {
            const r = w * (i % 2 ? 0.16 : 0.4);
            ctx.lineTo(w / 2 + Math.sin(i * 0.628) * r, h * 0.45 - Math.cos(i * 0.628) * r);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = `${w * 0.17}px ${JAPANESE}`;
        ctx.textAlign = 'center';
        ctx.fillText('本日中止', w / 2, h * 0.9);
    },
];

const paste = (ctx, random, draw, x, y, w, h) => {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((random() - 0.5) * 0.16);
    ctx.translate(-w / 2, -h / 2);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#ddd';
    // Torn edges
    ctx.beginPath();
    for (let i = 0; i <= 14; i += 1) ctx.lineTo((w * i) / 14, random() * 5);
    for (let i = 0; i <= 14; i += 1) ctx.lineTo(w - random() * 4, (h * i) / 14);
    const torn = h * (0.75 + random() * 0.2);
    for (let i = 0; i <= 10; i += 1) ctx.lineTo(w - (w * i) / 10, i < 5 ? h - random() * 6 : torn + random() * 12);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.clip();
    draw(ctx, w, h);
    // Creases and grime
    ctx.fillStyle = 'rgba(5, 4, 10, 0.34)';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i += 1) {
        ctx.beginPath();
        ctx.moveTo(random() * w, 0);
        ctx.lineTo(random() * w, h);
        ctx.stroke();
    }
    ctx.restore();
};

const concrete = (ctx, random, x, y, w, h, u, [from, to]) => {
    const tone = ctx.createLinearGradient(x, y, x, y + h);
    tone.addColorStop(0, from);
    tone.addColorStop(1, to);
    ctx.fillStyle = tone;
    ctx.fillRect(x, y, w, h);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    for (let i = 0; i < (w * h) / 260; i += 1) {
        ctx.fillStyle = random() < 0.5 ? 'rgba(255, 255, 255, 0.045)' : 'rgba(0, 0, 0, 0.2)';
        const size = 0.6 + random() * 2.2;
        ctx.fillRect(x + random() * w, y + random() * h, size, size);
    }
    // Water stains
    for (let i = 0; i < w / (55 * u); i += 1) {
        const sx = x + random() * w;
        const stain = ctx.createLinearGradient(0, y, 0, y + h * (0.3 + random() * 0.6));
        stain.addColorStop(0, 'rgba(0, 0, 0, 0.4)');
        stain.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = stain;
        ctx.fillRect(sx, y, (4 + random() * 26) * u, h);
    }
    // Panels and bolts
    for (let px = x + 190 * u; px < x + w; px += 190 * u) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
        ctx.fillRect(px, y, 3 * u, h);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
        ctx.fillRect(px + 3 * u, y, 1, h);
    }
    ctx.restore();
};

const pipe = (ctx, x, y, w, h, isUpright) => {
    const metal = isUpright ? ctx.createLinearGradient(x, 0, x + w, 0) : ctx.createLinearGradient(0, y, 0, y + h);
    [[0, '#071015'], [0.18, '#e9fbff'], [0.3, '#6f9aa5'], [0.52, '#17262e'], [0.72, '#3f7f7b'], [0.86, '#c9f4d8'], [1, '#04070a']].forEach(([at, colour]) => metal.addColorStop(at, colour));
    ctx.fillStyle = metal;
    ctx.fillRect(x, y, w, h);
};

// The rooftop: a low wall across the front, a pillar to lean on, and a wet floor.
export const createWall = (width, height) => {
    const random = createRandom(11);
    const u = height / 1000;
    const ledge = Math.floor(height * 0.74);
    const floor = Math.floor(height * 0.94);
    const pillar = Math.floor(width - Math.min(height * 0.46, width * 0.55));
    const canvas = createLayer(width, height);
    const ctx = canvas.getContext('2d');

    concrete(ctx, random, 0, ledge, width, floor - ledge, u, ['#2a3240', '#0f131b']);
    concrete(ctx, random, pillar, 0, width - pillar, floor, u, ['#1d2430', '#262f3a']);
    // Coloured light from the city
    [[pillar, '176, 210, 39', 0.2], [width, '255, 36, 218', 0.16]].forEach(([x, colour, strength]) => {
        const light = ctx.createRadialGradient(x, height * 0.55, 0, x, height * 0.55, (width - pillar) * 0.9);
        light.addColorStop(0, `rgba(${colour}, ${strength})`);
        light.addColorStop(1, `rgba(${colour}, 0)`);
        ctx.fillStyle = light;
        ctx.fillRect(pillar, 0, width - pillar, floor);
    });

    const wide = width - pillar;
    [[0.5, 0.42, 0.34, 1], [0.12, 0.5, 0.3, 0], [0.68, 0.62, 0.32, 2], [0.2, 0.76, 0.26, 2], [0.78, 0.12, 0.2, 0]].forEach(([x, y, w, kind]) => {
        paste(ctx, random, POSTERS[kind], pillar + wide * x, height * y, wide * w, wide * w * 1.4);
    });
    for (let x = 120 * u; x < pillar - 150 * u; x += (260 + random() * 240) * u) {
        paste(ctx, random, pick(POSTERS, random), x, ledge + (30 + random() * 40) * u, 78 * u, 110 * u);
    }

    // Shadow down the side of the pillar, then chrome
    const shade = ctx.createLinearGradient(pillar - 40 * u, 0, pillar, 0);
    shade.addColorStop(0, 'rgba(0, 0, 0, 0)');
    shade.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
    ctx.fillStyle = shade;
    ctx.fillRect(pillar - 40 * u, ledge, 40 * u, floor - ledge);
    ctx.fillStyle = INK;
    ctx.fillRect(pillar - 3, 0, 4, floor);
    pipe(ctx, pillar + 20 * u, 0, 17 * u, floor, true);
    pipe(ctx, pillar + 44 * u, 0, 8 * u, floor, true);
    for (let y = 90 * u; y < floor; y += 190 * u) pipe(ctx, pillar + 13 * u, y, 46 * u, 15 * u, false);
    pipe(ctx, 0, ledge - 15 * u, pillar - 2, 17 * u, false);
    // Tube light under the rail
    ctx.save();
    ctx.shadowColor = TEAL;
    ctx.shadowBlur = 26 * u;
    ctx.fillStyle = '#d8ffff';
    ctx.fillRect(0, floor - 9 * u, pillar - 6, 3 * u);
    ctx.fillRect(0, floor - 9 * u, pillar - 6, 3 * u);
    ctx.restore();

    // The floor is wet and repeats what stands above it, wobbling
    const drawFloor = (target, frame) => {
        const strip = Math.max(3, Math.round(5 * u));
        target.fillStyle = '#04060a';
        target.fillRect(0, floor, width, height - floor);
        target.globalAlpha = 0.5;
        for (let y = floor; y < height; y += strip) {
            const depth = y - floor;
            const wobble = Math.sin(frame * 0.35 + depth * 0.16) * (1 + depth * 0.1);
            target.drawImage(target.canvas, 0, Math.max(0, floor - strip - depth * 2.4), width, strip, wobble, y, width, strip);
        }
        target.globalAlpha = 1;
        const gloss = target.createLinearGradient(0, floor, 0, height);
        gloss.addColorStop(0, 'rgba(190, 255, 240, 0.35)');
        gloss.addColorStop(0.12, 'rgba(190, 255, 240, 0.04)');
        gloss.addColorStop(1, 'rgba(0, 0, 0, 0.65)');
        target.fillStyle = gloss;
        target.fillRect(0, floor, width, height - floor);
    };

    return { canvas, ledge, floor, pillar, unit: u, drawFloor };
};

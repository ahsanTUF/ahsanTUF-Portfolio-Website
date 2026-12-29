import { createLayer } from '../../lib/canvas';
import { textArt, tint } from '../../lib/pixelText';
import { createRandom, pick } from '../../lib/random';
import { ACID, HOT, INK, LIGHT, PINK, TEAL, TOXIC } from '../../lib/palette';

const SIGNS = ['渋谷', '音楽', '遊', '夜', '電脳', '本日中止'];
const MARGIN = 12; // Extra width on both sides, so parallax never shows an edge

const drawBlock = (ctx, random, x, top, width, height, { wall, edge, lit, chance, windows }) => {
    ctx.fillStyle = wall;
    ctx.fillRect(x, top, width, height);
    ctx.fillStyle = edge;
    ctx.fillRect(x, top, width, 1);
    ctx.fillRect(x, top, 1, height);
    for (let wy = top + 4; wy < top + height; wy += 5) {
        for (let wx = x + 3; wx < x + width - 3; wx += 4) {
            if (random() > chance) continue;
            ctx.fillStyle = pick(lit, random);
            ctx.fillRect(wx, wy, 2, 3);
            windows?.push([wx, wy]);
        }
    }
    // Roof clutter
    if (random() < 0.5) {
        ctx.fillStyle = wall;
        ctx.fillRect(x + Math.floor(width * 0.3), top - 5, Math.max(4, Math.floor(width * 0.25)), 5);
    }
    ctx.fillStyle = edge;
    ctx.fillRect(x + Math.floor(width * 0.7), top - 9, 1, 9);
};

const createScreen = (x, y, width, height, start) => {
    const shows = [
        // Equaliser
        (ctx, frame) => {
            for (let i = 0; i < width - 2; i += 3) {
                const tall = Math.abs(Math.sin(frame * 0.5 + i) * Math.sin(frame * 0.23 + i * 2.1)) * (height - 4);
                ctx.fillStyle = tall > height * 0.55 ? PINK : TOXIC;
                ctx.fillRect(x + 1 + i, y + height - 1 - tall, 2, tall);
            }
        },
        // A face that is happy to see you
        (ctx, frame) => {
            ctx.fillStyle = ACID;
            ctx.fillRect(x, y, width, height);
            ctx.fillStyle = INK;
            const [cx, cy] = [x + Math.floor(width / 2), y + Math.floor(height / 2)];
            const tall = frame % 20 < 2 ? 1 : 5;
            ctx.fillRect(cx - 7, cy - 5, 3, tall);
            ctx.fillRect(cx + 4, cy - 5, 3, tall);
            for (let i = -8; i <= 8; i += 1) ctx.fillRect(cx + i, cy + 7 - Math.round((i * i) / 14), 1, 2);
        },
        // No signal
        (ctx) => {
            for (let i = 0; i < 60; i += 1) {
                ctx.fillStyle = pick([INK, '#ffffff', TEAL, PINK, INK]);
                ctx.fillRect(x + Math.random() * (width - 5), y + Math.floor(Math.random() * height), 5, 1);
            }
        },
    ];
    return (ctx, frame) => {
        ctx.fillStyle = INK;
        ctx.fillRect(x - 2, y - 2, width + 4, height + 4);
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, width, height);
        ctx.clip();
        const time = frame + start;
        const isSwitching = time % 60 < 5;
        shows[isSwitching ? 2 : Math.floor(time / 60) % 2](ctx, frame);
        ctx.restore();
    };
};

export const createCity = (width, height, horizon) => {
    const random = createRandom(23);
    const full = width + MARGIN * 2;
    const far = createLayer(full, height);
    const near = createLayer(full, height);
    const windows = [];
    const lamps = [];
    const signs = [];
    const screens = [];

    const farCtx = far.getContext('2d');
    for (let x = -5; x < full;) {
        const wide = 14 + Math.floor(random() * 22);
        const tall = height * (0.2 + random() * 0.26);
        drawBlock(farCtx, random, x, Math.floor(horizon - tall), wide, tall, { wall: '#0b2326', edge: '#17413a', lit: ['#3d6b34', '#255a52'], chance: 0.32 });
        x += wide - 1;
    }

    const nearCtx = near.getContext('2d');
    let index = 0;
    for (let x = -8; x < full;) {
        const wide = 30 + Math.floor(random() * 34);
        const tall = height * (index % 2 ? 0.16 + random() * 0.18 : 0.36 + random() * 0.22);
        const top = Math.floor(horizon - tall);
        drawBlock(nearCtx, random, x, top, wide, tall, { wall: '#060a12', edge: '#1f3b46', lit: ['#8aa524', '#2f8d93', '#b9c95a', '#7c1d63'], chance: 0.36, windows });
        lamps.push([x + Math.floor(wide * 0.7), top - 10]);
        if (index % 4 === 0) {
            const text = [...SIGNS[(index / 2) % SIGNS.length]];
            signs.push({ x: x + wide - 8, y: top + 8, text, colour: [PINK, TOXIC, HOT, TEAL][(index / 2) % 4], broken: random() < 0.5 });
        } else if (index % 4 === 2) {
            screens.push(createScreen(x + 5, top + 8, wide - 12, 24, index * 17));
        }
        x += wide + 1;
        index += 1;
    }

    signs.forEach((sign) => {
        const size = 15;
        const lit = createLayer(size + 4, sign.text.length * size + 4);
        const ctx = lit.getContext('2d');
        ctx.fillStyle = INK;
        ctx.fillRect(0, 0, lit.width, lit.height);
        ctx.strokeStyle = sign.colour;
        ctx.strokeRect(0.5, 0.5, lit.width - 1, lit.height - 1);
        const letters = createLayer(lit.width, lit.height);
        sign.text.forEach((glyph, i) => {
            letters.getContext('2d').drawImage(textArt(glyph, size + 8, size + 8, { font: '"DotGothic16", sans-serif', fill: LIGHT }), -2, 2 + i * size - 4);
        });
        ctx.drawImage(letters, 0, 0);
        sign.lit = lit;
        sign.dark = createLayer(lit.width, lit.height);
        const darkCtx = sign.dark.getContext('2d');
        darkCtx.fillStyle = INK;
        darkCtx.fillRect(0, 0, lit.width, lit.height);
        darkCtx.drawImage(tint(letters, '#33303d'), 0, 0);
    });

    const TRAIN_EVERY = 190;
    const track = Math.floor(horizon - height * 0.1);
    const drawTrain = (ctx, frame) => {
        ctx.fillStyle = '#0d1a24';
        ctx.fillRect(0, track + 11, width, 3);
        for (let x = 10; x < width; x += 46) ctx.fillRect(x, track + 14, 5, height);
        const head = width - ((frame + 120) % TRAIN_EVERY) * 9;
        for (let car = 0; car < 5; car += 1) {
            const x = head + car * 62;
            if (x > width || x < -62) continue;
            ctx.fillStyle = '#1b3b3a';
            ctx.fillRect(x, track, 60, 11);
            ctx.fillStyle = ACID;
            ctx.fillRect(x, track + 8, 60, 2);
            ctx.fillStyle = LIGHT;
            for (let i = 4; i < 56; i += 9) ctx.fillRect(x + i, track + 2, 6, 4);
        }
    };

    const flicker = new Set();
    const draw = (ctx, frame, shiftX, shiftY) => {
        ctx.drawImage(far, Math.round(shiftX * 0.4) - MARGIN, Math.round(-shiftY * 0.4));
        drawTrain(ctx, frame);
        ctx.save();
        ctx.translate(Math.round(shiftX) - MARGIN, Math.round(-shiftY));
        ctx.drawImage(near, 0, 0);

        // A few people keep turning their lights off
        if (frame % 5 === 0 && windows.length) {
            if (flicker.size > windows.length * 0.18) flicker.delete(flicker.values().next().value);
            flicker.add(pick(windows));
        }
        ctx.fillStyle = '#0a121c';
        flicker.forEach(([x, y]) => ctx.fillRect(x, y, 2, 3));
        if (frame % 14 < 7) {
            ctx.fillStyle = HOT;
            lamps.forEach(([x, y]) => ctx.fillRect(x, y, 1, 2));
        }
        screens.forEach((screen) => screen(ctx, frame));
        signs.forEach((sign) => {
            const isLit = !sign.broken || Math.sin(frame * 0.9) + Math.sin(frame * 0.37) > -0.6;
            if (isLit) {
                ctx.globalAlpha = 0.14;
                ctx.fillStyle = sign.colour;
                ctx.fillRect(sign.x - 4, sign.y - 4, sign.lit.width + 8, sign.lit.height + 8);
                ctx.globalAlpha = 1;
            }
            ctx.drawImage(isLit ? sign.lit : sign.dark, sign.x, sign.y);
        });
        ctx.restore();
    };

    return { draw };
};

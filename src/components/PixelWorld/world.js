import { chaos, pointer } from '../../lib/motion';
import { createLayer } from '../../lib/canvas';
import { createGel } from '../../lib/gel';
import { createFits, tear } from '../../lib/glitch';
import { ACID } from '../../lib/palette';
import { createDrips, spotsAlong } from '../Fx/drips';
import { createAero } from './aero';
import { createCar } from './car';
import { createCity } from './city';
import { createSky } from './sky';
import { createSpray } from './spray';
import { createWall } from './wall';

const CITY_WIDTH = 480; // How many pixels the pixel city is made of, on a wide screen
const RAIN = 90;

const createRain = (width, height) => {
    const drops = Array.from({ length: Math.round((RAIN * width) / 480) }, () => ({ x: Math.random() * width, y: Math.random() * height, speed: 9 + Math.random() * 9 }));
    return (ctx) => {
        ctx.fillStyle = 'rgba(150, 226, 210, 0.45)';
        drops.forEach((drop) => {
            drop.y += drop.speed;
            drop.x -= drop.speed * 0.18;
            if (drop.y > height) {
                drop.y = -10;
                drop.x = Math.random() * width * 1.2;
            }
            ctx.fillRect(Math.round(drop.x), Math.round(drop.y), 1, Math.round(drop.speed * 0.55));
        });
    };
};

// Where graffiti goes: along the low wall, and one big piece on the pillar.
const createSpots = (width, height, { ledge, floor, pillar, unit }) => {
    const top = ledge + 34 * unit;
    const tall = floor - top - 18 * unit;
    const count = Math.max(1, Math.floor(pillar / (400 * unit)));
    const wide = pillar / count;
    const spots = Array.from({ length: count }, (_, i) => ({ x: Math.round(i * wide + 24 * unit), y: Math.round(top), w: Math.round(wide - 48 * unit), h: Math.round(tall) }));
    spots.push({ x: Math.round(pillar + 72 * unit), y: Math.round(height * 0.15), w: Math.round(width - pillar - 90 * unit), h: Math.round(height * 0.25) });
    return spots;
};

// Two canvases: the sky with the pixel city in it, drawn by a shader, and in front of it
// the painted rooftop. Without WebGL the city is drawn straight onto the front one.
export const createWorld = (ctx, width, height, scale, { skyCanvas }) => {
    const wall = createWall(width, height);
    const { unit, ledge, floor, pillar } = wall;

    const chunk = Math.max(1, width / Math.max(200, Math.min(CITY_WIDTH, (width * scale) / 2)));
    const cityLayer = createLayer(width / chunk, height / chunk);
    const cityCtx = cityLayer.getContext('2d');
    const horizon = Math.floor(ledge / chunk) + 6;
    const city = createCity(cityLayer.width, cityLayer.height, horizon);
    const rain = createRain(cityLayer.width, cityLayer.height);

    const spray = createSpray(width, height, createSpots(width, height, wall), unit);
    const car = createCar(width, ledge - 13 * unit, unit);

    const slimeHeight = Math.round(floor - ledge + 20 * unit);
    const goo = createLayer(pillar, slimeHeight);
    const gooCtx = goo.getContext('2d');
    const wet = createLayer(pillar, slimeHeight);
    const wetCtx = wet.getContext('2d');
    const gel = createGel(goo.width, goo.height, { unit });
    const drips = createDrips(spotsAlong(pillar, slimeHeight * 0.5, { gap: 74 * unit, size: 15 * unit, seed: 5, y: 9 * unit }), { seed: 5 });

    const fits = createFits(60);
    let aero = null;
    let sky = null;
    let shiftX = 0;
    const fallBack = () => {
        aero = null;
        sky ??= createSky(cityLayer.width, cityLayer.height, horizon);
        skyCanvas.style.visibility = 'hidden';
    };
    const isSkyReady = () => {
        try {
            return Boolean(aero?.isReady());
        } catch {
            fallBack();
            return false;
        }
    };
    try {
        aero = createAero(skyCanvas, width, height, { horizon: 1 - ledge / height, onLost: fallBack });
        skyCanvas.style.visibility = '';
    } catch {
        fallBack();
    }

    return {
        spray: spray.spray,
        splat: spray.splat,
        draw(frame) {
            const amount = fits();
            const target = pointer.x < 0 ? 0 : (0.5 - pointer.x / window.innerWidth) * 16;
            shiftX += (target - shiftX) * 0.2;
            const shiftY = Math.min(window.scrollY / 50, cityLayer.height * 0.12);

            ctx.clearRect(0, 0, width, height);
            cityCtx.clearRect(0, 0, cityLayer.width, cityLayer.height);
            if (sky) cityCtx.drawImage(sky, 0, 0);
            city.draw(cityCtx, frame, shiftX, shiftY);
            rain(cityCtx);
            if (isSkyReady()) {
                aero.draw(cityLayer, frame / 12, amount, pointer.x < 0 ? [0.5, 0.5] : [pointer.x / window.innerWidth, 1 - pointer.y / window.innerHeight]);
            } else {
                ctx.imageSmoothingEnabled = false;
                ctx.drawImage(cityLayer, 0, 0, width, height);
                ctx.imageSmoothingEnabled = true;
            }

            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, pillar, floor);
            ctx.clip();
            car(ctx, frame);
            ctx.restore();
            ctx.drawImage(wall.canvas, 0, 0);
            spray.draw(ctx);

            drips.step(slimeHeight, () => chaos() * 0.4);
            gooCtx.clearRect(0, 0, goo.width, goo.height);
            gooCtx.fillStyle = ACID;
            gooCtx.beginPath();
            gooCtx.moveTo(0, -20);
            for (let x = 0; x <= pillar + 14; x += 14) gooCtx.lineTo(x, (11 + Math.sin(x * 0.02 + frame * 0.1) * 4 + Math.sin(x * 0.007 - frame * 0.06) * 4) * unit);
            gooCtx.lineTo(pillar + 14, -20);
            gooCtx.fill();
            drips.draw(gooCtx, ACID);
            gel.render(wetCtx, { goo, mosh: 0.16 + amount * 0.6 });
            ctx.drawImage(wet, 0, ledge - 13 * unit);

            wall.drawFloor(ctx, frame);
            if (amount > 0.5) tear(ctx, width, height, amount * 0.5, { reach: 60 * unit, blocks: false });
        },
        destroy() {
            gel.destroy();
            aero?.destroy();
        },
    };
};

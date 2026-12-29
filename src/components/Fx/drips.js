import { createRandom } from '../../lib/random';

// Slime strands as smooth shapes. Each one stretches until it can't hold on, lets a drop
// go and snaps back. Shapes come out flat; lib/gel.js makes them look wet.
const strandPath = (ctx, x, y, length, radius) => {
    const neck = radius * Math.max(0.42, 0.85 - (length / radius) * 0.025);
    const bulb = radius * 1.12;
    const end = y + length;
    const root = Math.min(radius * 2.8, radius + length);
    const top = Math.min(length * 0.35, radius * 3);
    ctx.moveTo(x - root, y);
    ctx.bezierCurveTo(x - neck * 1.1, y + 1, x - neck, y + top * 0.6, x - neck, y + Math.max(top, length * 0.6));
    ctx.bezierCurveTo(x - neck, end - bulb * 1.6, x - bulb, end - bulb, x - bulb, end - bulb * 0.2);
    ctx.arc(x, end - bulb * 0.2, bulb, Math.PI, 0, true);
    ctx.bezierCurveTo(x + bulb, end - bulb, x + neck, end - bulb * 1.6, x + neck, y + Math.max(top, length * 0.6));
    ctx.bezierCurveTo(x + neck, y + top * 0.6, x + neck * 1.1, y + 1, x + root, y);
};

// spots: [{ x, y, radius, reach }], where each strand hangs and how far it may go
export const createDrips = (spots, { seed = 1 } = {}) => {
    const random = createRandom(seed);
    const strands = spots.map((spot) => ({
        ...spot,
        length: spot.reach * random() * 0.8,
        speed: 0,
        goal: spot.reach * (0.3 + random() * 0.7),
        drops: [],
    }));

    return {
        // pull(x, y) is 0 or more: how strongly something tugs there
        step(floor, pull = () => 0) {
            strands.forEach((strand) => {
                const goal = strand.goal * (1 + pull(strand.x, strand.y));
                const isSnapping = strand.length > goal;
                strand.speed = strand.speed * 0.72 + (goal - strand.length) * (isSnapping ? 0.3 : 0.03);
                strand.length = Math.max(strand.radius * 0.6, strand.length + strand.speed);
                if (!isSnapping && goal - strand.length < strand.reach * 0.07) {
                    if (random() < 0.12) {
                        strand.drops.push({ y: strand.y + strand.length, speed: 1, size: strand.radius * (0.55 + random() * 0.4) });
                        strand.goal = strand.reach * (0.15 + random() * 0.3);
                    }
                } else if (strand.speed ** 2 < 0.05) strand.goal = strand.reach * (0.45 + random() * 0.55);
                strand.drops.forEach((drop) => {
                    drop.speed += strand.radius * 0.18;
                    drop.y += drop.speed;
                });
                strand.drops = strand.drops.filter((drop) => drop.y < floor);
            });
        },
        draw(ctx, colour) {
            ctx.fillStyle = colour;
            ctx.beginPath();
            strands.forEach(({ x, y, length, radius, drops }) => {
                strandPath(ctx, x, y, length, radius);
                drops.forEach((drop) => {
                    const long = drop.size * (1 + Math.min(drop.speed / 14, 1.1));
                    ctx.moveTo(x + drop.size, drop.y);
                    ctx.ellipse(x, drop.y, drop.size, long, 0, 0, 6.284);
                });
            });
            ctx.fill('nonzero');
        },
    };
};

// Strands spread along a horizontal edge
export const spotsAlong = (width, reach, { gap = 46, size = 9, seed = 1, y = 0 } = {}) => {
    const random = createRandom(seed + 40);
    const spots = [];
    for (let x = random() * gap; x < width; x += gap * (0.45 + random() * 1.1)) {
        const big = random();
        spots.push({ x, y, radius: size * (0.4 + big * 0.9), reach: reach * (0.12 + random() ** 1.6 * 0.88) });
    }
    return spots;
};

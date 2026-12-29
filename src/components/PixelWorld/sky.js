import { createLayer } from '../../lib/canvas';

// The night, from the top down to the glow over the city
const RAMP = ['#05040a', '#070d14', '#08191f', '#0c2b2e', '#134436', '#2f6334', '#6b8a2c'];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

export const createSky = (width, height, horizon) => {
    const canvas = createLayer(width, height);
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(canvas.width, canvas.height);
    const colours = RAMP.map(toRgb);
    const moon = { x: width * 0.7, y: height * 0.25, r: height * 0.12 };

    for (let y = 0; y < canvas.height; y += 1) {
        for (let x = 0; x < canvas.width; x += 1) {
            const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
            const distance = Math.hypot(x - moon.x, y - moon.y);
            const glow = Math.max(0, 1 - distance / (moon.r * 3)) * 1.6;
            const depth = Math.min(1, y / horizon) ** 1.7 * (RAMP.length - 1) + glow;
            const step = Math.min(RAMP.length - 1, Math.floor(depth) + (depth % 1 > threshold ? 1 : 0));
            let colour = colours[step];
            if (distance < moon.r) {
                // Lit from the upper left
                const light = 0.95 - Math.hypot(x - moon.x + moon.r * 0.4, y - moon.y + moon.r * 0.4) / (moon.r * 1.9);
                colour = light > threshold * 0.6 ? [221, 240, 122] : light > threshold * 0.35 ? [176, 210, 39] : [96, 128, 38];
            }
            const i = (y * canvas.width + x) * 4;
            [image.data[i], image.data[i + 1], image.data[i + 2]] = colour;
            image.data[i + 3] = 255;
        }
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
};

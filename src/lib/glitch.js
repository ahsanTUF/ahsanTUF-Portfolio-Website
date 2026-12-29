import { chaos } from './motion';
import { ACID, PINK, TEAL } from './palette';
import { pick } from './random';

// How badly something should glitch right now: chaos, plus a fit of its own now and then.
export const createFits = (every = 34) => {
    let left = 0;
    let wait = Math.random() * every;
    return () => {
        if (left > 0) left -= 1;
        else if ((wait -= 1) < 0) {
            left = 2 + Math.floor(Math.random() * 4);
            wait = every * (0.5 + Math.random());
        }
        return Math.max(chaos(), left > 0 ? 0.45 + Math.random() * 0.35 : 0);
    };
};

// Tears a finished drawing into sideways slices and drops corrupted blocks on it
export const tear = (ctx, width, height, amount, { reach = 18, blocks = true } = {}) => {
    if (amount < 0.12) return;
    const { canvas } = ctx;
    for (let i = 0; i < 2 + amount * 7; i += 1) {
        const y = Math.floor(Math.random() * height);
        const tall = Math.min(1 + Math.floor(Math.random() * height * 0.12), height - y);
        const shift = Math.round((Math.random() - 0.5) * 2 * amount * reach);
        if (!shift || !tall) continue;
        ctx.globalCompositeOperation = 'copy';
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, y, width, tall);
        ctx.clip();
        ctx.drawImage(canvas, 0, y, width, tall, shift, y, width, tall);
        ctx.restore();
        ctx.globalCompositeOperation = 'source-over';
    }
    if (!blocks || amount < 0.4) return;
    for (let i = 0; i < amount * 6; i += 1) {
        ctx.fillStyle = pick([ACID, PINK, TEAL]);
        ctx.fillRect(Math.floor(Math.random() * width), Math.floor(Math.random() * height), 2 + Math.floor(Math.random() * width * 0.08), 1 + Math.floor(Math.random() * 3));
    }
};

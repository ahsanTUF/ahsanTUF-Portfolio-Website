import { onTick, prefersStill } from './motion';

const RESIZE_SETTLE_MS = 150;
const STILL_FRAMES = 90; // How far to run a drawing before freezing it for reduced motion

// `isRead`: the pixels will be read back, so keep them where that is quick
export const createLayer = (width, height, isRead = false) => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));
    if (isRead) canvas.getContext('2d', { willReadFrequently: true });
    return canvas;
};

// Runs an animated drawing on a canvas.
//
//   scale   screen pixels per drawn pixel, or a function returning it. 1 is sharp, 3 is chunky
//   create  (ctx, width, height, scale) => ({ draw(frame), destroy() })
//
// It draws only while the canvas is on screen, rebuilds after a resize has settled, and
// draws a single frame for people who prefer reduced motion. Returns a cleanup function.
export const mountCanvas = (canvas, { scale, create }) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};

    const isStill = prefersStill();
    let painter = null;
    let stopTicking = null;
    let isVisible = false;
    let timer;

    const run = () => {
        const shouldTick = isVisible && painter && !isStill;
        if (shouldTick && !stopTicking) stopTicking = onTick(canvas, (frame) => painter.draw(frame));
        if (!shouldTick && stopTicking) {
            stopTicking();
            stopTicking = null;
        }
    };

    const build = () => {
        const size = typeof scale === 'function' ? scale() : scale;
        const width = Math.ceil(canvas.clientWidth / size);
        const height = Math.ceil(canvas.clientHeight / size);
        if (!width || !height || (painter && canvas.width === width && canvas.height === height)) return;
        painter?.destroy?.();
        canvas.width = width;
        canvas.height = height;
        painter = create(ctx, width, height, size);
        for (let i = 0; i <= (isStill ? STILL_FRAMES : 0); i += 1) painter.draw(i);
        run();
    };

    const seen = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        run();
    }, { rootMargin: '40px' });
    const resized = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(build, painter ? RESIZE_SETTLE_MS : 0);
    });
    seen.observe(canvas);
    resized.observe(canvas);

    return () => {
        clearTimeout(timer);
        seen.disconnect();
        resized.disconnect();
        stopTicking?.();
        stopTicking = null;
        painter?.destroy?.();
        painter = null;
    };
};

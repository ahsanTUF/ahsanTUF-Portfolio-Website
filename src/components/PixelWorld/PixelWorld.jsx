import React, { useEffect, useRef } from 'react';
import styles from './PixelWorld.module.scss';
import { mountCanvas } from '../../lib/canvas';
import { prefersStill } from '../../lib/motion';
import { NEON } from '../../lib/palette';
import { createWorld } from './world';
import { GRAFFITI_FONTS } from './graffiti';

const FONT_PATIENCE_MS = 2500;
const JAPANESE = ['16px "DotGothic16"', '渋谷音楽遊夜電脳本日中止'];

// Spraying starts only on bare background, never on something to read or press
const OFF_LIMITS = 'a, button, input, textarea, label, p, h1, h2, h3, nav, header, dialog, [data-solid]';

// Large screens are drawn a little softer to keep this cheap
const MAX_WIDTH = 1600;
const drawScale = () => Math.max(1, window.innerWidth / MAX_WIDTH);

// The rooftop behind the whole site. Hold the mouse on it to spray paint.
const PixelWorld = () => {
    const ref = useRef(null);
    const skyRef = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        let world = null;
        let unmount = null;
        let isDisposed = false;
        let last = null;
        let colour = 0;

        const start = () => {
            if (isDisposed || unmount) return;
            unmount = mountCanvas(canvas, {
                scale: drawScale,
                create: (...args) => {
                    world = createWorld(...args, { skyCanvas: skyRef.current });
                    return world;
                },
            });
        };
        const fonts = [...GRAFFITI_FONTS.map((font) => document.fonts.load(font)), document.fonts.load(...JAPANESE)];
        const timer = setTimeout(start, FONT_PATIENCE_MS);
        Promise.allSettled(fonts).then(start);

        const toPixel = (e) => ({
            x: (e.clientX / canvas.clientWidth) * canvas.width,
            y: (e.clientY / canvas.clientHeight) * canvas.height,
        });
        const isBare = (e) => world && !e.target.closest?.(OFF_LIMITS);

        const handleDown = (e) => {
            if (e.button !== 0 || !isBare(e)) return;
            e.preventDefault(); // No text selection while painting
            document.activeElement?.blur?.();
            colour = (colour + 1) % NEON.length;
            last = toPixel(e);
            world.splat(last.x, last.y, NEON[colour]);
        };
        const handleMove = (e) => {
            if (!last) return;
            if (!(e.buttons & 1)) {
                last = null; // The button was let go outside the window
                return;
            }
            const now = toPixel(e);
            world.spray(last, now, NEON[colour]);
            last = now;
        };
        const handleUp = () => {
            last = null;
        };

        // Touch screens send one mousedown per tap, so a tap leaves a splat and scrolling is untouched
        if (!prefersStill()) {
            window.addEventListener('mousedown', handleDown);
            window.addEventListener('mousemove', handleMove, { passive: true });
            window.addEventListener('mouseup', handleUp);
        }

        return () => {
            isDisposed = true;
            clearTimeout(timer);
            unmount?.();
            window.removeEventListener('mousedown', handleDown);
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('mouseup', handleUp);
        };
    }, []);

    return (
        <>
            <canvas ref={skyRef} className={styles.world} aria-hidden="true" />
            <canvas ref={ref} className={styles.world} aria-hidden="true" />
            <div className={styles.vignette} />
        </>
    );
};

export default PixelWorld;

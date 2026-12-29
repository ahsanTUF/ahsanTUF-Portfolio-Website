import React, { useEffect, useRef } from 'react';
import styles from './Fx.module.scss';
import { createLayer, mountCanvas } from '../../lib/canvas';
import { createGel } from '../../lib/gel';
import { createFits } from '../../lib/glitch';
import { chaos, pointer } from '../../lib/motion';
import { ACID } from '../../lib/palette';
import { createDrips, spotsAlong } from './drips';

const SCALE = 1.25;
const GRAB_DISTANCE = 170; // Screen pixels within which slime reaches for the pointer

// Datamoshed slime along the top edge of the nearest positioned parent.
//   reach   height of the area it may hang into, in screen pixels
const Slime = ({ reach = 90, seed = 1, colour = ACID, className = '' }) => {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        return mountCanvas(canvas, {
            scale: SCALE,
            create: (ctx, width, height) => {
                const goo = createLayer(width, height);
                const gooCtx = goo.getContext('2d');
                const gel = createGel(width, height, { unit: 1 / SCALE });
                const band = 9 / SCALE;
                const drips = createDrips(spotsAlong(width, height * 0.62, { y: band - 1, seed, gap: 52 / SCALE, size: 10 / SCALE }), { seed });
                const fits = createFits(50);
                return {
                    draw(frame) {
                        const box = canvas.getBoundingClientRect();
                        const isNear = pointer.y > box.top - GRAB_DISTANCE && pointer.y < box.bottom + GRAB_DISTANCE;
                        drips.step(height * 1.2, (x) => {
                            const gap = Math.abs(box.left + x * SCALE - pointer.x);
                            return chaos() * 0.3 + (isNear && gap < GRAB_DISTANCE ? (1 - gap / GRAB_DISTANCE) * 0.6 : 0);
                        });
                        gooCtx.clearRect(0, 0, width, height);
                        gooCtx.fillStyle = colour;
                        gooCtx.beginPath();
                        gooCtx.moveTo(0, -20);
                        for (let x = 0; x <= width + 12; x += 12) gooCtx.lineTo(x, band + Math.sin(x * 0.03 + frame * 0.12) * 2 + Math.sin(x * 0.011 - frame * 0.05) * 2);
                        gooCtx.lineTo(width + 12, -20);
                        gooCtx.fill();
                        drips.draw(gooCtx, colour);
                        gel.render(ctx, { goo, mosh: 0.13 + fits() * 0.6 });
                    },
                    destroy: gel.destroy,
                };
            },
        });
    }, [seed, colour]);

    return <canvas ref={ref} className={`${styles.slime} ${className}`} style={{ height: reach }} aria-hidden="true" />;
};

export default Slime;

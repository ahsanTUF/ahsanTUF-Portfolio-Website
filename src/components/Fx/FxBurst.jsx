import React, { useEffect, useRef } from 'react';
import styles from './Fx.module.scss';
import { mountCanvas } from '../../lib/canvas';
import { createBurst } from './burstPainter';

const SCALE = 1.25;

// A hand-drawn explosion around the nearest positioned parent. Mount it to set it off.
//   kind         'bolts', 'flames' or 'wings'
//   room, roomY  how far it reaches outside the parent, in screen pixels
//   hold         keep going after the first pop, until unmounted
const FxBurst = ({ kind = 'bolts', room = 60, roomY = room, hold = false }) => {
    const ref = useRef(null);

    useEffect(() => mountCanvas(ref.current, {
        scale: SCALE,
        create: (ctx, width, height) => createBurst(ctx, width, height, { kind, room: { x: room / SCALE, y: roomY / SCALE }, hold }),
    }), [kind, room, roomY, hold]);

    return (
        <canvas
            ref={ref}
            className={styles.burst}
            style={{ left: -room, top: -roomY, width: `calc(100% + ${room * 2}px)`, height: `calc(100% + ${roomY * 2}px)` }}
            aria-hidden="true"
        />
    );
};

export default FxBurst;

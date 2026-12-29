import React, { useEffect, useRef } from 'react';
import styles from './Cursor.module.scss';

const PRESSABLE = 'a, button, input, textarea, label';

// A ring instead of the arrow. It writes straight to the element, so moving the mouse
// never re-renders anything.
const Cursor = () => {
    const ref = useRef(null);

    useEffect(() => {
        const { style, dataset } = ref.current;
        const move = (e) => {
            style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            // Projects open above everything, so the normal cursor takes over there
            dataset.shown = !e.target.closest?.('dialog, iframe');
            dataset.over = Boolean(e.target.closest?.(PRESSABLE));
        };
        const down = () => { dataset.down = true; };
        const up = () => { dataset.down = false; };
        const leave = () => { dataset.shown = false; };

        document.addEventListener('mousemove', move, { passive: true });
        document.addEventListener('mousedown', down);
        document.addEventListener('mouseup', up);
        document.documentElement.addEventListener('mouseleave', leave);
        return () => {
            document.removeEventListener('mousemove', move);
            document.removeEventListener('mousedown', down);
            document.removeEventListener('mouseup', up);
            document.documentElement.removeEventListener('mouseleave', leave);
        };
    }, []);

    return <div ref={ref} className={styles.cursor} data-cursor aria-hidden="true" />;
};

export default Cursor;

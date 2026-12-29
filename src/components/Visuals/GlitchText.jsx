import React, { useEffect, useRef } from 'react';
import styles from './GlitchText.module.scss';
import { mountCanvas } from '../../lib/canvas';
import { createGlitchText } from './glitchTextPainter';

// Sharp on every screen, up to twice the normal density
const drawScale = () => 1 / Math.min(window.devicePixelRatio || 1, 2);

// Text that glitches and drips. The real text stays in the page for reading aloud,
// searching and selecting, and shows as normal lettering if the canvas can't run.
//   slime   'acid' or 'pink'
const GlitchText = ({ text, as: Tag = 'span', className = '', slime = 'acid' }) => {
    const textRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        const element = textRef.current;
        const canvas = canvasRef.current;
        let unmount = () => {};
        let isDisposed = false;

        const start = () => {
            if (isDisposed) return;
            unmount = mountCanvas(canvas, {
                scale: drawScale,
                create: (ctx, width, height, scale) => {
                    element.classList.remove(styles.replaced); // Read the real colours
                    const painter = createGlitchText(ctx, width, height, scale, { element, canvas, slime });
                    element.classList.add(styles.replaced);
                    return painter;
                },
            });
        };
        const { fontSize, fontFamily } = getComputedStyle(element);
        document.fonts.load(`${fontSize} ${fontFamily}`, text).then(start, start);

        return () => {
            isDisposed = true;
            unmount();
            element.classList.remove(styles.replaced);
        };
    }, [text, slime]);

    return (
        <Tag className={`${styles.heading} ${className}`}>
            <span ref={textRef}>{text}</span>
            <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        </Tag>
    );
};

export default GlitchText;

import React, { useEffect, useRef, useState } from 'react';
import styles from './CustomCursor.module.scss';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const cursorInnerRef = useRef(null);

    const [hidden, setHidden] = useState(false);
    const [clicked, setClicked] = useState(false);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        const onMouseMove = (e) => {
            if (cursorRef.current) {
                // Direct 1:1 mapping
                cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            }
        };

        const onMouseDown = () => setClicked(true);
        const onMouseUp = () => setClicked(false);
        const onMouseLeave = () => setHidden(true);
        const onMouseEnter = () => setHidden(false);

        const onMouseOver = (e) => {
            const target = e.target;
            // STRICT targeting: Links, Buttons, Inputs.
            // ROBUST CSS MODULE targeting: Check for 'mainTitle', 'sectionTitle', 'card', 'socialLinks' in the CLASS STRING of potential parents.
            // using closest() with attribute substring matcher.

            // STRICT targeting: Links, Buttons, Inputs.
            // ROBUST CSS MODULE targeting: Check for 'mainTitle', 'sectionTitle', 'card', 'socialLinks' in the CLASS STRING of potential parents.
            // We also check if the parent has the class, covering the case where the target is inside a wrapper.

            const isInteractive = target.closest('a, button, input, textarea, .interactive, [class*="mainTitle"], [class*="sectionTitle"], [class*="card"], [class*="socialLinks"]');
            setHovered(!!isInteractive);
        };

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mousedown", onMouseDown);
        document.addEventListener("mouseup", onMouseUp);
        document.addEventListener("mouseleave", onMouseLeave);
        document.addEventListener("mouseenter", onMouseEnter);
        document.addEventListener('mouseover', onMouseOver);

        return () => {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mousedown", onMouseDown);
            document.removeEventListener("mouseup", onMouseUp);
            document.removeEventListener("mouseleave", onMouseLeave);
            document.removeEventListener("mouseenter", onMouseEnter);
            document.removeEventListener('mouseover', onMouseOver);
        };
    }, []);

    // Mobile check
    if (typeof navigator !== 'undefined' && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        return null;
    }

    return (
        <div
            ref={cursorRef}
            className={`${styles.cursor} ${hidden ? styles.hidden : ''} ${clicked ? styles.clicked : ''} ${hovered ? styles.hovered : ''}`}
        >
            {/* CLEANER HTML: No crosshair divs */}
            <div ref={cursorInnerRef} className={styles.cursorInner}></div>
        </div>
    );
};

export default CustomCursor;

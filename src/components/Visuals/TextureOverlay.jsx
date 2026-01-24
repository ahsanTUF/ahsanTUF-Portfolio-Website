import React, { useEffect } from 'react';
import styles from './TextureOverlay.module.scss';

const TextureOverlay = () => {
    useEffect(() => {
        let lastX = 0;
        let lastY = 0;
        let lastTime = 0;
        let skew = 3; // Default skew/glitch amount
        let requestRef;
        let timeout;

        // Smoothly interpolate back to base value
        const lerp = (start, end, factor) => start + (end - start) * factor;

        const loop = () => {
            // Constantly decay the skew back to 3px
            if (skew > 3.1) {
                skew = lerp(skew, 3, 0.1);
                document.body.style.setProperty('--glitch-amount', `${skew}px`);
                requestRef = requestAnimationFrame(loop);
            } else if (skew !== 3) {
                skew = 3;
                document.body.style.setProperty('--glitch-amount', `3px`);
            }
        };

        const handleMotion = (e) => {
            const now = Date.now();

            if (lastTime > 0) {
                const dt = now - lastTime;
                if (dt > 0) { // Avoid division by zero
                    const dx = e.clientX - lastX;
                    const dy = e.clientY - lastY;
                    const velocity = Math.sqrt(dx * dx + dy * dy) / dt;

                    // Target skew based on velocity
                    const targetSkew = Math.min(Math.max(3, velocity * 15), 15); // Min 3, Max 15

                    if (targetSkew > skew) {
                        skew = targetSkew;
                        document.body.style.setProperty('--glitch-amount', `${skew}px`);
                        // Restart loop if it stopped
                        cancelAnimationFrame(requestRef);
                        requestRef = requestAnimationFrame(loop);
                    }
                }
            }

            lastX = e.clientX;
            lastY = e.clientY;
            lastTime = now;
        };

        const handleScroll = () => {
            skew = 10; // Jump to high skew on scroll
            document.body.style.setProperty('--glitch-amount', `${skew}px`);
            cancelAnimationFrame(requestRef);
            requestRef = requestAnimationFrame(loop);
        };

        window.addEventListener('mousemove', handleMotion, { passive: true });
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('mousemove', handleMotion);
            window.removeEventListener('scroll', handleScroll);
            cancelAnimationFrame(requestRef);
        };
    }, []);

    return (
        <>
            <div className={styles.texture}></div>
            <div className={styles.noise}></div>
            <div className={styles.vignette}></div>
        </>
    );
};

export default TextureOverlay;

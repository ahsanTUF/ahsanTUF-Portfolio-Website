import React, { useEffect } from 'react';
import styles from './TextureOverlay.module.scss';

const GLITCH_STEPS = [3, 6, 10, 15]; // Ghost offset in px, from calm to violent
const DECAY_MS = 90; // Time spent on each step while calming down

const TextureOverlay = () => {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        // Movement makes headings glitch harder. The strength moves in steps and is written
        // only to headings on screen, and only when the step changes. Writing it to <body>
        // every frame restyles the whole page.
        const visible = new Set();
        let step = 0;
        let decayTimer;
        let last = null;

        const apply = () => visible.forEach((el) => el.style.setProperty('--glitch-amount', `${GLITCH_STEPS[step]}px`));

        const decay = () => {
            step -= 1;
            apply();
            if (step > 0) decayTimer = setTimeout(decay, DECAY_MS);
        };

        const raiseTo = (next) => {
            if (next === 0 || next < step) return;
            if (next > step) {
                step = next;
                apply();
            }
            clearTimeout(decayTimer);
            decayTimer = setTimeout(decay, DECAY_MS);
        };

        const handleMotion = (e) => {
            const now = performance.now();
            if (last && now > last.time) {
                const speed = Math.hypot(e.clientX - last.x, e.clientY - last.y) / (now - last.time);
                raiseTo(speed > 0.8 ? 3 : speed > 0.5 ? 2 : speed > 0.3 ? 1 : 0);
            }
            last = { x: e.clientX, y: e.clientY, time: now };
        };

        const handleScroll = () => raiseTo(2);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(({ target, isIntersecting }) => {
                target.classList.toggle('glitch-idle', !isIntersecting);
                if (isIntersecting) visible.add(target);
                else visible.delete(target);
            });
            apply();
        });
        const headings = document.querySelectorAll('.glitch-text');
        headings.forEach((el) => observer.observe(el));

        window.addEventListener('mousemove', handleMotion, { passive: true });
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('mousemove', handleMotion);
            window.removeEventListener('scroll', handleScroll);
            clearTimeout(decayTimer);
            observer.disconnect();
            headings.forEach((el) => el.classList.remove('glitch-idle'));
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

import React, { useEffect, useRef, useState } from 'react';
import styles from './DatamoshPanel.module.scss';
import Slime from '../Fx/Slime';
import HypeText from '../Visuals/HypeText';
import Tape from '../Visuals/Tape';

const RESIZE_SETTLE_MS = 150;

// "Work in progress" panel: a corrupted 3D render drowning in slime.
// The effect is loaded only when the panel is close, runs only while it is on screen,
// and falls back to a still CSS version if WebGL is missing or fails.
const DatamoshPanel = () => {
    const panelRef = useRef(null);
    const canvasRef = useRef(null);
    const [isLive, setIsLive] = useState(false);

    useEffect(() => {
        const panel = panelRef.current;
        const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let engine = null;
        let isLoading = false;
        let isVisible = false;
        let isDisposed = false;
        let resizeTimer;

        const run = () => {
            if (!engine) return;
            if (isStill) engine.renderStill();
            else if (isVisible) engine.start();
            else engine.stop();
        };

        const load = async () => {
            isLoading = true;
            try {
                const { createDatamosh } = await import('./engine');
                if (isDisposed) return;
                engine = createDatamosh(canvasRef.current, { onLost: () => setIsLive(false) });
                engine.resize();
                run();
                setIsLive(true);
            } catch {
                // The CSS version underneath stays visible
            }
        };

        const nearby = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !isLoading) load();
        }, { rootMargin: '400px' });

        const visible = new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (!isStill) run();
        });

        // Wait for the menu slide to finish instead of rebuilding on every frame of it
        const resized = new ResizeObserver(() => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                if (!engine) return;
                engine.resize();
                run();
            }, RESIZE_SETTLE_MS);
        });

        const handlePointer = (e) => {
            if (!engine || isStill) return;
            const box = panel.getBoundingClientRect();
            engine.push((e.clientX - box.left) / box.width, 1 - (e.clientY - box.top) / box.height);
        };
        const handleLeave = () => engine?.release();

        nearby.observe(panel);
        visible.observe(panel);
        resized.observe(panel);
        panel.addEventListener('pointermove', handlePointer, { passive: true });
        panel.addEventListener('pointerleave', handleLeave);

        return () => {
            isDisposed = true;
            clearTimeout(resizeTimer);
            nearby.disconnect();
            visible.disconnect();
            resized.disconnect();
            panel.removeEventListener('pointermove', handlePointer);
            panel.removeEventListener('pointerleave', handleLeave);
            engine?.destroy();
        };
    }, []);

    return (
        <div ref={panelRef} className={styles.panel}>
            <canvas ref={canvasRef} className={`${styles.canvas} ${isLive ? styles.live : ''}`} aria-hidden="true" />
            <Slime reach={230} seed={3} />
            <div className={styles.message}>
                <HypeText>WORK IN PROGRESS</HypeText>
                <Tape>I am still making the 3D ones, so for now there is slime</Tape>
            </div>
        </div>
    );
};

export default DatamoshPanel;

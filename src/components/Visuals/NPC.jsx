import React, { useEffect, useRef } from 'react';
import styles from './NPC.module.scss';

const FRAME_COUNT = 18;
const FPS = 12;
const BASE_PATH = '/assets/images/NPC-Idle-12FPS-Spritesheet/ahsanTUF_NPC_Spritesheet_idle';

const NPC = () => {
    const imgRef = useRef(null);
    const shadowRef = useRef(null);
    const frameRef = useRef(0);
    const lastTimeRef = useRef(0);
    const animationFrameId = useRef(null);

    useEffect(() => {
        // Hold the first frame for visitors who asked for less motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        // Preload images to prevent flickering
        const images = [];
        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            img.src = `${BASE_PATH} (${i}).png`;
            images.push(img);
        }

        const animate = (time) => {
            if (lastTimeRef.current === 0) lastTimeRef.current = time;

            const delta = time - lastTimeRef.current;
            const interval = 1000 / FPS;

            if (delta > interval) {
                // Advance frame
                frameRef.current = (frameRef.current % FRAME_COUNT) + 1;

                if (imgRef.current) {
                    imgRef.current.src = `${BASE_PATH} (${frameRef.current}).png`;
                }
                if (shadowRef.current) {
                    shadowRef.current.src = `${BASE_PATH} (${frameRef.current}).png`;
                }

                // Adjust lastTime to account for drift, but don't spiral if tab was inactive
                lastTimeRef.current = time - (delta % interval);
            }

            animationFrameId.current = requestAnimationFrame(animate);
        };

        animationFrameId.current = requestAnimationFrame(animate);

        return () => {
            if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        };
    }, []);

    return (
        <>
            {/* God Ray / Light Beam (Outside container to avoid filter context) */}
            <div className={styles.lightBeam} />

            <div className={styles.npcContainer}>
                {/* Main Character */}
                <img
                    ref={imgRef}
                    src={`${BASE_PATH} (1).png`}
                    alt="Cartoon of ahsanTUF in sunglasses, leaning against the wall"
                    className={styles.npcSprite}
                />
                {/* Floor Shadow (Duplicated for Distortion) */}
                <img
                    ref={shadowRef}
                    src={`${BASE_PATH} (1).png`}
                    alt=""
                    className={styles.npcShadow}
                />
            </div>
        </>
    );
};

export default NPC;

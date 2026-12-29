import React, { useEffect, useRef } from 'react';
import styles from './ProjectCard.module.scss';
import { createLayer, mountCanvas } from '../../lib/canvas';
import { createGel } from '../../lib/gel';
import { createFits, tear } from '../../lib/glitch';
import { prefersStill } from '../../lib/motion';
import { SCENES } from './pixelScenes';

const SCALE = 1.25;
const SCENE_SCALE = 3; // These drawings are pixel art
const MOSH_FRAMES = 16;

const drawFitted = (ctx, image, width, height) => {
    const zoom = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const [w, h] = [image.naturalWidth * zoom, image.naturalHeight * zoom];
    ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
};

const createSceneCover = (ctx, width, height, scene) => {
    const fits = createFits(45);
    return {
        draw(frame) {
            SCENES[scene](ctx, width, height, frame);
            tear(ctx, width, height, fits());
        },
    };
};

// The picture falls apart when the pointer arrives, and now and then by itself. In between
// the canvas is empty and the real image shows through.
const createMoshCover = (ctx, width, height, image, isActive) => {
    const picture = createLayer(width, height);
    drawFitted(picture.getContext('2d'), image, width, height);
    const goo = createLayer(width, height);
    const gel = createGel(width, height, { unit: 1.4 / SCALE });
    const fits = createFits(110);
    let wasActive = false;
    let left = 0;
    return {
        draw() {
            if (isActive() && !wasActive) left = MOSH_FRAMES;
            else if (!left && fits() > 0.4) left = MOSH_FRAMES / 2;
            wasActive = isActive();
            if (!left) return;
            left -= 1;
            gel.render(ctx, { goo, content: picture, mosh: Math.min(0.94, (left / MOSH_FRAMES) * 1.5) });
            if (!left) ctx.clearRect(0, 0, width, height);
        },
        destroy: gel.destroy,
    };
};

const ProjectCover = ({ cover, scene, isActive }) => {
    const canvasRef = useRef(null);
    const imageRef = useRef(null);
    const isActiveRef = useRef(isActive);

    useEffect(() => {
        isActiveRef.current = isActive;
    }, [isActive]);

    useEffect(() => {
        const image = imageRef.current;
        if (image && prefersStill()) return undefined; // Just the picture
        let unmount = () => {};

        const start = () => {
            unmount();
            unmount = mountCanvas(canvasRef.current, {
                scale: scene ? SCENE_SCALE : SCALE,
                create: (ctx, width, height) => (scene
                    ? createSceneCover(ctx, width, height, scene)
                    : createMoshCover(ctx, width, height, image, () => isActiveRef.current)),
            });
        };

        if (!image || (image.complete && image.naturalWidth)) start();
        else image.addEventListener('load', start);
        return () => {
            image?.removeEventListener('load', start);
            unmount();
        };
    }, [cover, scene]);

    return (
        <>
            {cover && <img ref={imageRef} src={cover} alt="" loading="lazy" decoding="async" />}
            <canvas ref={canvasRef} className={`${styles.effect} ${scene ? styles.pixels : ''}`} aria-hidden="true" />
        </>
    );
};

export default ProjectCover;

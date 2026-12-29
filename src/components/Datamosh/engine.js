import { createFeedback, createProgram, createTexture, openGL, upload } from '../../lib/gl';
import { DISPLAY, FEEDBACK } from './shaders';
import { drawScene } from './scene';

// Datamoshing removes a video's clean frames and keeps only its motion, so old pixels get
// dragged around by movement that isn't theirs. This does the same: a clean 3D render plays
// briefly, then each frame is built only by moving blocks of the previous one.
const FPS = 12; // Animated on twos
const PIXEL = 3; // Screen pixels per video pixel
const MAX_WIDTH = 1280;
const CLEAN_FRAMES = 14; // Frames of the clean render before it breaks
const CYCLE_FRAMES = 84; // 7 seconds from one clean render to the next
const STILL_FRAMES = 46; // How far into the mess the still version goes
const MAX_PUSH = 10; // Limit on how far one pointer move drags pixels

// Throws if WebGL is unavailable or would run in slow software mode.
export const createDatamosh = (canvas, { onLost }) => {
    const gl = openGL(canvas);
    const runFeedback = createProgram(gl, FEEDBACK);
    const runDisplay = createProgram(gl, DISPLAY);
    const scene = document.createElement('canvas');
    const sceneTexture = createTexture(gl);
    const video = createFeedback(gl);

    let frame = 0;
    let request = 0;
    let lastTime = 0;
    let isLost = false;
    const pointer = { x: 0.5, y: 0.5, dx: 0, dy: 0, isOver: false };

    const step = () => {
        const { width, height } = scene;
        const age = frame % CYCLE_FRAMES;
        const isClean = age < CLEAN_FRAMES;
        const time = frame / FPS;

        if (isClean) {
            drawScene(scene, Math.floor(frame / CYCLE_FRAMES), time);
            upload(gl, sceneTexture, scene);
        }

        runFeedback(video.next.buffer, width, height, {
            previous: { unit: 0, texture: video.last.texture },
            clean: { unit: 1, texture: sceneTexture },
            size: [width, height],
            time,
            refresh: isClean ? 1 : 0,
            flow: Math.min((age - CLEAN_FRAMES) / 18, 1),
            pointer: [pointer.x, pointer.y],
            push: [pointer.dx, pointer.dy],
        });
        video.swap();

        pointer.dx *= 0.6;
        pointer.dy *= 0.6;
        frame += 1;
    };

    const draw = () => runDisplay(null, canvas.width, canvas.height, {
        video: { unit: 0, texture: video.last.texture },
        size: [canvas.width, canvas.height],
    });

    const loop = (now) => {
        request = requestAnimationFrame(loop);
        if (now - lastTime < 1000 / FPS - 2) return;
        lastTime = now;
        step();
        draw();
    };

    const stop = () => {
        cancelAnimationFrame(request);
        request = 0;
    };

    const handleLost = (e) => {
        e.preventDefault();
        isLost = true;
        stop();
        onLost();
    };
    canvas.addEventListener('webglcontextlost', handleLost);

    return {
        start() {
            if (!request && !isLost) request = requestAnimationFrame(loop);
        },
        stop,
        renderStill() {
            if (isLost) return;
            frame = 0;
            for (let i = 0; i < STILL_FRAMES; i += 1) step();
            draw();
        },
        resize() {
            const scale = Math.min(1, MAX_WIDTH / (canvas.clientWidth || 1));
            const width = Math.max(PIXEL * 16, Math.round(canvas.clientWidth * scale));
            const height = Math.max(PIXEL * 16, Math.round(canvas.clientHeight * scale));
            if (isLost || (canvas.width === width && canvas.height === height)) return;
            canvas.width = width;
            canvas.height = height;
            scene.width = Math.ceil(width / PIXEL);
            scene.height = Math.ceil(height / PIXEL);
            video.resize(scene.width, scene.height);
            // The buffers are empty now, so begin a new cycle and never show a blank panel
            frame = Math.ceil(frame / CYCLE_FRAMES) * CYCLE_FRAMES;
            step();
            draw();
        },
        push(x, y) {
            const limit = (value) => Math.max(-MAX_PUSH, Math.min(MAX_PUSH, value));
            if (pointer.isOver) {
                pointer.dx = limit(pointer.dx + (x - pointer.x) * scene.width);
                pointer.dy = limit(pointer.dy + (y - pointer.y) * scene.height);
            }
            pointer.x = x;
            pointer.y = y;
            pointer.isOver = true;
        },
        release() {
            pointer.isOver = false;
        },
        destroy() {
            stop();
            canvas.removeEventListener('webglcontextlost', handleLost);
            if (isLost) return;
            video.destroy();
            gl.deleteTexture(sceneTexture);
            runFeedback.destroy();
            runDisplay.destroy();
        },
    };
};

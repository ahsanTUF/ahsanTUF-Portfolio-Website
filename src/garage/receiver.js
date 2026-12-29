// Runs inside each preview: puts on whatever look the Garage sends, and reports back how
// smoothly the page runs.
import { setLook } from '../look/store';
import { toShortcut } from './shortcuts';

const send = (message) => window.parent.postMessage(message, window.location.origin);

window.addEventListener('message', ({ source, origin, data }) => {
    if (source !== window.parent || origin !== window.location.origin) return;
    if (data.look) setLook(data.look);
    if (data.goTo) document.getElementById(data.goTo)?.scrollIntoView();
});

// Undo, redo and save also work while a preview has the keyboard
window.addEventListener('keydown', (e) => {
    const shortcut = toShortcut(e);
    if (!shortcut) return;
    e.preventDefault();
    send({ shortcut });
});

// Phones don't have a scroll bar that takes up space
document.documentElement.style.scrollbarWidth = 'none';

let frames = 0;
let slowest = 0;
let last = performance.now();
let start = last;
const tick = (now) => {
    frames += 1;
    slowest = Math.max(slowest, now - last);
    last = now;
    if (now - start >= 1000) {
        send({ fps: Math.round((frames * 1000) / (now - start)), slowest: Math.round(slowest) });
        frames = 0;
        slowest = 0;
        start = now;
    }
    requestAnimationFrame(tick);
};
requestAnimationFrame(tick);

send({ ready: true });

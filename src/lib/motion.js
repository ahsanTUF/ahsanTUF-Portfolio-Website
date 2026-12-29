// One clock and one mood for every canvas on the site.
//
// Everything is drawn 12 times a second, and the clock runs only while something is
// subscribed. Drawings take turns: when one frame has used up its time the rest wait for
// the next, so many canvases at once don't make scrolling stutter.
// Chaos goes from 0 to 1. Fast mouse movement, scrolling and clicking raise it, and it
// drains by itself. Effects read it to decide how badly to misbehave.
const INTERVAL_MS = 1000 / 12 - 2;
const FRAME_BUDGET_MS = 4;
const CHAOS_DRAIN = 0.86;

const subscribers = new Set();
let request = 0;
let drainAt = 0;
let level = 0;
let pausedUntil = 0;

export const pointer = { x: -999, y: -999 };
export const chaos = () => level;
export const addChaos = (amount) => {
    level = Math.min(1, Math.max(level, amount));
};

// Pause Protocol: hold every canvas still while something heavy moves the layout
export const pauseMotion = (ms) => {
    pausedUntil = performance.now() + ms;
};

// While a dialog is open only the canvases inside it move, so a video gets the graphics
// card to itself. Pass null to let everything move again.
let focused = null;
export const focusMotion = (element) => {
    focused = element;
};

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lastMove = 0;
const handleMove = (e) => {
    const now = performance.now();
    const speed = Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) / Math.max(now - lastMove, 1);
    if (lastMove && now - lastMove < 100) addChaos(Math.min(speed / 5, 1));
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    lastMove = now;
};
const handleScroll = () => addChaos(0.55);
const handleDown = () => addChaos(0.9);

const loop = (now) => {
    request = requestAnimationFrame(loop);
    if (now < pausedUntil) return;
    if (now >= drainAt) {
        drainAt = now + INTERVAL_MS;
        level = level < 0.02 ? 0 : level * CHAOS_DRAIN;
    }
    // Longest waiting first
    const due = [...subscribers].filter((entry) => now >= entry.due && (!focused || focused.contains(entry.canvas))).sort((a, b) => a.due - b.due);
    for (const entry of due) {
        entry.due = now + INTERVAL_MS;
        entry.frame += 1;
        entry.draw(entry.frame);
        if (performance.now() - now > FRAME_BUDGET_MS) break;
    }
};

const wake = () => {
    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    request = requestAnimationFrame(loop);
};

const sleep = () => {
    window.removeEventListener('pointermove', handleMove);
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('pointerdown', handleDown);
    cancelAnimationFrame(request);
    request = 0;
};

// Returns a function that unsubscribes.
export const onTick = (canvas, draw) => {
    const entry = { canvas, draw, due: 0, frame: 0 };
    subscribers.add(entry);
    if (!request) wake();
    return () => {
        subscribers.delete(entry);
        if (!subscribers.size && request) sleep();
    };
};

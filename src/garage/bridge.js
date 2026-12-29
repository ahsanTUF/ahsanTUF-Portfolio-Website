import { REPLY, REQUEST } from './messages';

// Asks the development server to do something (see server.js) and waits for its answer
const waiting = new Map();
let lastId = 0;

import.meta.hot?.on(REPLY, ({ id, result, error }) => {
    const { resolve, reject } = waiting.get(id) ?? {};
    waiting.delete(id);
    if (error) reject?.(new Error(error));
    else resolve?.(result);
});

// The connection can already be open when this file loads, and then there is no event
const connected = new Promise((resolve) => {
    import.meta.hot?.on('vite:ws:connect', resolve);
    setTimeout(resolve, 1500);
});

export const ask = (type, data) => new Promise((resolve, reject) => {
    lastId += 1;
    const id = lastId;
    waiting.set(id, { resolve, reject });
    connected.then(() => import.meta.hot?.send(REQUEST, { id, type, data }));
    setTimeout(() => {
        if (waiting.delete(id)) reject(new Error('The development server is not answering. Is it still running?'));
    }, 5000);
});

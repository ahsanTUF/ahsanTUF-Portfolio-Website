import { useSyncExternalStore } from 'react';
import { isLayerOn, resolveLook, toStyleSheet } from './look';
import rawLook from './look.json';
import { COMPACT_QUERY } from './screen';

// The look the page is wearing right now. Colours and sizes reach the page as CSS variables,
// so dragging a slider re-renders nothing. Components only hear about layers and sections.
const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());
const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

const compact = window.matchMedia(COMPACT_QUERY);
compact.addEventListener('change', notify);

const sheet = document.createElement('style');
sheet.id = 'look';
document.head.append(sheet);

let look;

export const setLook = (raw) => {
    look = resolveLook(raw);
    sheet.textContent = toStyleSheet(look);
    notify();
};

setLook(rawLook);

export const useLayer = (id) => useSyncExternalStore(subscribe, () => isLayerOn(look.layers[id], compact.matches));

// As text, because React compares the result with the last one
const sectionsKey = () => JSON.stringify({ order: look.order, hidden: look.hidden });
export const useSectionSettings = () => useSyncExternalStore(subscribe, sectionsKey);

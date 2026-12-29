import { LAYERS, PLACES, SETTINGS } from './schema.js';
import { COMPACT_QUERY } from './screen.js';

// A look file holds only what differs from the defaults:
//   { version, values: { id: value }, phone: { id: value }, layers: { id: place },
//     sections: { order: [id], hidden: [id] } }

const isColour = (value) => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const read = (setting, value, fallback) => {
    if (setting.type === 'colour') return isColour(value) ? value.toLowerCase() : fallback;
    return Number.isFinite(value) ? clamp(value, setting.min, setting.max) : fallback;
};

const names = (value) => (Array.isArray(value) ? [...new Set(value.filter((id) => typeof id === 'string'))] : []);

// What a phone uses when the file has no value of its own for it
const phoneDefault = (setting, main) => setting.phone ?? main;

// Turns whatever is in a look file into a complete, safe look. Wrong or missing values fall
// back to their defaults, unknown ones are ignored.
export const resolveLook = (raw) => {
    const values = {};
    const phone = {};
    const layers = {};
    SETTINGS.forEach((setting) => {
        const { id } = setting;
        values[id] = read(setting, raw?.values?.[id], setting.value);
        phone[id] = read(setting, raw?.phone?.[id], phoneDefault(setting, values[id]));
    });
    LAYERS.forEach(({ id }) => {
        const place = raw?.layers?.[id];
        layers[id] = PLACES.includes(place) ? place : PLACES[0];
    });
    return { values, phone, layers, order: names(raw?.sections?.order), hidden: names(raw?.sections?.hidden) };
};

// The same look with everything that equals its default left out, always in the same order.
// This is what gets saved, so two equal looks are also equal files.
export const tidyLook = (raw) => {
    const look = resolveLook(raw);
    const changed = (list) => Object.fromEntries(list.filter(([, value, usual]) => value !== usual).map(([id, value]) => [id, value]));
    return {
        version: 1,
        values: changed(SETTINGS.map((setting) => [setting.id, look.values[setting.id], setting.value])),
        phone: changed(SETTINGS.map((setting) => [setting.id, look.phone[setting.id], phoneDefault(setting, look.values[setting.id])])),
        layers: changed(LAYERS.map(({ id }) => [id, look.layers[id], PLACES[0]])),
        sections: { order: look.order, hidden: look.hidden },
    };
};

export const isLayerOn = (place, isCompact) => place === 'everywhere' || place === (isCompact ? 'phone' : 'computer');

const toVariables = (values, layers, isCompact) => [
    ...SETTINGS.map(({ id, unit = '' }) => `--${id}:${values[id]}${unit};`),
    // 1 or 0, for space that is only needed while the layer is there
    ...LAYERS.map(({ id }) => `--${id}-on:${isLayerOn(layers[id], isCompact) ? 1 : 0};`),
].join('');

export const toStyleSheet = ({ values, phone, layers }) => (
    `:root{${toVariables(values, layers, false)}}@media ${COMPACT_QUERY}{:root{${toVariables(phone, layers, true)}}}`
);

// Sections in the order the look asks for. Ones it doesn't mention stay in, at the end, so
// a new section can never go missing.
export const arrange = (sections, { order, hidden }) => {
    const place = (id) => (order.includes(id) ? order.indexOf(id) : order.length);
    return sections.filter(({ id }) => !hidden.includes(id)).sort((a, b) => place(a.id) - place(b.id));
};

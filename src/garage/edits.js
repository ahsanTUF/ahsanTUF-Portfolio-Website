// Every change the Garage can make to a look. Each takes a look and returns a new, tidy one,
// so nothing is ever changed in place and undo only has to remember the old ones.
import { LAYERS } from '../look/schema.js';
import { resolveLook, tidyLook } from '../look/look.js';

export const NEW_LOOK = tidyLook({});

// `screen` is 'values' for computers or 'phone'
export const setValue = (look, screen, id, value) => tidyLook({ ...look, [screen]: { ...look[screen], [id]: value } });

export const resetValue = (look, screen, id) => {
    const values = { ...look[screen] };
    delete values[id];
    return tidyLook({ ...look, [screen]: values });
};

export const isChanged = (look, screen, id) => Object.hasOwn(look[screen], id);

export const placeLayer = (look, id, place) => tidyLook({ ...look, layers: { ...look.layers, [id]: place } });

// Only this layer on. For looking, never saved.
export const soloLayer = (look, solo) => (solo
    ? { ...look, layers: Object.fromEntries(LAYERS.map(({ id }) => [id, id === solo ? resolveLook(look).layers[id] : 'off'])) }
    : look);

const withSections = (look, change) => tidyLook({ ...look, sections: { ...look.sections, ...change } });

export const toggleSection = (look, id) => {
    const { hidden } = look.sections;
    return withSections(look, { hidden: hidden.includes(id) ? hidden.filter((other) => other !== id) : [...hidden, id] });
};

// `ids` is every section in its current order; `id` ends up at position `to`
export const moveSection = (look, ids, id, to) => {
    if (!ids.includes(id) || to < 0 || to >= ids.length) return look;
    const order = ids.filter((other) => other !== id);
    order.splice(to, 0, id);
    return withSections(look, { order });
};

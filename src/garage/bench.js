// The two looks being worked on, A and B, and everything done to them so far.
//   state  { looks: { a, b }, slot, past: [looks and slot], future: [...] }
import { tidyLook } from '../look/look.js';

const LIMIT = 200;

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const now = ({ looks, slot }) => ({ looks, slot });

export const createBench = (look, other = look) => ({ looks: { a: tidyLook(look), b: tidyLook(other) }, slot: 'a', past: [], future: [] });

export const currentLook = ({ looks, slot }) => looks[slot];

const change = (bench, looks) => (same(looks, bench.looks) ? bench : {
    looks, slot: bench.slot, past: [...bench.past, now(bench)].slice(-LIMIT), future: [],
});

export const actions = {
    // `look` or a function that makes the new look out of the current one
    edit: (bench, { edit }) => {
        const look = currentLook(bench);
        return change(bench, { ...bench.looks, [bench.slot]: typeof edit === 'function' ? edit(look) : tidyLook(edit) });
    },
    // Looking at the other one is not a change, so it isn't something to undo
    show: (bench, { slot }) => ({ ...bench, slot }),
    copy: (bench) => {
        const look = currentLook(bench);
        return change(bench, { a: look, b: look });
    },
    undo: (bench) => (bench.past.length === 0 ? bench : {
        ...bench.past.at(-1), past: bench.past.slice(0, -1), future: [now(bench), ...bench.future],
    }),
    redo: (bench) => (bench.future.length === 0 ? bench : {
        ...bench.future[0], past: [...bench.past, now(bench)], future: bench.future.slice(1),
    }),
};

export const reduce = (bench, action) => actions[action.type](bench, action);

// Unsaved work survives a reload. `saved` is look.json as it was when the draft was made.
import { actions, createBench } from './bench.js';

const KEY = 'garage-draft';

export const storeDraft = (storage, bench, saved) => {
    try {
        storage.setItem(KEY, JSON.stringify({ looks: bench.looks, slot: bench.slot, saved }));
    } catch {
        // No storage or no room: only the safety net is gone
    }
};

export const openDraft = (storage, saved) => {
    let draft = null;
    try {
        draft = JSON.parse(storage.getItem(KEY));
    } catch {
        // Unreadable: start from the file
    }
    if (!draft?.looks) return { bench: createBench(saved) };

    const mine = createBench(draft.looks.a, draft.looks.b);
    const slot = draft.slot === 'b' ? 'b' : 'a';
    if (JSON.stringify(draft.saved) === JSON.stringify(saved)) return { bench: actions.show(mine, { slot }) };

    // Somebody changed the file in the meantime. Nothing gets thrown away: the file is A,
    // the draft is B.
    const unsaved = mine.looks[slot];
    if (JSON.stringify(unsaved) === JSON.stringify(draft.saved)) return { bench: createBench(saved) };
    return { bench: createBench(saved, unsaved), note: 'look.json was changed outside the Garage. It is in A, and your unsaved work is in B.' };
};

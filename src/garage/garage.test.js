import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { createBench, currentLook, reduce } from './bench.js';
import { openDraft, storeDraft } from './draft.js';
import { NEW_LOOK, isChanged, moveSection, placeLayer, resetValue, setValue, soloLayer, toggleSection } from './edits.js';
import { createFiles } from './server.js';
import { tidyLook } from '../look/look.js';

const createStorage = (text = null) => ({ text, getItem() { return this.text; }, setItem(key, value) { this.text = value; } });

test('a value set back to its default is no longer a change', () => {
    const slanted = setValue(NEW_LOOK, 'values', 'slant', 20);
    assert.ok(isChanged(slanted, 'values', 'slant'));
    assert.deepEqual(setValue(slanted, 'values', 'slant', 12), NEW_LOOK);
    assert.deepEqual(resetValue(slanted, 'values', 'slant'), NEW_LOOK);
});

test('sections move, stay complete and hide', () => {
    const ids = ['home', 'vfx', 'about'];
    assert.deepEqual(moveSection(NEW_LOOK, ids, 'about', 0).sections.order, ['about', 'home', 'vfx']);
    assert.deepEqual(moveSection(NEW_LOOK, ids, 'home', 2).sections.order, ['vfx', 'about', 'home']);
    assert.equal(moveSection(NEW_LOOK, ids, 'home', -1), NEW_LOOK);
    assert.equal(moveSection(NEW_LOOK, ids, 'nothing', 1), NEW_LOOK);
    const hidden = toggleSection(NEW_LOOK, 'vfx');
    assert.deepEqual(hidden.sections.hidden, ['vfx']);
    assert.deepEqual(toggleSection(hidden, 'vfx'), NEW_LOOK);
});

test('solo switches the others off and leaves the look alone', () => {
    const look = placeLayer(NEW_LOOK, 'news', 'phone');
    assert.deepEqual(soloLayer(look, 'news').layers, { character: 'off', news: 'phone', cursor: 'off' });
    assert.equal(soloLayer(look, null), look);
    assert.deepEqual(look.layers, { news: 'phone' });
});

test('undo, redo, A and B', () => {
    const slant = (value) => ({ type: 'edit', edit: (look) => setValue(look, 'values', 'slant', value) });
    let bench = [slant(5), slant(5), slant(6)].reduce(reduce, createBench(NEW_LOOK));
    assert.equal(bench.past.length, 2, 'an edit that changes nothing is not remembered');
    bench = reduce(bench, { type: 'undo' });
    assert.equal(currentLook(bench).values.slant, 5);
    assert.equal(currentLook(reduce(bench, { type: 'redo' })).values.slant, 6);
    bench = reduce(bench, { type: 'show', slot: 'b' });
    assert.deepEqual(currentLook(bench), NEW_LOOK);
    bench = reduce(bench, slant(9));
    assert.equal(bench.looks.a.values.slant, 5);
    assert.equal(bench.future.length, 0, 'a new edit ends the redo list');
    bench = reduce(bench, { type: 'copy' });
    assert.equal(bench.looks.a.values.slant, 9);
    const fresh = createBench(NEW_LOOK);
    assert.equal(reduce(fresh, { type: 'undo' }), fresh);
    assert.equal(reduce(fresh, { type: 'redo' }), fresh);
});

test('unsaved work comes back, and is kept apart when the file changed', () => {
    const storage = createStorage();
    const bench = reduce(createBench(NEW_LOOK), { type: 'edit', edit: (look) => setValue(look, 'values', 'slant', 3) });
    storeDraft(storage, bench, NEW_LOOK);
    assert.equal(currentLook(openDraft(storage, NEW_LOOK).bench).values.slant, 3);

    const other = setValue(NEW_LOOK, 'values', 'slant', 20);
    const opened = openDraft(storage, other);
    assert.equal(opened.bench.looks.a.values.slant, 20);
    assert.equal(opened.bench.looks.b.values.slant, 3);
    assert.ok(opened.note);

    assert.deepEqual(currentLook(openDraft(createStorage('{ broken'), other).bench), other);
    assert.deepEqual(currentLook(openDraft(createStorage(), other).bench), other);
});

test('files: saves clean looks, refuses bad names, survives a broken preset', async (t) => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'garage-'));
    t.after(() => fs.rm(root, { recursive: true }));
    await fs.mkdir(path.join(root, 'src/look'), { recursive: true });
    const files = createFiles(root, tidyLook);

    assert.deepEqual(await files.presets(), []);
    await files.save({ look: { values: { slant: 999, nonsense: 1 } } });
    const saved = JSON.parse(await fs.readFile(path.join(root, 'src/look/look.json'), 'utf8'));
    assert.deepEqual(saved.values, { slant: 24 });

    await files.savePreset({ name: 'wide-one', look: { values: { slant: 4 } } });
    await fs.writeFile(path.join(root, 'src/garage/presets/broken.json'), '{ nope');
    assert.deepEqual((await files.presets()).map(({ name }) => name), ['wide-one']);
    for (const name of ['../look', 'a/b', 'CON', 'con', '', '-x', undefined]) {
        await assert.rejects(async () => files.savePreset({ name, look: {} }), String(name));
        await assert.rejects(async () => files.deletePreset({ name }), String(name));
    }
    assert.deepEqual(await files.deletePreset({ name: 'wide-one' }), []);
});

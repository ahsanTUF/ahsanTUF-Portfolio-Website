import assert from 'node:assert/strict';
import test from 'node:test';
import { arrange, isLayerOn, resolveLook, tidyLook, toStyleSheet } from './look.js';
import { LAYERS, SETTINGS } from './schema.js';

const usual = resolveLook({});

test('every setting has its own id, a label and a default inside its limits', () => {
    const ids = [...SETTINGS, ...LAYERS].map(({ id }) => id);
    assert.equal(new Set(ids).size, ids.length);
    SETTINGS.forEach(({ id, label, type, value, phone = value, min, max }) => {
        assert.ok(label, id);
        if (type === 'number') assert.ok([value, phone].every((n) => n >= min && n <= max), id);
        else assert.match(value, /^#[0-9a-f]{6}$/, id);
    });
});

test('nonsense in a look file changes nothing', () => {
    for (const raw of [null, undefined, 4, 'x', [], { values: null, phone: 3, layers: 'off', sections: { order: 'home', hidden: 7 } }]) {
        assert.deepEqual(resolveLook(raw), usual);
    }
    assert.deepEqual(resolveLook({ values: { neon: 'red', slant: '5', nope: 1 }, layers: { cursor: 'mars', nope: 'off' } }), usual);
});

test('numbers are pulled back inside their limits', () => {
    assert.equal(resolveLook({ values: { slant: 500 } }).values.slant, 24);
    assert.equal(resolveLook({ values: { slant: -5 } }).values.slant, 0);
    assert.equal(resolveLook({ values: { slant: NaN } }).values.slant, 12);
});

test('phones follow the main value unless they have their own', () => {
    assert.equal(resolveLook({ values: { neon: '#00ff00' } }).phone.neon, '#00ff00');
    assert.equal(resolveLook({ values: { neon: '#00ff00' }, phone: { neon: '#111111' } }).phone.neon, '#111111');
    assert.equal(resolveLook({ values: { gutter: 80 } }).phone.gutter, usual.phone.gutter);
});

test('a tidy look only holds changes and means the same', () => {
    const raw = { phone: { neon: '#5CFF2E', gap: 20 }, values: { slant: 12, 'hero-size': 8 }, layers: { cursor: 'everywhere', news: 'off' }, junk: 1 };
    const tidy = tidyLook(raw);
    assert.deepEqual(tidy.values, { 'hero-size': 8 });
    assert.deepEqual(tidy.phone, { gap: 20 });
    assert.deepEqual(tidy.layers, { news: 'off' });
    assert.deepEqual(resolveLook(tidy), resolveLook(raw));
    assert.deepEqual(tidyLook(tidy), tidy);
});

test('layers know where they show', () => {
    assert.deepEqual(['everywhere', 'computer', 'phone', 'off'].map((place) => [isLayerOn(place, false), isLayerOn(place, true)]), [[true, true], [true, false], [false, true], [false, false]]);
    const [wide, narrow] = toStyleSheet(resolveLook({ layers: { character: 'phone' } })).split('@media');
    assert.match(wide, /--character-on:0;/);
    assert.match(narrow, /--character-on:1;/);
});

test('no section can go missing', () => {
    const sections = ['home', 'vfx', 'about'].map((id) => ({ id }));
    const ids = (look) => arrange(sections, resolveLook({ sections: look })).map(({ id }) => id);
    assert.deepEqual(ids({}), ['home', 'vfx', 'about']);
    assert.deepEqual(ids({ order: ['about', 'gone', 'about', 3, 'home'] }), ['about', 'home', 'vfx']);
    assert.deepEqual(ids({ hidden: ['vfx', 'gone'] }), ['home', 'about']);
});

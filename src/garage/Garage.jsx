import React, { useEffect, useEffectEvent, useMemo, useReducer, useState } from 'react';
import styles from './Garage.module.scss';
import Dials from './Dials';
import Presets from './Presets';
import Preview from './Preview';
import Rack from './Rack';
import { currentLook, reduce } from './bench';
import { ask } from './bridge';
import { openDraft, storeDraft } from './draft';
import { NEW_LOOK, moveSection, placeLayer, resetValue, setValue, soloLayer, toggleSection } from './edits';
import { toShortcut } from './shortcuts';
import { SECTIONS } from '../components/Sections';
import { arrange, tidyLook } from '../look/look';
import rawLook from '../look/look.json';
import { GROUPS, LAYERS } from '../look/schema';

const COMPUTERS = [[1440, 900], [1920, 1080], [1366, 650], [2560, 1440]];
const PHONES = [[390, 844], [360, 640], [844, 390], [768, 1024]];
const VIEWS = { both: 'Both', computer: 'Computer', phone: 'Phone' };
const SCREENS = { values: 'Computer', phone: 'Phone' };

const start = openDraft(window.localStorage, tidyLook(rawLook));

const Garage = () => {
    const [bench, dispatch] = useReducer(reduce, start.bench);
    const [saved, setSaved] = useState(() => tidyLook(rawLook));
    const [dragging, setDragging] = useState(null); // The look while a slider is moving
    const [selected, setSelected] = useState('site');
    const [solo, setSolo] = useState(null);
    const [screen, setScreen] = useState('values');
    const [view, setView] = useState('both');
    const [goTo, setGoTo] = useState(null);
    const [presets, setPresets] = useState([]);
    const [note, setNote] = useState(start.note ?? '');

    const look = currentLook(bench);
    const shown = useMemo(() => soloLayer(dragging ?? look, solo), [dragging, look, solo]);
    const groups = useMemo(() => (selected === 'site' ? GROUPS : LAYERS.filter(({ id }) => id === selected)), [selected]);
    const sections = arrange(SECTIONS, { order: look.sections.order, hidden: [] });
    const isSaved = JSON.stringify(look) === JSON.stringify(saved);

    const edit = (change) => {
        setDragging(null);
        setNote('');
        dispatch({ type: 'edit', edit: change });
    };

    // Anything that needs the development server. What went wrong is shown, nothing is lost.
    const request = async (type, data, done) => {
        try {
            done(await ask(type, data));
        } catch (error) {
            setNote(error.message);
        }
    };

    const run = {
        undo: () => dispatch({ type: 'undo' }),
        redo: () => dispatch({ type: 'redo' }),
        save: () => request('save', { look }, () => {
            setSaved(look);
            setNote('');
        }),
    };

    const onKeyDown = useEffectEvent((e) => {
        const shortcut = toShortcut(e);
        if (!shortcut) return;
        e.preventDefault();
        run[shortcut]();
    });

    useEffect(() => {
        const listen = (e) => onKeyDown(e);
        window.addEventListener('keydown', listen);
        return () => window.removeEventListener('keydown', listen);
    }, []);

    const loadPresets = useEffectEvent(() => request('presets', {}, setPresets));
    useEffect(() => {
        loadPresets();
    }, []);

    useEffect(() => storeDraft(window.localStorage, bench, saved), [bench, saved]);

    const chooseScreen = (next) => {
        setScreen(next);
        // So that what is being changed can be seen
        if (next === 'phone' && view === 'computer') setView('both');
        if (next === 'values' && view === 'phone') setView('both');
    };

    const preview = { look: shown, goTo, onShortcut: (shortcut) => run[shortcut]() };

    return (
        <div className={styles.garage}>
            <header className={styles.bar}>
                <h1>THE GARAGE</h1>

                <div className={styles.buttons}>
                    <button type="button" disabled={!bench.past.length} onClick={run.undo} title="Ctrl+Z">Undo</button>
                    <button type="button" disabled={!bench.future.length} onClick={run.redo} title="Ctrl+Y">Redo</button>
                </div>

                <div className={styles.buttons} role="group" aria-label="Compare two looks">
                    {['a', 'b'].map((slot) => (
                        <button key={slot} type="button" aria-pressed={bench.slot === slot} onClick={() => dispatch({ type: 'show', slot })}>{slot.toUpperCase()}</button>
                    ))}
                    <button type="button" onClick={() => dispatch({ type: 'copy' })}>Copy {bench.slot === 'a' ? 'A to B' : 'B to A'}</button>
                </div>

                <div className={styles.buttons} role="group" aria-label="Previews">
                    {Object.entries(VIEWS).map(([id, name]) => (
                        <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>{name}</button>
                    ))}
                </div>

                <p className={styles.note} role="status">{note || (isSaved ? 'Saved' : 'Not saved yet')}</p>

                <div className={styles.buttons}>
                    <button type="button" onClick={() => edit(NEW_LOOK)} title="Every setting back to its default. Can be undone">Reset all</button>
                    <button type="button" className={styles.save} disabled={isSaved} onClick={run.save} title="Ctrl+S">Save {bench.slot.toUpperCase()}</button>
                </div>
            </header>

            <aside className={styles.side}>
                <Rack
                    look={look}
                    sections={sections}
                    selected={selected}
                    solo={solo}
                    onSelect={setSelected}
                    onPlace={(id, place) => edit((now) => placeLayer(now, id, place))}
                    onSolo={(id) => setSolo(solo === id ? null : id)}
                    onMove={(id, to) => edit((now) => moveSection(now, sections.map((section) => section.id), id, to))}
                    onToggle={(id) => edit((now) => toggleSection(now, id))}
                    onGoTo={(id) => setGoTo({ id })}
                />
                <Presets
                    presets={presets}
                    onLoad={(preset) => edit(preset.look)}
                    onSave={(name) => request('savePreset', { name, look }, setPresets)}
                    onDelete={(name) => request('deletePreset', { name }, setPresets)}
                />
            </aside>

            <main className={styles.stage}>
                {view !== 'phone' && <Preview key="computer" name="Computer" sizes={COMPUTERS} isActive={screen === 'values'} {...preview} />}
                {view !== 'computer' && <Preview key="phone" name="Phone" sizes={PHONES} isActive={screen === 'phone'} {...preview} />}
            </main>

            <aside className={styles.side}>
                <h2>Settings for</h2>
                <div className={styles.buttons} role="group" aria-label="Settings for">
                    {Object.entries(SCREENS).map(([id, name]) => (
                        <button key={id} type="button" aria-pressed={screen === id} onClick={() => chooseScreen(id)}>{name}</button>
                    ))}
                </div>
                <p className={styles.hint}>
                    {screen === 'phone'
                        ? 'Changes here only show on phones and tablets.'
                        : 'Phones follow these, except where they have a value of their own.'}
                </p>
                <Dials
                    groups={groups}
                    look={look}
                    screen={screen}
                    onDrag={(id, value) => setDragging(setValue(look, screen, id, value))}
                    onEdit={(id, value) => edit((now) => setValue(now, screen, id, value))}
                    onReset={(id) => edit((now) => resetValue(now, screen, id))}
                />
            </aside>
        </div>
    );
};

export default Garage;

import React, { useState } from 'react';
import styles from './Rack.module.scss';
import { LAYERS, PLACES } from '../look/schema';

const PLACE_NAMES = { everywhere: 'On', computer: 'Computer only', phone: 'Phone only', off: 'Off' };

// Everything the site is made of: layers to switch, sections to move
//   sections  all of them in their current order, hidden ones too
const Rack = ({ look, sections, selected, solo, onSelect, onPlace, onSolo, onMove, onToggle, onGoTo }) => {
    const [dragged, setDragged] = useState(null);

    const drop = (e, to) => {
        e.preventDefault();
        if (dragged) onMove(dragged, to);
        setDragged(null);
    };

    return (
        <>
            <h2>Layers</h2>
            <ul className={styles.list}>
                <li className={selected === 'site' ? styles.selected : ''}>
                    <button type="button" className={styles.name} aria-pressed={selected === 'site'} onClick={() => onSelect('site')}>Site</button>
                </li>
                {LAYERS.map(({ id, name }) => (
                    <li key={id} className={selected === id ? styles.selected : ''}>
                        <button type="button" className={styles.name} aria-pressed={selected === id} onClick={() => onSelect(id)}>{name}</button>
                        <select value={look.layers[id] ?? PLACES[0]} onChange={(e) => onPlace(id, e.target.value)} aria-label={`Where ${name} shows`}>
                            {PLACES.map((place) => <option key={place} value={place}>{PLACE_NAMES[place]}</option>)}
                        </select>
                        <button type="button" aria-pressed={solo === id} onClick={() => onSolo(id)} title="Show only this layer. Doesn't change what gets saved">Solo</button>
                    </li>
                ))}
            </ul>

            <h2>Sections</h2>
            <ol className={styles.list}>
                {sections.map(({ id, name }, i) => {
                    const isHidden = look.sections.hidden.includes(id);
                    return (
                        <li
                            key={id}
                            className={`${styles.section} ${dragged === id ? styles.dragged : ''} ${isHidden ? styles.hidden : ''}`}
                            draggable
                            onDragStart={(e) => {
                                e.dataTransfer.effectAllowed = 'move';
                                e.dataTransfer.setData('text/plain', name); // Firefox won't drag without it
                                setDragged(id);
                            }}
                            onDragOver={(e) => e.preventDefault()}
                            onDragEnd={() => setDragged(null)}
                            onDrop={(e) => drop(e, i)}
                        >
                            <button type="button" className={styles.name} onClick={() => onGoTo(id)} title="Scroll to it. Drag to move it">{name}</button>
                            <button type="button" disabled={i === 0} onClick={() => onMove(id, i - 1)} aria-label={`Move ${name} up`}>↑</button>
                            <button type="button" disabled={i === sections.length - 1} onClick={() => onMove(id, i + 1)} aria-label={`Move ${name} down`}>↓</button>
                            <button type="button" onClick={() => onToggle(id)} aria-pressed={!isHidden} aria-label={`Show ${name}`}>{isHidden ? 'Off' : 'On'}</button>
                        </li>
                    );
                })}
            </ol>
        </>
    );
};

export default Rack;

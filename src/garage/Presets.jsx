import React, { useState } from 'react';
import styles from './Rack.module.scss';

const toFileName = (text) => text.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);

// Looks kept under a name, as files in garage/presets
const Presets = ({ presets, onLoad, onSave, onDelete }) => {
    const [name, setName] = useState('');
    const [doomed, setDoomed] = useState(null); // Deleting takes a second press
    const fileName = toFileName(name);
    const exists = presets.some((preset) => preset.name === fileName);

    const save = (e) => {
        e.preventDefault();
        if (!fileName) return;
        onSave(fileName);
        setName('');
    };

    return (
        <>
            <h2>Presets</h2>
            <ul className={styles.list}>
                {presets.map((preset) => (
                    <li key={preset.name}>
                        <button type="button" className={styles.name} onClick={() => onLoad(preset)}>{preset.name}</button>
                        {doomed === preset.name
                            ? <button type="button" onBlur={() => setDoomed(null)} onClick={() => onDelete(preset.name)} autoFocus>Really delete</button>
                            : <button type="button" onClick={() => setDoomed(preset.name)} aria-label={`Delete ${preset.name}`}>Delete</button>}
                    </li>
                ))}
                <li>
                    <form onSubmit={save}>
                        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name for this look" aria-label="Name for this look" />
                        <button type="submit" disabled={!fileName}>{exists ? 'Replace' : 'Keep'}</button>
                    </form>
                </li>
            </ul>
        </>
    );
};

export default Presets;

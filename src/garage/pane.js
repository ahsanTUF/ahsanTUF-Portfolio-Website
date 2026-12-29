import { Pane } from 'tweakpane';

const addRow = (folder, values, setting, onChange, onReset) => {
    const { id, label, type, unit, min, max, step } = setting;
    const row = folder.addBinding(values, id, {
        label: unit ? `${label} (${unit})` : label,
        ...(type === 'number' ? { min, max, step } : { view: 'color' }),
    });
    row.on('change', ({ value, last }) => onChange(id, value, last));

    const reset = document.createElement('button');
    reset.type = 'button';
    reset.textContent = '↺';
    reset.title = 'Back to the default';
    reset.setAttribute('aria-label', `Reset ${label}`);
    reset.addEventListener('click', () => onReset(id));
    row.element.append(reset);

    return { id, reset };
};

// Sliders and colour pickers for groups of settings.
//   onChange(id, value, isDone)  isDone is false while a slider is still being dragged
export const createDials = (container, groups, { onChange, onReset }) => {
    const pane = new Pane({ container });
    const values = Object.fromEntries(groups.flatMap(({ settings }) => settings).map(({ id, value }) => [id, value]));
    let isShowing = false; // The dials also report changes that didn't come from the user
    const report = (...change) => !isShowing && onChange(...change);

    const rows = groups.flatMap(({ name, settings }) => {
        const folder = pane.addFolder({ title: name });
        return settings.map((setting) => addRow(folder, values, setting, report, onReset));
    });

    return {
        show: (next, isChanged) => {
            isShowing = true;
            rows.forEach(({ id, reset }) => {
                values[id] = next[id];
                reset.hidden = !isChanged(id);
            });
            pane.refresh();
            isShowing = false;
        },
        dispose: () => pane.dispose(),
    };
};

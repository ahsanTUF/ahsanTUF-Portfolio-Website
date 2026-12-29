import React, { useEffect, useEffectEvent, useRef } from 'react';
import styles from './Dials.module.scss';
import { createDials } from './pane';
import { isChanged } from './edits';
import { resolveLook } from '../look/look';

//   groups  [{ name, settings }], as in look/schema.js
//   screen  'values' for computers or 'phone'
const Dials = ({ groups, look, screen, onDrag, onEdit, onReset }) => {
    const box = useRef(null);
    const dials = useRef(null);
    const change = useEffectEvent((id, value, isDone) => (isDone ? onEdit : onDrag)(id, value));
    const reset = useEffectEvent((id) => onReset(id));

    useEffect(() => {
        dials.current = createDials(box.current, groups, {
            onChange: (...args) => change(...args),
            onReset: (id) => reset(id),
        });
        return () => dials.current.dispose();
    }, [groups]);

    useEffect(() => {
        dials.current.show(resolveLook(look)[screen], (id) => isChanged(look, screen, id));
    }, [groups, look, screen]);

    return <div ref={box} className={styles.dials} />;
};

export default Dials;

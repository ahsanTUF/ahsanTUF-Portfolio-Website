import React from 'react';
import styles from './Tape.module.scss';

// A strip of tape with something written on it. `label` is the quieter first part.
const Tape = ({ label, children }) => (
    <div className={styles.tape}>
        {label && <span>{label}</span>} {children}
    </div>
);

export default Tape;

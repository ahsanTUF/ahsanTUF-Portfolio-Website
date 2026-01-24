import React from 'react';
import styles from './WrappingSpacer.module.scss';

/**
 * WrappingSpacer
 * 
 * An invisible floated div that forces text content to wrap around the Global NPC.
 * Configuration: src/styles/variables.scss (NPC HITBOX CONFIGURATION)
 */
const WrappingSpacer = ({ marginTop }) => {
    // We allow marginTop override if passed, otherwise CSS handles it.
    const customStyle = marginTop ? { marginTop } : {};

    return <div className={styles.spacer} style={customStyle} />;
};

export default WrappingSpacer;

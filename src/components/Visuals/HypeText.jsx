import React from 'react';
import styles from './HypeText.module.scss';
import GlitchText from './GlitchText';
import FxBurst from '../Fx/FxBurst';

// Very large feelings: melting letters that are also on fire.
const HypeText = ({ children }) => (
    <div className={styles.hype}>
        <FxBurst kind="flames" room={100} hold />
        <GlitchText text={children} className={styles.text} slime="pink" />
    </div>
);

export default HypeText;

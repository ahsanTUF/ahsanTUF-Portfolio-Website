import React, { useState } from 'react';
import styles from './NPC.module.scss';
import FxBurst from '../Fx/FxBurst';
import { addChaos } from '../../lib/motion';

const KINDS = ['flames', 'bolts'];

const NPC = () => {
    const [isHovered, setIsHovered] = useState(false);
    const [presses, setPresses] = useState(0);

    const handlePress = () => {
        setPresses((count) => count + 1);
        addChaos(1);
    };

    const spreadWings = () => {
        setIsHovered(true);
        addChaos(1);
    };

    return (
        <div className={`${styles.npcContainer} ${isHovered ? styles.powered : ''}`}>
            <button
                type="button"
                className={styles.figure}
                aria-label="Cartoon of ahsanTUF in sunglasses, leaning against the wall. Press him for special effects."
                onClick={handlePress}
                onPointerEnter={(e) => e.pointerType === 'mouse' && spreadWings()}
                onPointerLeave={() => setIsHovered(false)}
                onFocus={(e) => e.target.matches(':focus-visible') && spreadWings()}
                onBlur={() => setIsHovered(false)}
            >
                {isHovered && <FxBurst kind="wings" room={520} roomY={210} hold />}
                {presses > 0 && <FxBurst key={presses} kind={KINDS[presses % KINDS.length]} room={220} />}
            </button>
            <div className={styles.npcSprite} />
        </div>
    );
};

export default NPC;

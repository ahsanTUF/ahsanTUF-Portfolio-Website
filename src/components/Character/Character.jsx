import React from 'react';
import styles from './Character.module.scss';

// ahsanTUF leaning against the wall.
//   onWall  stands at the right edge of the screen, wide layout only.
//           Otherwise he stands wherever he is put, narrow layout only
const Character = ({ onWall = false }) => (
    <div
        className={`${styles.character} ${onWall ? styles.onWall : styles.inPage}`}
        role="img"
        aria-label="Cartoon of ahsanTUF in sunglasses, leaning against the wall"
    >
        <div className={styles.sprite} />
    </div>
);

export default Character;

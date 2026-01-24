import React from 'react';
import styles from './TextureOverlay.module.scss';
// This component adds the cinema/film grain noise over the whole site
// We use a CSS gradient trick for noise to avoid loading a heavy image

const TextureOverlay = () => {
    return (
        <>
            <div className={styles.texture}></div>
            <div className={styles.noise}></div>
            <div className={styles.vignette}></div>
        </>
    );
};

export default TextureOverlay;

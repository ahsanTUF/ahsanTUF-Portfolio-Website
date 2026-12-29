import React from 'react';
import styles from './ProjectCover.module.scss';

const PLAY = 'M30 18 84 50 30 82Z';
const BARS = 'M14 38h10v24H14zM30 22h10v56H30zM46 30h10v40H46zM62 14h10v72H62zM78 34h10v32H78z';
const CODE = 'M34 22 6 50l28 28 8-8-20-20 20-20zM66 22l28 28-28 28-8-8 20-20-20-20z';
const SYMBOLS = { video: PLAY, instagram: PLAY, audio: BARS, link: CODE };

// The project's picture, or a plain symbol until it has one
const ProjectCover = ({ type, cover, focus }) => (cover
    ? <img className={styles.picture} src={cover} style={{ objectPosition: focus }} alt="" loading="lazy" decoding="async" />
    : <span className={styles.blank}><svg viewBox="0 0 100 100" aria-hidden="true"><path d={SYMBOLS[type]} /></svg></span>);

export default ProjectCover;

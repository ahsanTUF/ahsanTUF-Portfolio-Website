import React, { useState } from 'react';
import styles from './ProjectCard.module.scss';
import ProjectCover from './ProjectCover';
import FxBurst from '../Fx/FxBurst';

const ACTIONS = { video: 'WATCH', instagram: 'WATCH', audio: 'LISTEN', link: 'OPEN' };

// Videos, reels and tracks open the viewer; links leave the site.
const ProjectCard = ({ item, onOpen }) => {
    const { type, title, note, cover, scene, link } = item;
    const [isActive, setIsActive] = useState(false);

    const content = (
        <>
            <span className={styles.cover}>
                <ProjectCover cover={cover} scene={scene} isActive={isActive} />
                <span className={styles.action}>{ACTIONS[type]}</span>
            </span>
            <span className={styles.caption}>
                <span className={styles.title}>{title}</span>
                <span className={styles.note}>{note}</span>
            </span>
        </>
    );

    return (
        <li
            className={styles.panel}
            onPointerEnter={(e) => setIsActive(e.pointerType === 'mouse')}
            onPointerLeave={() => setIsActive(false)}
            onFocus={(e) => e.target.matches(':focus-visible') && setIsActive(true)}
            onBlur={() => setIsActive(false)}
        >
            {isActive && <FxBurst kind="bolts" room={72} hold />}
            {type === 'link'
                ? <a className={styles.card} href={link} target="_blank" rel="noopener noreferrer">{content}</a>
                : <button type="button" className={styles.card} onClick={() => onOpen(item)}>{content}</button>}
        </li>
    );
};

export default ProjectCard;

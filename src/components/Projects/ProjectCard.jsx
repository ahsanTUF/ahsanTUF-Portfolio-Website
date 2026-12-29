import React from 'react';
import styles from './ProjectCard.module.scss';
import Decal from '../ui/Decal';
import ProjectCover from './ProjectCover';

const ACTIONS = { video: 'Watch', instagram: 'Watch', audio: 'Listen', link: 'Open' };

// Videos, reels and tracks open the viewer; links leave the site.
//   isLead  the picture grows to fill the space it is given
const ProjectCard = ({ item, isLead, onOpen }) => {
    const { type, title, note, cover, focus, link } = item;

    const content = (
        <>
            <span className={`${styles.cover} ${type === 'audio' ? styles.square : ''} ${isLead ? styles.lead : ''}`}>
                <ProjectCover type={type} cover={cover} focus={focus} />
                <Decal className={styles.action}>{ACTIONS[type]}</Decal>
            </span>
            <span className={styles.title}>{title}</span>
            <span className={styles.note}>{note}</span>
        </>
    );

    return (
        <li>
            {type === 'link'
                ? <a className={styles.card} href={link} target="_blank" rel="noopener noreferrer">{content}</a>
                : <button type="button" className={styles.card} onClick={() => onOpen(item)}>{content}</button>}
        </li>
    );
};

export default ProjectCard;

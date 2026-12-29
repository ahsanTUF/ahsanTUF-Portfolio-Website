import React, { useEffect, useRef, useState } from 'react';
import styles from './ProjectViewer.module.scss';

const soundcloudPlayer = (link) => {
    const params = new URLSearchParams({
        url: link,
        color: '#5cff2e',
        auto_play: 'true',
        hide_related: 'true',
        show_comments: 'false',
    });
    return `https://w.soundcloud.com/player/?${params}`;
};

const Video = ({ item }) => {
    const [failed, setFailed] = useState(false);
    if (failed) return <p className={styles.error} role="alert">The video didn't load.</p>;
    return (
        <video src={item.src} poster={item.cover} controls autoPlay playsInline onError={() => setFailed(true)}>
            <a href={item.src}>Download the video</a>
        </video>
    );
};

const Audio = ({ item }) => (
    <iframe title={`${item.title} on SoundCloud`} src={soundcloudPlayer(item.link)} height="166" allow="autoplay" />
);

// Any link shaped like instagram.com/p/ID/ or /reel/ID/ works
const Instagram = ({ item }) => (
    <iframe
        className={styles.reel}
        title={`${item.title} on Instagram`}
        src={`${item.link.split('?')[0].replace(/\/$/, '')}/embed/`}
        allow="autoplay; encrypted-media; fullscreen"
    />
);

const PLAYERS = { video: Video, audio: Audio, instagram: Instagram };

// A native <dialog>: the browser handles focus, Escape and stacking. The player only
// exists while it is open, so nothing downloads early and closing always stops playback.
const ProjectViewer = ({ item, onClose }) => {
    const dialogRef = useRef(null);

    useEffect(() => {
        if (!item || dialogRef.current.open) return;
        dialogRef.current.showModal();
    }, [item]);

    const close = () => dialogRef.current.close();
    const Player = item && PLAYERS[item.type];

    return (
        <dialog
            ref={dialogRef}
            className={`${styles.viewer} ${item?.type === 'instagram' ? styles.narrow : ''}`}
            aria-label={item?.title}
            onClose={onClose}
            onClick={(e) => e.target === dialogRef.current && close()}
        >
            {item && (
                <div className={styles.frame}>
                    <header className={styles.bar}>
                        <h2>{item.title}</h2>
                        <button type="button" onClick={close} aria-label="Close">X</button>
                    </header>
                    <Player key={item.title} item={item} />
                    <footer className={styles.info}>
                        <p>{item.note}</p>
                        {item.link && (
                            <a href={item.link} target="_blank" rel="noopener noreferrer">See the original post</a>
                        )}
                    </footer>
                </div>
            )}
        </dialog>
    );
};

export default ProjectViewer;

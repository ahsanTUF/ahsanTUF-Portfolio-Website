import React, { useEffect, useEffectEvent, useRef, useState } from 'react';
import styles from './Preview.module.scss';
import { PREVIEW_URL } from './messages';

// The real site at a chosen screen size, shrunk to fit
//   sizes   [[width, height]]
//   goTo    { id } of a section to scroll to
const Preview = ({ name, sizes, look, goTo, isActive, onShortcut }) => {
    const [size, setSize] = useState(0);
    const [box, setBox] = useState(null);
    const [speed, setSpeed] = useState(null);
    const frame = useRef(null);
    const area = useRef(null);
    const [width, height] = sizes[size];
    const scale = box ? Math.min(1, box.width / width, box.height / height) : 0;

    const send = (message) => frame.current.contentWindow.postMessage(message, window.location.origin);
    const receive = useEffectEvent((data) => {
        if (data.ready) send({ look });
        if (data.shortcut) onShortcut(data.shortcut);
        if (data.fps) setSpeed(data);
    });

    useEffect(() => {
        const listen = ({ source, origin, data }) => {
            if (source === frame.current?.contentWindow && origin === window.location.origin) receive(data);
        };
        window.addEventListener('message', listen);
        return () => window.removeEventListener('message', listen);
    }, []);

    useEffect(() => send({ look }), [look]);
    useEffect(() => {
        if (goTo) send({ goTo: goTo.id });
    }, [goTo]);

    useEffect(() => {
        const observer = new ResizeObserver(([{ contentRect }]) => setBox(contentRect));
        observer.observe(area.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div className={styles.preview} style={{ flexGrow: width / height }}>
            <div className={styles.caption}>
                <strong className={isActive ? styles.active : ''}>{name}</strong>
                <select value={size} onChange={(e) => setSize(Number(e.target.value))} aria-label={`${name} screen size`}>
                    {sizes.map(([w, h], i) => <option key={`${w}x${h}`} value={i}>{w} x {h}</option>)}
                </select>
                {speed && <span>{speed.fps} fps, slowest frame {speed.slowest} ms</span>}
            </div>
            <div ref={area} className={styles.area}>
                <div className={styles.screen} style={{ width: width * scale, height: height * scale }}>
                    <iframe ref={frame} title={`${name} preview`} src={PREVIEW_URL} style={{ width, height, transform: `scale(${scale})` }} />
                </div>
            </div>
        </div>
    );
};

export default Preview;

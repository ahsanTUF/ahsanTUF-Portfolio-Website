import React from 'react';
import styles from './Section.module.scss';

// The frame every part of the site sits in.
//   accent   neon, blue, orange or olive: the colour of everything highlighted inside
//   overlay  things that must not be boxed in by the column, such as dialogs
const Section = ({ id, accent, className = '', overlay, children }) => (
    <section id={id} data-accent={accent} className={`${styles.section} ${className}`}>
        <div className={styles.column}>{children}</div>
        {overlay}
    </section>
);

export default Section;

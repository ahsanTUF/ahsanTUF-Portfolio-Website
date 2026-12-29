import React from 'react';
import styles from './BottomBar.module.scss';
import useActiveSection from './useActiveSection';

// Navigation of the narrow layout, where a thumb can reach it. Only sections with a
// `short` name are in it, so every button stays big enough.
const BottomBar = ({ sections }) => {
    const active = useActiveSection(sections);

    return (
        <nav className={styles.bar} aria-label="Main">
            <ul>
                {sections.filter(({ short }) => short).map(({ id, short, accent }) => (
                    <li key={id} data-accent={accent}>
                        <a href={`#${id}`} aria-current={id === active ? 'location' : undefined}>{short}</a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default BottomBar;

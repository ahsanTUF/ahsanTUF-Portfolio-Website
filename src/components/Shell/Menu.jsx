import React, { useEffect } from 'react';
import styles from './Menu.module.scss';
import useActiveSection from './useActiveSection';

// Side menu of the wide layout. `inert` keeps it out of keyboard and screen reader order
// while it is closed.
const Menu = ({ sections, isOpen, onClose }) => {
    const active = useActiveSection(sections);

    useEffect(() => {
        if (!isOpen) return undefined;
        const onKeyDown = (e) => {
            // Escape closes an open project first
            if (e.key === 'Escape' && !document.querySelector('dialog[open]')) onClose();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    return (
        <nav className={`${styles.menu} ${isOpen ? styles.open : ''}`} aria-label="Main" inert={!isOpen}>
            <ul>
                {sections.map(({ id, name, accent }) => (
                    <li key={id} data-accent={accent}>
                        <a href={`#${id}`} aria-current={id === active ? 'location' : undefined}>{name}</a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Menu;

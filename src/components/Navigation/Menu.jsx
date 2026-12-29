import React from 'react';
import styles from './Menu.module.scss';
import { CATEGORIES } from '../../data/projects';

const Menu = ({ isOpen, onClose }) => {
    const [isPortfolioOpen, setIsPortfolioOpen] = React.useState(false);

    React.useEffect(() => {
        if (!isOpen) return undefined;
        const onKeyDown = (e) => {
            // Escape closes an open project first
            if (e.key === 'Escape' && !document.querySelector('dialog[open]')) onClose();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    // On small screens the menu covers the page, so get out of the way after navigating.
    const handleClick = (e) => {
        if (e.target.closest('a') && window.matchMedia('(max-width: 768px)').matches) onClose();
    };

    // `inert` keeps the hidden menu out of keyboard and screen reader order.
    return (
        <nav
            className={`${styles.menuContainer} ${isOpen ? styles.open : ''}`}
            aria-label="Main"
            inert={!isOpen}
            onClick={handleClick}
        >
            <ul className={styles.menuList}>
                <li className={styles.menuItem}>
                    <a href="#home" className={styles.link}>HOME</a>
                </li>

                <li className={styles.menuItem}>
                    <button
                        type="button"
                        className={styles.link}
                        aria-expanded={isPortfolioOpen}
                        onClick={() => setIsPortfolioOpen((open) => !open)}
                    >
                        PORTFOLIO {isPortfolioOpen ? '[-]' : '[+]'}
                    </button>

                    <div className={`${styles.subMenuWrap} ${isPortfolioOpen ? styles.expanded : ''}`} inert={!isPortfolioOpen}>
                        <ul className={styles.subMenu}>
                            {CATEGORIES.map(({ id, title }) => (
                                <li key={id}><a href={`#${id}`}>{title}</a></li>
                            ))}
                        </ul>
                    </div>
                </li>

                <li className={styles.menuItem}>
                    <a href="#about" className={styles.link}>ABOUT</a>
                </li>

                <li className={styles.menuItem}>
                    <a href="#contact" className={styles.link}>CONTACT</a>
                </li>
            </ul>
        </nav>
    );
};

export default Menu;

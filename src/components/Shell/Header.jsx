import React from 'react';
import styles from './Header.module.scss';
import { TICKER } from '../../data/ticker';
import Layer from '../../look/Layer';

const NEWS = TICKER.join(' /// ');

const Header = ({ onToggleMenu, isMenuOpen }) => (
    <header className={styles.header}>
        <button type="button" className={styles.trigger} onClick={onToggleMenu} aria-label="Menu" aria-expanded={isMenuOpen}>
            <span className={styles.lines} />
        </button>

        <a href="#home" className={styles.logo}>ahsan<span>TUF</span></a>

        {/* The second copy keeps the loop seamless */}
        <Layer id="news">
            <div className={styles.tube}>
                <div className={styles.news}>
                    <span>{NEWS}</span>
                    <span aria-hidden="true">{NEWS}</span>
                </div>
            </div>
        </Layer>
    </header>
);

export default Header;

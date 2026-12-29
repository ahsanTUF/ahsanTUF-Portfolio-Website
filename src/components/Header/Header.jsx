import React from 'react';
import styles from './Header.module.scss';
import Slime from '../Fx/Slime';
import { TICKER } from '../../data/ticker';

const NEWS = TICKER.join(' /// ');

const Header = ({ toggleMenu, isMenuOpen }) => {
    return (
        <header className={styles.header}>
            {/* 1. Hamburger Trigger */}
            <button
                className={styles.hamburger}
                onClick={toggleMenu}
                aria-label="Menu"
                aria-expanded={isMenuOpen}
            >
                <div className={styles.hamburgerLines}>
                    <div className={styles.line} />
                    <div className={styles.line} />
                    <div className={styles.line} />
                </div>
            </button>

            {/* 2. Logo */}
            <div className={styles.logoContainer}>
                <div className={styles.logo}>ahsanTUF</div>
            </div>

            {/* 3. CRT Ticker */}
            <div className={styles.tickerContainer}>
                <div className={styles.tickerWrapper}>
                    <div className={styles.tickerContent}>
                        <span>{NEWS}</span>
                        <span aria-hidden="true">{NEWS}</span>
                    </div>
                </div>
                <div className={styles.scanlineOverlay}></div>
            </div>

            <Slime className={styles.slime} reach={100} seed={9} />
        </header>
    );
};

export default Header;

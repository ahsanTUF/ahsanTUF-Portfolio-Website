import React from 'react';
import styles from './Header.module.scss';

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
                        <span>速報: 新しいプロジェクトが進行中。ストリートアートとデジタルの融合。 NFSアンバウンドのエネルギー。 Shibuya パンクの魂。 // WELCOME TO THE UNDERGROUND // SYSTEM ONLINE // </span>
                        <span>速報: 新しいプロジェクトが進行中。ストリートアートとデジタルの融合。 NFSアンバウンドのエネルギー。 Shibuya パンクの魂。 // WELCOME TO THE UNDERGROUND // SYSTEM ONLINE // </span>
                    </div>
                </div>
                <div className={styles.scanlineOverlay}></div>
            </div>
        </header>
    );
};

export default Header;

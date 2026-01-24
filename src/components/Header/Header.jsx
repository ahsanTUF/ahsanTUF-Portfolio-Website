import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Header.module.scss';
import { FaBars } from 'react-icons/fa'; // Fallback icon, but we'll build custom

const Header = ({ toggleMenu, isMenuOpen }) => {
    return (
        <header className={styles.header}>
            {/* 1. Hamburger Trigger */}
            <button
                className={styles.hamburger}
                onClick={toggleMenu}
                aria-label="Toggle Menu"
            >
                <motion.div
                    animate={isMenuOpen ? "open" : "closed"}
                    className={styles.hamburgerLines}
                >
                    {/* Custom SVG or Div lines for the cool animation later */}
                    <div className={styles.line} />
                    <div className={styles.line} />
                    <div className={styles.line} />
                </motion.div>
            </button>

            {/* 2. Logo */}
            <div className={styles.logoContainer}>
                <h1 className={styles.logo}>ahsanTUF</h1>
                <div className={styles.logoSplatter}></div> {/* For graffiti effect */}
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

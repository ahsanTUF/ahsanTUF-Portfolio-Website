import React from 'react';
import styles from './Portfolio.module.scss';
import GlitchText from '../Visuals/GlitchText';

const Portfolio = () => {
    return (
        <section id="portfolio" className={styles.portfolioSection}>
            <div className={styles.divider}>
                <span>// ARCHIVES_UNLOCKED</span>
            </div>

            {/* MAIN HEADER */}
            <div className={styles.mainHeader}>
                <GlitchText text="PORTFOLIO" as="h2" className={styles.mainTitle} />
            </div>

            {/* 3D ART SECTION */}
            <div id="3d" className={styles.category}>
                <GlitchText text="3D ART" as="h3" className={styles.categoryTitle} />
                <div className={styles.grid}>
                    <div className={styles.card}>[FILE_CORRUPTED]</div>
                    <div className={styles.card}>CYBER_SKULL.obj</div>
                    <div className={styles.card}>ROBOT_ARM.blend</div>
                </div>
            </div>

            {/* VFX // MOTION */}
            <div id="vfx" className={styles.category}>
                <GlitchText text="VFX // MOTION" as="h3" className={styles.categoryTitle} />
                <div className={styles.grid}>
                    <div className={styles.card}>NEON_RAIN.mp4</div>
                    <div className={styles.card}>GLITCH_INTRO.mov</div>
                </div>
            </div>

            {/* SOUND DESIGN */}
            <div id="sound" className={styles.category}>
                <GlitchText text="SOUND DESIGN" as="h3" className={styles.categoryTitle} />
                <div className={styles.grid}>
                    <div className={styles.card}>BASS_DROP_01.wav</div>
                    <div className={styles.card}>AMBIENCE_CYBER.mp3</div>
                </div>
            </div>

            {/* GAME DEV */}
            <div id="games" className={styles.category}>
                <GlitchText text="GAME DEV" as="h3" className={styles.categoryTitle} />
                <div className={styles.grid}>
                    <div className={styles.card}>PROJECT_TITAN.exe</div>
                    <div className={styles.card}>UNITY_PROTO_04</div>
                </div>
            </div>

        </section>
    );
};

export default Portfolio;

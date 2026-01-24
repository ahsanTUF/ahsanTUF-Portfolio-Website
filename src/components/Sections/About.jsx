import React from 'react';
import styles from './About.module.scss';
import GlitchText from '../Visuals/GlitchText';

const About = () => {
    return (
        <section id="about" className={styles.aboutSection}>

            <div className={styles.titleWrapper}>
                <GlitchText text="WHO AM I?" as="h2" className={styles.sectionTitle} />
            </div>

            <div className={styles.contentContainer}>

                {/* Left Column: Visuals / Stats */}
                <div className={styles.statsColumn}>
                    <div className={styles.profileImagePlaceholder}>
                        [IMAGE_NOT_FOUND]
                    </div>

                    <div className={styles.statRow}>
                        <span>CLASS:</span>
                        <span>CREATIVE_DEV</span>
                    </div>
                    <div className={styles.statRow}>
                        <span>LEVEL:</span>
                        <span>24</span>
                    </div>
                    <div className={styles.statRow}>
                        <span>ORIGIN:</span>
                        <span>EARTH_C-137</span>
                    </div>
                    <div className={styles.statRow}>
                        <span>STATUS:</span>
                        <span>ONLINE</span>
                    </div>
                </div>

                {/* Right Column: Bio Text */}
                <div className={styles.bioColumn}>
                    <p className={styles.bioText}>
                        I am a digital artisan obsessed with the <b>space between code and chaos</b>.
                        My work exists to challenge the sterile norms of modern web design, injecting
                        <b> personality, grit, and soul</b> back into the digital landscape.
                    </p>
                    <p className={styles.bioText}>
                        "Reason to Exist" isn't just a tagline; it's a driving force. In a world flooding with
                        generated content, I strive to build things that feel <b>hand-crafted and human</b>.
                    </p>

                    <div className={styles.skillCloud}>
                        <span className={styles.skillTag}>REACT.JS</span>
                        <span className={styles.skillTag}>WEBGL</span>
                        <span className={styles.skillTag}>UNREAL_ENGINE</span>
                        <span className={styles.skillTag}>BLENDER</span>
                        <span className={styles.skillTag}>SOUND_DESIGN</span>
                        <span className={styles.skillTag}>UI/UX</span>
                    </div>
                </div>

            </div>

        </section>
    );
};

export default About;

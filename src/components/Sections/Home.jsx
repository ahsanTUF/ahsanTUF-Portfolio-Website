import React from 'react';
import styles from './Home.module.scss';
import GlitchText from '../Visuals/GlitchText';

const Home = () => {
    return (
        <section id="home" className={styles.homeSection}>
            <div className={styles.contentWrapper}>

                {/* The Massive Header */}
                <div className={styles.titleWrapper}>
                    <GlitchText text="REASON" as="h1" className={styles.mainTitle} />
                    <GlitchText text="TO EXIST" as="h1" className={styles.mainTitle} />
                </div>

                {/* The "Manifesto" Text */}
                <div className={styles.manifesto}>
                    <p>"The community once gave me the tools and resources I used to create. I now create stuff for the community to use."</p>
                    <p>I make visuals, sounds, and games, inspired by elements of creativity that require a certain low ratio of profit to passion especially in the current state of the industry.</p>
                    <div className={styles.decorLine} />
                    <p className={styles.latin}>
                        Striving to create in niches farthest from AI slop.<br />
                        Striving to achieve a unique and authentic sound.<br />
                        Striving to make games that stand the test of time.
                    </p>
                    <div className={styles.graffitiTag}>
                        <span>I also like:</span> making mods and add-ons for any desktop application.
                    </div>
                </div>

            </div>

            {/* The NPC is now GLOBAL in App.jsx */}
        </section>
    );
};

export default Home;

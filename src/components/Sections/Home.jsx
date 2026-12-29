import React from 'react';
import styles from './Home.module.scss';
import GlitchText from '../Visuals/GlitchText';
import Tape from '../Visuals/Tape';

const Home = () => {
    return (
        <section id="home" className={styles.homeSection}>
            <div className={styles.contentWrapper}>

                {/* The Massive Header */}
                <h1 className={styles.titleWrapper}>
                    <GlitchText text="REASON" className={styles.mainTitle} />{' '}
                    <GlitchText text="TO EXIST" className={styles.mainTitle} slime="pink" />
                </h1>

                {/* The "Manifesto" Text */}
                <div className={styles.manifesto}>
                    <p>"The community once gave me the tools and resources I used to create. I now create stuff for the community to use."</p>
                    <p>I make visuals, sounds, and games, inspired by elements of creativity that require a certain low ratio of profit to passion especially in the current state of the industry.</p>
                    <p className={styles.latin}>
                        Striving to create in niches farthest from AI slop.<br />
                        Striving to achieve a unique and authentic sound.<br />
                        Striving to make games that stand the test of time.
                    </p>
                    <Tape label="I also like:">making mods and add-ons for any desktop application.</Tape>
                </div>

            </div>

        </section>
    );
};

export default Home;

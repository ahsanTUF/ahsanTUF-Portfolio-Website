import React from 'react';
import styles from './Home.module.scss';
import Button from '../ui/Button';
import Character from '../Character/Character';
import Section from '../ui/Section';
import Layer from '../../look/Layer';

const Home = ({ id, accent, nextId }) => (
    <Section id={id} accent={accent} className={styles.home}>
        <h1 className={styles.headline}>
            <span>REASON</span> <span>TO EXIST</span>
        </h1>

        <div className={styles.body}>
            <div className={styles.intro}>
                <p>"The community once gave me the tools and resources I used to create. I now create stuff for the community to use."</p>
                <p>I make visuals, sounds and games, and mods and add-ons for desktop apps.</p>
            </div>

            <div className={styles.striving}>
                <p>Striving to create in niches farthest from AI slop.</p>
                <p>Striving to achieve a unique and authentic sound.</p>
                <p>Striving to make games that stand the test of time.</p>
            </div>

            <div className={styles.action}>
                {nextId && <Button href={`#${nextId}`}>See my work</Button>}
            </div>

            <div className={styles.figure}>
                <Layer id="character"><Character /></Layer>
            </div>
        </div>
    </Section>
);

export default Home;

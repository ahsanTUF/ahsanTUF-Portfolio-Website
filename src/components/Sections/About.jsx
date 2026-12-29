import React from 'react';
import styles from './About.module.scss';
import Heading from '../ui/Heading';
import Section from '../ui/Section';
import SpecSheet from '../ui/SpecSheet';

const TOOLS = [
    { label: 'Animation', value: 'Adobe Animate' },
    { label: 'VFX and editing', value: 'After Effects, Premiere Pro' },
    { label: 'Sound', value: 'Ableton Live 12 Suite' },
    { label: 'Games', value: 'Unity' },
    { label: 'AI', value: 'Reinforcement learning' },
];

const About = ({ id, accent }) => (
    <Section id={id} accent={accent}>
        <Heading>WHO AM I?</Heading>

        <div className={styles.columns}>
            <img
                className={styles.portrait}
                src="/assets/images/avatar.webp"
                alt="ahsanTUF's avatar: a neon green painted bird with a lightning bolt on it"
                width="404"
                height="404"
                loading="lazy"
                decoding="async"
            />

            <div className={styles.bio}>
                <p>I'm ahsanTUF. I do motion graphics and VFX, produce music, and build games and tools.</p>
                <p>I learned on things other people shared for free, so I share mine too. The code is on GitHub.</p>
            </div>
        </div>

        <div className={styles.garage}>
            <SpecSheet rows={TOOLS} />
            <p className={styles.skill}>Skill level <strong>SUPER DUPER</strong></p>
        </div>
    </Section>
);

export default About;

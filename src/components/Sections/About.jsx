import React from 'react';
import styles from './About.module.scss';
import GlitchText from '../Visuals/GlitchText';
import HypeText from '../Visuals/HypeText';
import Tape from '../Visuals/Tape';
import Slime from '../Fx/Slime';

const TOOLS = [
    { label: 'To draw a man many times:', tools: 'Adobe Animate' },
    { label: 'To make him explode:', tools: 'After Effects and Premiere Pro' },
    { label: 'For the sound he makes:', tools: 'Ableton Live 12 Suite' },
    { label: 'So you can control him:', tools: 'Unity' },
    { label: 'So he can control himself:', tools: 'reinforcement learning' },
];

const About = () => {
    return (
        <section id="about" className={styles.aboutSection} data-solid>
            <Slime reach={130} seed={6} />

            <GlitchText text="WHO AM I?" as="h2" className={styles.sectionTitle} slime="pink" />

            <div className={styles.columns}>
                <div className={styles.bio}>
                    <p>
                        The green one in the picture is a bird. I am saying this first because he looks like a donkey, and
                        I would like you to know it before you decide. I use him as my picture, so if you see him somewhere
                        else on the internet then that is probably me, and you can say hello.
                    </p>
                    <p>
                        I make visuals, sounds and games. For the visuals I sometimes use Adobe Animate, which works like
                        this: you draw a person, and then you draw the same person again slightly to the left, and you
                        keep doing that until he has walked somewhere. The man leaning on the wall on this website only
                        has four drawings, so he can not walk anywhere, he can only breathe, and I think that is why he
                        looks so tired.
                    </p>
                    <p>
                        I also do reinforcement learning. For context, that is when you give a computer a point every time
                        it does something right, and it begins to love the points so much that it will do the thing a
                        million times and never ask what it was for. Nobody gave me points, but the community gave me the
                        tools and the resources that I learned on, for free, and most of those people do not know that I
                        exist, so I can not thank them one by one and I put my own things out for free instead. Some of
                        them are on GitHub, and the link is at the bottom of the page with the other links.
                    </p>
                </div>

                <figure className={styles.portrait}>
                    <img
                        src="/assets/images/avatar.webp"
                        alt="ahsanTUF's avatar: a neon green painted bird with a lightning bolt on it"
                        width="404"
                        height="404"
                        loading="lazy"
                        decoding="async"
                    />
                    <figcaption>this is a bird</figcaption>
                </figure>
            </div>

            <div className={styles.columns}>
                <div className={styles.tools}>
                    {TOOLS.map(({ label, tools }) => <Tape key={label} label={label}>{tools}</Tape>)}
                </div>
                <div className={styles.skill}>
                    <p>My skill level is</p>
                    <HypeText>SUPER DUPER</HypeText>
                </div>
            </div>
        </section>
    );
};

export default About;

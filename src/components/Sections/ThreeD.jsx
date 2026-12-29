import React from 'react';
import styles from './ThreeD.module.scss';
import Decal from '../ui/Decal';
import Heading from '../ui/Heading';
import Section from '../ui/Section';

// A slim strip until there is 3D work to show
const ThreeD = ({ id, accent }) => (
    <Section id={id} accent={accent}>
        <div className={styles.strip}>
            <Heading>3D ART</Heading>
            <p>Nothing to show here yet.</p>
            <Decal>Work in progress</Decal>
        </div>
    </Section>
);

export default ThreeD;

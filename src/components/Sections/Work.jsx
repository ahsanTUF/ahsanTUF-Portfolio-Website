import React, { useState } from 'react';
import styles from './Work.module.scss';
import Heading from '../ui/Heading';
import ProjectCard from '../Projects/ProjectCard';
import ProjectViewer from '../Projects/ProjectViewer';
import Section from '../ui/Section';

// One category of projects
const Work = ({ id, accent, title, items, lead }) => {
    const [open, setOpen] = useState(null);

    return (
        <Section id={id} accent={accent} overlay={<ProjectViewer item={open} onClose={() => setOpen(null)} />}>
            <Heading>{title}</Heading>
            <ul className={`${styles.shelf} ${lead ? styles.lead : ''}`}>
                {items.map((item, i) => <ProjectCard key={item.title} item={item} isLead={lead && i === 0} onOpen={setOpen} />)}
            </ul>
        </Section>
    );
};

export default Work;

import React, { useCallback, useState } from 'react';
import styles from './Portfolio.module.scss';
import GlitchText from '../Visuals/GlitchText';
import Slime from '../Fx/Slime';
import ProjectCard from '../Projects/ProjectCard';
import ProjectViewer from '../Projects/ProjectViewer';
import DatamoshPanel from '../Datamosh/DatamoshPanel';
import { CATEGORIES } from '../../data/projects';

const Portfolio = () => {
    const [openItem, setOpenItem] = useState(null);
    const closeViewer = useCallback(() => setOpenItem(null), []);

    return (
        <section id="portfolio" className={styles.portfolioSection} data-solid>
            <Slime reach={130} seed={2} />
            <div className={styles.divider}>
                <p>These are the things I have made so far, you can press any of them and it opens.</p>
            </div>

            <div className={styles.mainHeader}>
                <GlitchText text="PORTFOLIO" as="h2" className={styles.mainTitle} />
            </div>

            {CATEGORIES.map(({ id, title, items, wip }) => (
                <div key={id} id={id} className={styles.category}>
                    <GlitchText text={title} as="h3" className={styles.categoryTitle} />
                    {wip ? (
                        <DatamoshPanel />
                    ) : (
                        <ul className={styles.grid}>
                            {items.map((item) => (
                                <ProjectCard key={item.title} item={item} onOpen={setOpenItem} />
                            ))}
                        </ul>
                    )}
                </div>
            ))}

            <ProjectViewer item={openItem} onClose={closeViewer} />
        </section>
    );
};

export default Portfolio;

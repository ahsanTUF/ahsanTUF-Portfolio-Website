import React, { useCallback, useMemo, useState } from 'react';
import styles from './App.module.scss';
import Character from './components/Character/Character';
import Cursor from './components/Cursor/Cursor';
import { SECTIONS } from './components/Sections';
import BottomBar from './components/Shell/BottomBar';
import Header from './components/Shell/Header';
import Menu from './components/Shell/Menu';
import Layer from './look/Layer';
import { arrange } from './look/look';
import { useSectionSettings } from './look/store';

const App = () => {
    const settings = useSectionSettings();
    const sections = useMemo(() => arrange(SECTIONS, JSON.parse(settings)), [settings]);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen((open) => !open);
    const closeMenu = useCallback(() => setIsMenuOpen(false), []);

    return (
        <>
            <Header onToggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />
            <Menu sections={sections} isOpen={isMenuOpen} onClose={closeMenu} />

            <main className={`${styles.main} ${isMenuOpen ? styles.squished : ''}`}>
                {sections.map(({ Component, ...section }, i) => (
                    <Component key={section.id} {...section} nextId={sections[i + 1]?.id} />
                ))}
            </main>

            <Layer id="character"><Character onWall /></Layer>
            <BottomBar sections={sections} />
            <Layer id="cursor"><Cursor /></Layer>
        </>
    );
};

export default App;

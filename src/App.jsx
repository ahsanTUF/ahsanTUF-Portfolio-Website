import React, { useCallback, useState } from 'react';
import Header from './components/Header/Header';
import Menu from './components/Navigation/Menu';
import Home from './components/Sections/Home';
import Portfolio from './components/Sections/Portfolio';
import About from './components/Sections/About';
import Contact from './components/Sections/Contact';
import PixelWorld from './components/PixelWorld/PixelWorld';
import NPC from './components/Visuals/NPC';
import CustomCursor from './components/Visuals/CustomCursor';
import { pauseMotion } from './lib/motion';
import styles from './App.module.scss';

const MENU_SLIDE_MS = 450;

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((open) => !open);
    pauseMotion(MENU_SLIDE_MS);
  };

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    pauseMotion(MENU_SLIDE_MS);
  }, []);

  return (
    <div className={styles.appContainer}>
      <PixelWorld />
      <CustomCursor />

      <Header toggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />
      <Menu isOpen={isMenuOpen} onClose={closeMenu} />

      <main className={`${styles.mainContent} ${isMenuOpen ? styles.contentShift : ''}`}>
        <NPC />
        <Home />
        <Portfolio />
        <About />
        <Contact />
      </main>
    </div>
  );
}

export default App;

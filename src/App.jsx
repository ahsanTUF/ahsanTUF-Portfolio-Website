import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header/Header';
import Menu from './components/Navigation/Menu';
import Home from './components/Sections/Home';
import Portfolio from './components/Sections/Portfolio';
import About from './components/Sections/About';
import Contact from './components/Sections/Contact';
import TextureOverlay from './components/Visuals/TextureOverlay';
import NPC from './components/Visuals/NPC';
import CustomCursor from './components/Visuals/CustomCursor';
import LiquidFilters from './components/Visuals/LiquidFilters';
import styles from './App.module.scss';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isResizing, setIsResizing] = useState(false);

  const resizeTimer = useRef(null);

  // Pause Protocol: mark the layout as resizing while the menu moves.
  const startResize = useCallback(() => {
    clearTimeout(resizeTimer.current);
    setIsResizing(true);
    resizeTimer.current = setTimeout(() => setIsResizing(false), 450);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((open) => !open);
    startResize();
  };

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    startResize();
  }, [startResize]);

  useEffect(() => () => clearTimeout(resizeTimer.current), []);

  return (
    <MotionConfig reducedMotion="user">
    <div className={styles.appContainer}>
      <TextureOverlay />
      <LiquidFilters />
      <CustomCursor />


      <Header toggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />
      <Menu isOpen={isMenuOpen} onClose={closeMenu} />

      <main className={`
        ${styles.mainContent} 
        ${isMenuOpen ? styles.contentShift : ''} 
        ${isResizing ? 'resizing' : ''}
      `}>
        <NPC />
        <Home />
        <Portfolio />
        <About />
        <Contact />
      </main>
    </div>
    </MotionConfig>
  );
}

export default App;

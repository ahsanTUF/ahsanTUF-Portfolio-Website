import React, { useState } from 'react';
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

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsResizing(true);
    setTimeout(() => setIsResizing(false), 450);
  };

  return (
    <div className={styles.appContainer}>
      <TextureOverlay />
      <LiquidFilters />
      <CustomCursor />


      <Header toggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />
      <Menu isOpen={isMenuOpen} />

      <main className={`
        ${styles.mainContent} 
        ${isMenuOpen ? styles.contentShift : ''} 
        ${isResizing ? 'resizing' : ''}
      `}>
        <NPC /> {/* Moved INSIDE to allow float/shape-outside text wrapping */}
        <Home />
        <Portfolio />
        <About />
        <Contact />
      </main>
    </div>
  );
}

export default App;

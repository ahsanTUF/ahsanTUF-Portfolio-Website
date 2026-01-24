import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Menu.module.scss';

const Menu = ({ isOpen }) => {
    const [isPortfolioOpen, setIsPortfolioOpen] = React.useState(false);

    const sidebarVariants = {
        closed: {
            x: '-100%',
            transition: { type: "spring", stiffness: 400, damping: 40 }
        },
        open: {
            x: 0,
            transition: { type: "spring", stiffness: 400, damping: 40, staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        closed: { x: -20, opacity: 0 },
        open: { x: 0, opacity: 1 }
    };

    const subMenuVariants = {
        collapsed: { height: 0, opacity: 0 },
        expanded: { height: 'auto', opacity: 1, transition: { duration: 0.3 } }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.nav
                    className={styles.menuContainer}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={sidebarVariants}
                >
                    <ul className={styles.menuList}>
                        <motion.li className={styles.menuItem} variants={itemVariants}>
                            <a href="#home" className={styles.link}>HOME</a>
                        </motion.li>

                        {/* Portfolio Dropdown */}
                        <motion.li className={styles.menuItem} variants={itemVariants}>
                            <div
                                className={styles.link}
                                onClick={() => setIsPortfolioOpen(!isPortfolioOpen)}
                            >
                                PORTFOLIO {isPortfolioOpen ? '[-]' : '[+]'}
                            </div>

                            <AnimatePresence>
                                {isPortfolioOpen && (
                                    <motion.ul
                                        className={styles.subMenu}
                                        initial="collapsed"
                                        animate="expanded"
                                        exit="collapsed"
                                        variants={subMenuVariants}
                                    >
                                        <li><a href="#3d">3D ART</a></li>
                                        <li><a href="#vfx">VFX // MOTION</a></li>
                                        <li><a href="#sound">SOUND DESIGN</a></li>
                                        <li><a href="#games">GAME DEV</a></li>
                                    </motion.ul>
                                )}
                            </AnimatePresence>
                        </motion.li>

                        <motion.li className={styles.menuItem} variants={itemVariants}>
                            <a href="#about" className={styles.link}>ABOUT</a>
                        </motion.li>

                        <motion.li className={styles.menuItem} variants={itemVariants}>
                            <a href="#contact" className={styles.link}>CONTACT</a>
                        </motion.li>
                    </ul>
                </motion.nav>
            )}
        </AnimatePresence>
    );
};

export default Menu;

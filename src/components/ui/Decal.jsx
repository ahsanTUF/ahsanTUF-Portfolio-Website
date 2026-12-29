import React from 'react';
import styles from './Decal.module.scss';

// A small slanted sticker with a word on it
const Decal = ({ className = '', children }) => <span className={`${styles.decal} ${className}`}>{children}</span>;

export default Decal;

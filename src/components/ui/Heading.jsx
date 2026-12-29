import React from 'react';
import styles from './Heading.module.scss';

// A section's title. Slashes in it take the section's colour.
const Heading = ({ children }) => (
    <h2 className={styles.heading}>
        {children.split('//').map((part, i) => (
            <React.Fragment key={part}>{i > 0 && <span className={styles.slashes}>{'//'}</span>}{part}</React.Fragment>
        ))}
    </h2>
);

export default Heading;

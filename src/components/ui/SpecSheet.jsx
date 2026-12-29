import React from 'react';
import styles from './SpecSheet.module.scss';

// A list of parts, like the one next to a car in a tuning magazine.
//   rows  [{ label, value }]
const SpecSheet = ({ rows }) => (
    <dl className={styles.sheet}>
        {rows.map(({ label, value }) => (
            <div key={label} className={styles.row}>
                <dt>{label}</dt>
                <dd>{value}</dd>
            </div>
        ))}
    </dl>
);

export default SpecSheet;

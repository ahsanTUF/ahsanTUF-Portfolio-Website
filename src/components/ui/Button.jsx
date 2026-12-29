import React from 'react';
import styles from './Button.module.scss';

// The main thing to press. With `href` it is a link, otherwise a button.
const Button = ({ href, className = '', children, ...rest }) => {
    const Tag = href ? 'a' : 'button';
    return <Tag href={href} className={`${styles.button} ${className}`} {...rest}>{children}</Tag>;
};

export default Button;

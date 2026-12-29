import React, { useState } from 'react';
import styles from './Contact.module.scss';
import GlitchText from '../Visuals/GlitchText';

// Add a line here to show another profile.
const SOCIAL_LINKS = [
    { label: 'GITHUB', url: 'https://github.com/ahsanTUF' },
];

const Contact = () => {
    const [status, setStatus] = useState('');

    // No form service is connected yet, so say so and keep what the visitor typed.
    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('LINK_OFFLINE: this form is not connected yet. Your message was not sent.');
    };

    return (
        <section id="contact" className={styles.contactSection}>

            <div className={styles.titleWrapper}>
                <GlitchText text="ESTABLISH_LINK" as="h2" className={styles.sectionTitle} />
            </div>

            <div className={styles.formContainer}>
                <form onSubmit={handleSubmit}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="contact-name">// YOUR_IDENTITY</label>
                        <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder="Enter Name..." />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="contact-email">// COMM_CHANNEL</label>
                        <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="Enter Email..." />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="contact-message">// TRANSMISSION_DATA</label>
                        <textarea id="contact-message" name="message" required placeholder="Type your message here..." />
                    </div>

                    <button type="submit" className={styles.submitBtn}>
                        SEND_MESSAGE [ENTER]
                    </button>
                    <p className={styles.formStatus} role="status">{status}</p>
                </form>
            </div>

            <div className={styles.socialLinks}>
                {SOCIAL_LINKS.map(({ label, url }) => (
                    <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
                ))}
            </div>

        </section>
    );
};

export default Contact;

import React, { useState } from 'react';
import styles from './Contact.module.scss';
import GlitchText from '../Visuals/GlitchText';
import Slime from '../Fx/Slime';
import { SOCIAL_LINKS, WEB3FORMS_KEY } from '../../config';

const Contact = () => {
    const [status, setStatus] = useState('');
    const [isSending, setIsSending] = useState(false);

    // Whatever goes wrong, the visitor's text stays in the form.
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSending) return;
        if (!WEB3FORMS_KEY) {
            setStatus('This form is not connected to anything yet, so nothing was sent. Please use one of the links below.');
            return;
        }

        const form = e.currentTarget;
        const data = new FormData(form);
        data.append('access_key', WEB3FORMS_KEY);
        data.append('subject', 'New message from your portfolio');

        setIsSending(true);
        setStatus('');
        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: data,
                signal: AbortSignal.timeout(15000),
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message);
            form.reset();
            setStatus('It sent, and now it is in my inbox. Thank you for writing to me.');
        } catch {
            setStatus('It did not send. What you wrote is still in the box, so you do not have to type it again. You can try once more, or use one of the links below.');
        } finally {
            setIsSending(false);
        }
    };

    return (
        <section id="contact" className={styles.contactSection} data-solid>
            <Slime reach={130} seed={8} />

            <div className={styles.titleWrapper}>
                <GlitchText text="TALK TO ME" as="h2" className={styles.sectionTitle} />
            </div>

            <div className={styles.formContainer}>
                <p className={styles.intro}>This goes to my actual email inbox, and I read it there. If you want me to reply, please check that your email is spelled correctly, because that is the only way I have of finding you again.</p>
                <form onSubmit={handleSubmit}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="contact-name">Your name</label>
                        <input id="contact-name" name="name" type="text" autoComplete="name" required />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="contact-email">Your email</label>
                        <input id="contact-email" name="email" type="email" autoComplete="email" required />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="contact-message">What do you want to say?</label>
                        <textarea id="contact-message" name="message" required />
                    </div>

                    {/* Honeypot: people never see it, bots tick it */}
                    <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />

                    <button type="submit" className={styles.submitBtn} disabled={isSending}>
                        {isSending ? 'SENDING IT...' : 'SEND IT'}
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

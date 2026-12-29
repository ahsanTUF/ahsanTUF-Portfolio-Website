import React, { useState } from 'react';
import styles from './Contact.module.scss';
import Button from '../ui/Button';
import Heading from '../ui/Heading';
import Section from '../ui/Section';
import { SOCIAL_LINKS, WEB3FORMS_KEY } from '../../config';

const FIELDS = [
    { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    { name: 'message', label: 'Message' },
];

const Contact = ({ id, accent }) => {
    const [status, setStatus] = useState('');
    const [isSending, setIsSending] = useState(false);

    // Whatever goes wrong, the visitor's text stays in the form.
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSending) return;
        if (!WEB3FORMS_KEY) {
            setStatus("This form isn't connected yet, so nothing was sent. Please use one of the links instead.");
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
            setStatus('Sent. Thanks for the message.');
        } catch {
            setStatus("It didn't send. Your message is still here, so you can try again or use one of the links.");
        } finally {
            setIsSending(false);
        }
    };

    return (
        <Section id={id} accent={accent}>
            <div className={styles.columns}>
                <div>
                    <Heading>TALK TO ME</Heading>
                    <p className={styles.intro}>Got a project, a question or feedback? This goes straight to my inbox.</p>
                    <ul className={styles.links}>
                        {SOCIAL_LINKS.map(({ label, url }) => (
                            <li key={label}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>
                        ))}
                    </ul>
                </div>

                <form className={styles.form} onSubmit={handleSubmit}>
                    {FIELDS.map(({ label, type, ...field }) => {
                        const Tag = type ? 'input' : 'textarea';
                        return (
                            <label key={field.name}>
                                {label}
                                <Tag type={type} rows={type ? undefined : 5} required {...field} />
                            </label>
                        );
                    })}

                    {/* Honeypot: people never see it, bots tick it */}
                    <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" hidden />

                    <Button type="submit" disabled={isSending}>{isSending ? 'Sending...' : 'Send'}</Button>
                    <p className={styles.status} role="status">{status}</p>
                </form>
            </div>
        </Section>
    );
};

export default Contact;

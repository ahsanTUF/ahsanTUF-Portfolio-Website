import React from 'react';
import styles from './Contact.module.scss';
import GlitchText from '../Visuals/GlitchText';

const Contact = () => {
    return (
        <section id="contact" className={styles.contactSection}>

            <div className={styles.titleWrapper}>
                <GlitchText text="ESTABLISH_LINK" as="h2" className={styles.sectionTitle} />
            </div>

            <div className={styles.formContainer}>
                <form>
                    <div className={styles.inputGroup}>
                        <label>// YOUR_IDENTITY</label>
                        <input type="text" placeholder="Enter Name..." />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>// COMM_CHANNEL</label>
                        <input type="email" placeholder="Enter Email..." />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>// TRANSMISSION_DATA</label>
                        <textarea placeholder="Type your message here..." />
                    </div>

                    <button type="submit" className={styles.submitBtn}>
                        SEND_MESSAGE [ENTER]
                    </button>
                </form>
            </div>

            <div className={styles.socialLinks}>
                <a href="#">LINKEDIN</a>
                <a href="#">GITHUB</a>
                <a href="#">TWITTER</a>
                <a href="#">INSTAGRAM</a>
            </div>

        </section>
    );
};

export default Contact;

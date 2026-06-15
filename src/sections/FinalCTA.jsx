import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { conference, registration } from '../data';
import styles from './FinalCTA.module.css';

function useRegistrationStatus(targetISO) {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60000); // check every minute is fine here
    return () => clearInterval(id);
  }, []);

  return Date.now() >= target;
}

export default function FinalCTA() {
  const isOpen = useRegistrationStatus(registration.openTime);

  const heading = isOpen ? 'Ready to Represent?' : 'Stay in the Loop';
  const body = isOpen
    ? 'Applications are now open. Secure your committee seat and join delegates from across the country.'
    : 'Follow us on Instagram for the latest updates, announcements, and behind-the-scenes content.';

  return (
    <section className={styles.section}>
      <div className={styles.orb} />
      <div className={styles.inner}>
        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          {heading}
        </motion.h2>
        <motion.p
          className={styles.body}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {body}
        </motion.p>
        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {isOpen ? (
            <>
              <Link to="/register" className={styles.btnPrimary}>
                Apply Now
              </Link>
              <a
                href={conference.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSecondary}
              >
                Follow on Instagram
              </a>
            </>
          ) : (
            <a
              href={conference.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              Follow on Instagram
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}

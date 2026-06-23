import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { conference, registration } from '../data';
import styles from './Hero.module.css';

function useRegistrationStatus(targetISO) {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  return Date.now() >= target;
}

export default function Hero() {
  const isOpen = useRegistrationStatus(registration.openTime);

  const primaryCta = { label: 'Register Now', to: '/register' };

  const openDate = new Date(registration.openTime);
  const registrationDateStr = openDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
        <div className={styles.grid} />
      </div>

      <div className={styles.content}>
        <motion.div
          className={styles.title}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span className={styles.titleSub}>Shah International School Presents</span>
          <h1 className={styles.titleMain}>
            SIPS MUN<span className={styles.titleYear}>2026</span>
          </h1>
        </motion.div>

        <motion.p
          className={styles.dateOnly}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          {conference.dates}
        </motion.p>

        <motion.div
          className={styles.regBanner}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {isOpen ? (
            <span className={styles.regBannerOpen}>Delegate Applications Open</span>
          ) : (
            <span className={styles.regBannerSoon}>
              Delegate Applications Opening Soon
            </span>
          )}
        </motion.div>

        <motion.div
          className={styles.poweredBy}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <span className={styles.poweredText}>Powered by</span>
          <a href="https://altior.in" target="_blank" rel="noopener noreferrer" className={styles.poweredLink}>
            <img src="/assets/altior.webp" className={styles.altiorLogo} alt="Altior Group" width="128" height="155" />
          </a>
        </motion.div>

        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link to={primaryCta.to} className="btn-primary">
            {primaryCta.label}
          </Link>
          <a
            href={conference.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Follow on Instagram
          </a>
        </motion.div>

      </div>
    </section>
  );
}

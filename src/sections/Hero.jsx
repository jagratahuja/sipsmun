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

function useCountdown(targetISO) {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = target - now;
  if (diff <= 0) return 'Registrations Closing Soon';

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const totalHours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  if (days >= 2) {
    return `Registration closing in ${days} days ${hours} hours ${minutes} min`;
  }
  return `Registration closing in ${totalHours} hours ${minutes} min ${seconds} sec`;
}

export default function Hero() {
  const isOpen = useRegistrationStatus(registration.openTime);
  const countdownText = useCountdown('2026-07-20T23:59:59+05:30');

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
            <span className={styles.regBannerOpen}>{countdownText}</span>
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
          <Link to="/brochure" className="btn-secondary">
            View Brochure
          </Link>
        </motion.div>

        <motion.div
          className={styles.igWrapper}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <a
            href={conference.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.igLink}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            Follow on Instagram
          </a>
        </motion.div>

      </div>
    </section>
  );
}

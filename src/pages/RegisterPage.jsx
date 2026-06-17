import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { registration, conference } from '../data';
import styles from './RegisterPage.module.css';

function useCountdown(targetISO) {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  const isOpen = diff === 0;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isOpen };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

export default function RegisterPage() {
  const { days, hours, minutes, seconds, isOpen } = useCountdown(registration.openTime);

  const openDate = new Date(registration.openTime);
  const formattedDate = openDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const formattedTime = openDate.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  });

  return (
    <div className={styles.page}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
      </div>

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className={styles.label}>
          {conference.name}
        </span>

        <h1 className={styles.heading}>Delegate Applications</h1>

        {!isOpen ? (
          <>
            <p className={styles.subtitle}>Applications open in</p>

            <div className={styles.timer}>
              {days > 0 && (
                <div className={styles.timerUnit}>
                  <span className={styles.timerValue}>{pad(days)}</span>
                  <span className={styles.timerLabel}>Days</span>
                </div>
              )}
              <div className={styles.timerUnit}>
                <span className={styles.timerValue}>{pad(hours)}</span>
                <span className={styles.timerLabel}>Hours</span>
              </div>
              <div className={styles.timerUnit}>
                <span className={styles.timerValue}>{pad(minutes)}</span>
                <span className={styles.timerLabel}>Min</span>
              </div>
              <div className={styles.timerUnit}>
                <span className={styles.timerValue}>{pad(seconds)}</span>
                <span className={styles.timerLabel}>Sec</span>
              </div>
            </div>

            <div className={styles.meta}>
              <div className={styles.metaItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>{formattedDate}</span>
              </div>
              <div className={styles.metaItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>{formattedTime}</span>
              </div>
            </div>
          </>
        ) : (
          <>
            <p className={styles.subtitleOpen}>
              Delegate Applications Are Now Open
            </p>

            <p className={styles.body}>
              Secure your committee seat and join delegates from across the country
              at {conference.name}.
            </p>

            <div className={styles.statusBadgeOpen}>
              <span className={styles.statusDotOpen} />
              <span>Registration Open</span>
            </div>
          </>
        )}

        <div className={styles.buttonGroup}>
          {isOpen ? (
            <>
              <a
                href={registration.individualFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ width: '100%', maxWidth: '320px' }}
              >
                Individual Registration
              </a>
              <a
                href={registration.institutionalFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ width: '100%', maxWidth: '320px' }}
              >
                Institutional Registration
              </a>
            </>
          ) : (
            <>
              <Link
                to="/coming-soon?title=Individual+Registration&message=The+delegate+application+form+will+be+available+here+shortly."
                className="btn-primary"
                style={{ width: '100%', maxWidth: '320px' }}
              >
                Individual Registration
              </Link>
              <Link
                to="/coming-soon?title=Institutional+Registration&message=The+delegate+application+form+will+be+available+here+shortly."
                className="btn-secondary"
                style={{ width: '100%', maxWidth: '320px' }}
              >
                Institutional Registration
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

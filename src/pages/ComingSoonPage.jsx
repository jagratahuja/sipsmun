import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import styles from './ComingSoonPage.module.css';

const defaults = {
  title: 'Coming Soon',
  message: 'This section is currently being prepared. Please check back later for updates.',
};

export default function ComingSoonPage({ defaultTitle, defaultMessage }) {
  const [params] = useSearchParams();
  const title = params.get('title') || defaultTitle || defaults.title;
  const message = params.get('message') || defaultMessage || defaults.message;

  return (
    <div className={styles.page}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
      </div>

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className={styles.iconWrap}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>

        <h1 className={styles.heading}>{title}</h1>
        <p className={styles.body}>{message}</p>

        <div className={styles.actions}>
          <Link to="/" className={styles.btnPrimary}>
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

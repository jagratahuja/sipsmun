import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { conference } from '../data';
import styles from './BrochurePage.module.css';

export default function BrochurePage() {
  // When the PDF is ready, set this to the file path or URL
  const brochurePdf = null;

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
        <span className={styles.label}>{conference.name}</span>
        <h1 className={styles.heading}>Conference Brochure</h1>

        <div className={styles.card}>
          <div className={styles.cardIcon}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>

          <p className={styles.cardBody}>
            The official conference brochure contains committee details, delegate
            guidelines, registration information, and everything you need to
            prepare for {conference.name}.
          </p>

          {brochurePdf ? (
            <a
              href={brochurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Brochure
            </a>
          ) : (
            <Link
              to="/coming-soon?title=Brochure+Coming+Soon&message=The+official+conference+brochure+is+being+finalized+and+will+be+available+for+download+shortly."
              className={styles.btnPrimary}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Brochure
            </Link>
          )}

          <span className={styles.status}>
            {brochurePdf ? 'Available for download' : 'Coming Soon'}
          </span>
        </div>

        <Link to="/" className={styles.backLink}>
          ← Back to Home
        </Link>
      </motion.div>
    </div>
  );
}

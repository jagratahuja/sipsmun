import { motion } from 'framer-motion';
import { SITE_STAGE } from '../data';
import styles from './Resources.module.css';

export default function Resources() {
  return (
    <section className={styles.section} id="resources">
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.label}>Resources</span>
          <h2 className={styles.heading}>Delegate Resources</h2>
        </motion.div>

        {SITE_STAGE === 'A' && (
          <motion.div
            className={styles.soon}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.soonIcon}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <h3 className={styles.soonTitle}>Registration Opening Soon</h3>
            <p className={styles.soonBody}>
              The conference brochure and registration details will be available soon.
              Follow us on Instagram for updates.
            </p>
          </motion.div>
        )}

        {(SITE_STAGE === 'B' || SITE_STAGE === 'C') && (
          <div className={styles.cards}>
            <div className={styles.resCard}>
              <span className={styles.resIcon}>📄</span>
              <span className={styles.resName}>Conference Brochure</span>
              <a href="#" className={styles.dlBtn}>Available Soon</a>
            </div>
            {SITE_STAGE === 'C' && (
              <div className={styles.resCard}>
                <span className={styles.resIcon}>✏️</span>
                <span className={styles.resName}>Delegate Registration</span>
                <a href="#" className={styles.applyBtn}>Apply Now</a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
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

        <div className={styles.cards}>
          <div className={styles.resCard}>
            <span className={styles.resIcon}>📄</span>
            <span className={styles.resName}>Conference Brochure</span>
            <Link to="/brochure" className={styles.applyBtn}>View Brochure</Link>
          </div>
          <div className={styles.resCard}>
            <span className={styles.resIcon}>✏️</span>
            <span className={styles.resName}>Delegate Registration</span>
            <Link to="/register" className={styles.applyBtn}>Apply Now</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

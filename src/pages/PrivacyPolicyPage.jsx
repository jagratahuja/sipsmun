import { motion } from 'framer-motion';
import styles from './PrivacyPolicyPage.module.css';

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page}>
      <motion.section
        className={styles.hero}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className={styles.label}>Legal</span>
        <h1 className={styles.heading}>Privacy Policy</h1>
        <p className={styles.sub}>Placeholder policy page for launch preparation.</p>
      </motion.section>

      <section className={styles.content}>
        <div className={styles.card}>
          <h2>Coming Soon</h2>
          <p>
            The final privacy policy will be added after the official brochure release and
            school review cycle.
          </p>
        </div>
      </section>
    </div>
  );
}
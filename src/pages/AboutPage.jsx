import { motion } from 'framer-motion';
import styles from './AboutPage.module.css';

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <motion.section
        className={styles.hero}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className={styles.label}>Coming Soon</span>
        <h1 className={styles.heading}>About</h1>
        <p className={styles.sub}>A detailed about page will be added tomorrow.</p>
      </motion.section>

      <section className={styles.content}>
        <div className={styles.card}>
          <h2>Placeholder</h2>
          <p>
            This page is reserved for the expanded conference overview and official story,
            which will be added once the content is finalized.
          </p>
        </div>
      </section>
    </div>
  );
}
import { motion } from 'framer-motion';
import styles from './Overview.module.css';

export default function Overview() {
  return (
    <section className={styles.section} id="overview">
      <div className={styles.inner}>
        <motion.span
          className={styles.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          About the Conference
        </motion.span>
        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Where Future Diplomats{' '}
          <span className={styles.accent}>Shape the World</span>
        </motion.h2>
        <motion.p
          className={styles.body}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          SIPS MUN 2026 is Shah International School's flagship Model United Nations
          conference — a two-day platform bringing together 400 delegates from 30+
          schools to debate, collaborate, and craft resolutions on the world's most
          pressing issues.
        </motion.p>
      </div>
    </section>
  );
}

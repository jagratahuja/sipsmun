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
          Hosted by Shah International School, SIPS MUN 2026 is a two-day Model United Nations
          conference designed to foster critical thinking, meaningful dialogue, and informed debate.
          Bringing together delegates from across institutions, the conference aims to create an
          environment where ideas are challenged, perspectives are broadened, and future leaders are shaped.
        </motion.p>
      </div>
    </section>
  );
}

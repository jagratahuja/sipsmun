import { motion } from 'framer-motion';
import { timeline } from '../data';
import styles from './Timeline.module.css';

export default function Timeline() {
  return (
    <section className={styles.section} id="timeline">
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.label}>Schedule</span>
          <h2 className={styles.heading}>Timeline (Tentative)</h2>
        </motion.div>

        <div className={styles.track}>
          {timeline.map((item, i) => (
            <motion.div
              key={item.label}
              className={styles.row}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ '--accent': item.accent }}
            >
              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.dot} />
                  <span className={styles.milDate}>{item.date}</span>
                </div>
                <div className={styles.content}>
                  <span className={styles.milLabel}>{item.label}</span>
                  <span className={styles.milSub}>Milestone</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

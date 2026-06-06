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
        <span className={styles.label}>About the Conference</span>
        <h1 className={styles.heading}>SIPS MUN 2026</h1>
        <p className={styles.sub}>Shah International School Model United Nations</p>
      </motion.section>

      <section className={styles.content}>
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2>Our Vision</h2>
          <p>
            SIPS MUN 2026 is the premier Model United Nations conference hosted by Shah International School.
            Designed as a rigorous simulation of global diplomacy, the conference provides a two-day platform
            bringing together young delegates to debate, collaborate, and formulate resolutions on today's most
            pressing international issues.
          </p>
        </motion.div>

        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2>Conference Partner</h2>
          <p>
            We are proud to collaborate with our official Conference Partner, <strong>Altior Group</strong>. Altior Group provides vital support and expertise to help realize the vision of SIPS MUN 2026, training future leaders and delegates in public speaking, international relations, and diplomacy.
          </p>
          <div className={styles.partnerLinks}>
            <a href="https://altior.in" target="_blank" rel="noopener noreferrer" className={styles.partnerLink}>
              Visit Website
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
            <a href="https://www.instagram.com/altiorgroup/" target="_blank" rel="noopener noreferrer" className={styles.partnerLink}>
              Follow Altior Group
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
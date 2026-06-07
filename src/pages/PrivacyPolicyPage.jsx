import { motion } from 'framer-motion';
import { conference, privacyPolicy, school } from '../data';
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
        <span className={styles.label}>Legal and Privacy</span>
        <h1 className={styles.heading}>Privacy Policy</h1>
        <p className={styles.sub}>
          How {conference.name} intends to handle conference information shared
          by delegates, schools, parents, and visitors.
        </p>
        <div className={styles.meta}>
          <span>Hosted by {school.name}</span>
          <span>Last updated: June 2026</span>
        </div>
      </motion.section>

      <section className={styles.content}>
        <motion.article
          className={styles.notice}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.45 }}
        >
          <h2>Conference Privacy Statement</h2>
          <p>
            This page provides a working privacy policy for the SIPS MUN 2026
            website. Final legal and operational review should be completed once
            registration forms, contact details, and data handling workflows are
            confirmed.
          </p>
        </motion.article>

        <div className={styles.policyGrid}>
          {privacyPolicy.map((section, index) => (
            <motion.article
              className={styles.card}
              key={section.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
            >
              <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

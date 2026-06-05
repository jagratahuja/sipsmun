import { motion } from 'framer-motion';
import { conference, SITE_STAGE } from '../data';
import styles from './FinalCTA.module.css';

const configs = {
  A: {
    heading: 'Stay in the Loop',
    body: 'Follow us on Instagram for the latest updates, announcements, and behind-the-scenes content.',
    primary: { label: 'Follow on Instagram', href: conference.instagram, ext: true },
    secondary: null,
  },
  B: {
    heading: 'Get the Brochure',
    body: 'Download the official conference brochure for all committee details, delegate guidelines, and registration information.',
    primary: { label: 'Download Brochure', href: '#resources', ext: false },
    secondary: { label: 'Follow on Instagram', href: conference.instagram, ext: true },
  },
  C: {
    heading: 'Ready to Represent?',
    body: 'Applications are now open. Secure your committee seat and join 400 delegates from across the country.',
    primary: { label: 'Apply Now', href: '#resources', ext: false },
    secondary: { label: 'Download Brochure', href: '#resources', ext: false },
  },
};

const cfg = configs[SITE_STAGE];

export default function FinalCTA() {
  return (
    <section className={styles.section}>
      <div className={styles.orb} />
      <div className={styles.inner}>
        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          {cfg.heading}
        </motion.h2>
        <motion.p
          className={styles.body}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {cfg.body}
        </motion.p>
        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a
            href={cfg.primary.href}
            target={cfg.primary.ext ? '_blank' : undefined}
            rel={cfg.primary.ext ? 'noopener noreferrer' : undefined}
            className={styles.btnPrimary}
          >
            {cfg.primary.label}
          </a>
          {cfg.secondary && (
            <a
              href={cfg.secondary.href}
              target={cfg.secondary.ext ? '_blank' : undefined}
              rel={cfg.secondary.ext ? 'noopener noreferrer' : undefined}
              className={styles.btnSecondary}
            >
              {cfg.secondary.label}
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}

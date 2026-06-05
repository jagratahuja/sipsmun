import { motion } from 'framer-motion';
import { conference, SITE_STAGE } from '../data';
import styles from './Hero.module.css';

const ctas = {
  A: { primary: { label: 'Explore Conference', href: '#overview' },    secondary: { label: 'Follow on Instagram', href: conference.instagram, ext: true } },
  B: { primary: { label: 'Download Brochure',  href: '#resources' },   secondary: { label: 'Follow on Instagram', href: conference.instagram, ext: true } },
  C: { primary: { label: 'Apply Now',          href: '#resources' },   secondary: { label: 'Download Brochure',  href: '#resources', ext: false } },
};
const cta = ctas[SITE_STAGE];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
        <div className={styles.grid} />
      </div>

      <div className={styles.content}>
        <motion.div
          className={styles.badge}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className={styles.dot} />
          {conference.dates}
        </motion.div>

        <motion.div
          className={styles.title}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className={styles.titleSub}>Shah International School Presents</span>
          <span className={styles.titleMain}>SIPS MUN</span>
          <span className={styles.titleYear}>2026</span>
        </motion.div>

        <motion.p
          className={styles.venue}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {conference.venue}&ensp;·&ensp;{conference.dates}
        </motion.p>

        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          <a href={cta.primary.href} className={styles.btnPrimary}>
            {cta.primary.label}
          </a>
          <a
            href={cta.secondary.href}
            target={cta.secondary.ext ? '_blank' : undefined}
            rel={cta.secondary.ext ? 'noopener noreferrer' : undefined}
            className={styles.btnSecondary}
          >
            {cta.secondary.label}
          </a>
        </motion.div>

        <motion.div
          className={styles.scrollHint}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <div className={styles.scrollLine} />
          <span>Scroll</span>
        </motion.div>
      </div>
    </section>
  );
}

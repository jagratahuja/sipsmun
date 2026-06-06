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
          className={styles.title}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span className={styles.titleSub}>Shah International School Presents</span>
          <span className={styles.titleMain}>SIPS MUN</span>
          <span className={styles.titleYear}>2026</span>
        </motion.div>

        <motion.p
          className={styles.dateOnly}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          {conference.dates}
        </motion.p>

        <motion.div
          className={styles.poweredBy}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <span className={styles.poweredText}>Powered by</span>
          <a href="https://altior.in" target="_blank" rel="noopener noreferrer" className={styles.poweredLink}>
            <img src="/assets/altior.webp" className={styles.altiorLogo} alt="Altior Group" />
          </a>
        </motion.div>

        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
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

      </div>
    </section>
  );
}

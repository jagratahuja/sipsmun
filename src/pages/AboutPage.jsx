import { motion } from 'framer-motion';
import { conference, partner, school } from '../data';
import styles from './AboutPage.module.css';

const highlights = [
  { value: '400+', label: 'Expected Delegates' },
  { value: '30+', label: 'Schools To Be Invited' },
  { value: '5', label: 'Committees' },
  { value: '2', label: 'Conference Days' },
];

const principles = [
  'Delegate preparation rooted in research, diplomacy, and respectful debate.',
  'Committees designed for students across different levels of MUN experience.',
  'A first-edition conference built with care, clarity, and school-led ownership.',
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <motion.section
        className={styles.hero}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.heroCopy}>
          <span className={styles.label}>Hosted by {school.name}</span>
          <h1 className={styles.heading}>{conference.name}</h1>
          <p className={styles.sub}>
            A two-day Model United Nations conference shaped for informed debate,
            responsible leadership, and a confident first edition.
          </p>
          <div className={styles.meta}>
            <span>{conference.dates}</span>
            <span>{conference.venue}</span>
          </div>
        </div>

        <div className={styles.logoPanel} aria-label={`${school.name} logo`}>
          <img src="/assets/School Logo-Photoroom.png" alt={school.name} />
        </div>
      </motion.section>

      <section className={styles.content}>
        <motion.div
          className={styles.intro}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.kicker}>About the Conference</span>
          <h2>Built for the first edition of SIPS MUN.</h2>
          <p>
            SIPS MUN 2026 is the Model United Nations conference hosted by Shah
            International School. The conference brings students into structured
            committee simulations where they research global issues, represent
            assigned positions, negotiate with peers, and develop resolutions
            through formal debate.
          </p>
          <p>
            As the first edition, the conference is focused on establishing a
            strong foundation: clear delegate experience, credible committees,
            organized communication, and an environment that reflects the
            discipline expected from a school-led diplomatic platform.
          </p>
        </motion.div>

        {/* Prominent partner banner — directly after the intro */}
        <motion.article
          className={styles.partnerBanner}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
        >
          <div className={styles.partnerBannerInner}>
            <div className={styles.partnerLogoWrap}>
              <img
                src="/assets/altior.webp"
                alt="Altior Group"
                className={styles.partnerLogo}
              />
            </div>
            <p className={styles.partnerDesc}>
              SIPS MUN 2026 is powered by{' '}
              <strong>Altior Group</strong>, supporting the conference through
              strategic guidance, outreach, and operational expertise, while
              Shah International School proudly serves as the host institution
              and primary identity of the event.
            </p>
            <div className={styles.partnerLinks}>
              <a
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.partnerLinkPrimary}
              >
                Visit Altior
              </a>
              <a
                href={partner.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.partnerLinkSecondary}
              >
                Altior on Instagram
              </a>
            </div>
          </div>
        </motion.article>

        <div className={styles.statsGrid}>
          {highlights.map((item, index) => (
            <motion.div
              className={styles.statCard}
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </motion.div>
          ))}
        </div>

        <div className={styles.split}>
          <motion.article
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
          >
            <h2>Conference Intent</h2>
            <p>
              The conference is intended to help delegates move beyond public
              speaking alone. It asks them to read carefully, listen actively,
              respond with evidence, and work toward negotiated outcomes in a
              formal committee setting.
            </p>
          </motion.article>

          <motion.article
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <h2>What Guides It</h2>
            <ul>
              {principles.map((principle) => (
                <li key={principle}>{principle}</li>
              ))}
            </ul>
          </motion.article>
        </div>

        {/* ── Official Messages ── */}
        <motion.div
          className={styles.messagesHeader}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.kicker}>Official Messages</span>
          <h2>Words from Our Leadership</h2>
        </motion.div>

        <div className={styles.messagesGrid}>
          {[
            { role: "Principal", name: 'Name to be announced', designation: 'Principal, Shah International School' },
            { role: 'Faculty Advisors', name: 'Names to be announced', designation: 'Faculty Advisors' },
            { role: 'Conference Coordinators', name: 'Names to be announced', designation: 'Conference Coordinators' },
          ].map((person, index) => (
            <motion.article
              key={person.role}
              className={styles.messageCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className={styles.messageAvatar}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div className={styles.messageInfo}>
                <h3 className={styles.messageRole}>{person.role}</h3>
                <span className={styles.messageName}>{person.name}</span>
                <span className={styles.messageDesignation}>{person.designation}</span>
              </div>
              <p className={styles.messageText}>Message coming soon</p>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

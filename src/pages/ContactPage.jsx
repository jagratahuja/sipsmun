import { motion } from 'framer-motion';
import { conference } from '../data';
import styles from './ContactPage.module.css';

const schoolWebsite = 'https://shahinternationalschool.com/';
const mapsUrl = 'https://maps.app.goo.gl/GoNZDtER55RnmSmg7';
const schoolAddress = 'Shah International School, Kanshi Ram Shah Marg, Paschim Marg, Next to Kendriya Vidyalaya, Ambica Vihar, Paschim Vihar, Delhi 110087';

const items = [
  {
    label: 'Address',
    value: schoolAddress,
    href: mapsUrl,
    placeholder: false,
    address: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'Coming Soon',
    placeholder: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: 'Coming Soon',
    placeholder: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 12.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    value: conference.instagramHandle,
    href: conference.instagram,
    placeholder: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    label: 'School Website',
    value: 'Visit official website',
    href: schoolWebsite,
    placeholder: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
      </svg>
    ),
  },
  {
    label: 'Directions',
    value: 'Open Google Maps',
    href: mapsUrl,
    placeholder: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10z" />
        <path d="M12 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  const normalItems = items.filter(i => i.label !== 'School Website' && i.label !== 'Directions');
  const footerPair = items.filter(i => i.label === 'School Website' || i.label === 'Directions');

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <motion.div
          className={styles.heroInner}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.label}>Get in Touch</span>
          <h1 className={styles.heading}>Contact</h1>
          <p className={styles.sub}>Have questions? Reach out and we'll get back to you.</p>
        </motion.div>
      </div>

      <div className={styles.content}>
        <div className={styles.cards}>
          {normalItems.map((item, i) => (
            <motion.div
              key={item.label}
              className={`${styles.card} ${item.placeholder ? styles.cardDim : ''} ${item.address ? styles.addressCard : ''}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className={styles.cardIcon}>{item.icon}</div>
              <div className={styles.cardInfo}>
                <span className={styles.cardLabel}>{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.cardValue} ${styles.cardValueLink} ${item.address ? styles.cardAddress : ''}`}
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className={`${styles.cardValue} ${item.placeholder ? styles.cardValueMuted : ''}`}>
                    {item.value}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Centered row for School Website and Directions */}
        {footerPair.length > 0 && (
          <div className={styles.centerRow}>
            {footerPair.map((item, i) => (
              <motion.div
                key={item.label}
                className={`${styles.card} ${item.placeholder ? styles.cardDim : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className={styles.cardIcon}>{item.icon}</div>
                <div className={styles.cardInfo}>
                  <span className={styles.cardLabel}>{item.label}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.cardValue} ${styles.cardValueLink}`}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className={`${styles.cardValue} ${item.placeholder ? styles.cardValueMuted : ''}`}>
                      {item.value}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          className={styles.notice}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p>
            Official contact details will be added before the brochure release.
            For now, follow us on Instagram for the latest updates.
          </p>
          <a
            href={conference.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.igBtn}
          >
            Follow {conference.instagramHandle}
          </a>
        </motion.div>
      </div>
    </div>
  );
}

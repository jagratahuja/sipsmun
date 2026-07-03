import { motion } from 'framer-motion';
import { secretariat } from '../data';
import styles from './SecretariatPage.module.css';

const roleStyles = {
  'Secretary General': { bg: 'linear-gradient(135deg, #C0392B 0%, #D45A50 100%)', border: '#D45A50' },
  'Deputy Secretary General': { bg: 'linear-gradient(135deg, #C0392B 0%, #D45A50 100%)', border: '#D45A50' },
  // Director General family -> gold
  'Director General': { bg: 'linear-gradient(135deg, #D4AF37 0%, #AA8222 100%)', border: '#FFD700' },
  'Deputy Director General': { bg: 'linear-gradient(135deg, #D4AF37 0%, #AA8222 100%)', border: '#FFD700' },
  'Chief of Staff': { bg: 'linear-gradient(135deg, #511E42 0%, #6A3157 100%)', border: '#8B4E76' },
  'Head of Executive Board Affairs': { bg: 'linear-gradient(135deg, #7B2D28 0%, #A84B42 100%)', border: '#C56B61' },
  'USG of EB Affairs': { bg: 'linear-gradient(135deg, #7B2D28 0%, #A84B42 100%)', border: '#C56B61' },
  'Head of Delegate Affairs': { bg: 'linear-gradient(135deg, #8A4A13 0%, #B86C24 100%)', border: '#B86C24' },
  'USG of Delegate Affairs': { bg: 'linear-gradient(135deg, #8A4A13 0%, #B86C24 100%)', border: '#B86C24' },
  'Head of Logistics': { bg: 'linear-gradient(135deg, #5B3F18 0%, #8B6126 100%)', border: '#B28A45' },
  'USG of Logistics': { bg: 'linear-gradient(135deg, #5B3F18 0%, #8B6126 100%)', border: '#B28A45' },
  'Head of Social Media': { bg: 'linear-gradient(135deg, #234A58 0%, #3A6E80 100%)', border: '#5F98AA' },
  'USG of Social Media': { bg: 'linear-gradient(135deg, #234A58 0%, #3A6E80 100%)', border: '#5F98AA' },
  'Head of Organizing Committee': { bg: 'linear-gradient(135deg, #2F5C3B 0%, #4B8158 100%)', border: '#75A37F' },
  'USG of Organizing Committee': { bg: 'linear-gradient(135deg, #2F5C3B 0%, #4B8158 100%)', border: '#75A37F' },
};

function resolveRoleStyle(title) {
  return roleStyles[title] || roleStyles['Head of Executive Board Affairs'];
}

function Card({ initials, name, title, delay, large, image }) {
  const roleStyle = resolveRoleStyle(title);
  const isLeader = title === 'Secretary General' || title === 'Director General';
  return (
    <motion.div
      className={`${styles.card} ${isLeader ? styles.cardLeader : ''} ${large ? styles.cardLeaderLarge : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      style={{ '--card-border': roleStyle.border }}
    >
      <div className={styles.avatar} style={{ background: roleStyle.bg }}>
        {image ? <img src={image} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', borderRadius: 'inherit' }} /> : initials}
      </div>
      <div className={styles.info}>
        <span className={styles.name}>{name}</span>
        <span className={styles.title}>{title}</span>
      </div>
    </motion.div>
  );
}

function Group({ heading, members, startIdx }) {
  return (
    <section className={styles.group}>
      <h2 className={styles.groupHeading}>{heading}</h2>
      <div className={styles.grid}>
        {members.map((m, i) => (
          <Card key={m.name} {...m} delay={i * 0.06} />
        ))}
      </div>
    </section>
  );
}

export default function SecretariatPage() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <motion.div
          className={styles.heroInner}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.label}>SIPS MUN 2026</span>
          <h1 className={styles.heading}>Secretariat</h1>
          <p className={styles.sub}>The dedicated team organizing every aspect of SIPS MUN 2026.</p>
        </motion.div>
      </div>

      <div className={styles.content}>
        <section className={styles.group}>
          <h2 className={styles.groupHeading}>Core Team</h2>
          <div className={styles.core}>
            <div className={styles.coreTop}>
              {secretariat.core.slice(0, 2).map((m, i) => (
                <Card key={m.name} {...m} delay={i * 0.06} large />
              ))}
            </div>
            <div className={styles.coreBottom}>
              {secretariat.core.slice(2).map((m, i) => (
                <Card key={m.name} {...m} delay={i * 0.06} />
              ))}
            </div>
          </div>
        </section>

        <Group heading="Departmental Heads" members={secretariat.heads} startIdx={5} />
        <Group heading="Under Secretary Generals" members={secretariat.usgs} startIdx={10} />
      </div>
    </div>
  );
}

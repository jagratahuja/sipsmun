import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { secretariat } from '../data';
import styles from './SecretariatSection.module.css';

const rolePalette = {
  'Secretary General':              { bg: '#C0392B', border: '#D45A50' },
  'Deputy Secretary General':       { bg: '#C0392B', border: '#D45A50' },
  'Director General':               { bg: '#B8860B', border: '#DAA520' },
  'Deputy Director General':        { bg: '#B8860B', border: '#DAA520' },
  'Chief of Staff':                 { bg: '#511E42', border: '#7B3667' },
  'Head of Executive Board Affairs':{ bg: '#7B2D28', border: '#A94A44' },
  'Head of Delegate Affairs':       { bg: '#8A4A13', border: '#B86C24' },
  'Head of Logistics':              { bg: '#5B3F18', border: '#8B6126' },
  'Head of Social Media':           { bg: '#234A58', border: '#3A6E80' },
  'Head of Organizing Committee':   { bg: '#2F5C3B', border: '#4B8158' },
};

function Card({ initials, name, title, image }) {
  const role = rolePalette[title] || rolePalette['Head of Executive Board Affairs'];
  const leader = title === 'Secretary General' || title === 'Director General';
  const large = arguments[0].large;
  return (
    <div className={`${styles.card} ${leader ? styles.cardLeader : ''} ${large ? styles.cardLeaderLarge : ''}`} style={{ '--card-border': role.border }}>
      <div className={styles.avatar} style={{ background: role.bg }}>
        {image ? <img src={image} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', borderRadius: 'inherit' }} /> : initials}
      </div>
      <div className={styles.info}>
        <span className={styles.name}>{name}</span>
        <span className={styles.title}>{title}</span>
      </div>
    </div>
  );
}

export default function SecretariatSection() {
  return (
    <section className={styles.section} id="secretariat">
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.label}>Secretariat</span>
          <h2 className={styles.heading}>The Team Behind SIPS MUN</h2>
        </motion.div>

        <div className={styles.grid}>
          <div className={styles.core}>
            <div className={styles.coreTop}>
              {secretariat.core.slice(0,2).map((m, i) => (
                <motion.div
                  key={m.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Card {...m} large />
                </motion.div>
              ))}
            </div>
            <div className={styles.coreBottom}>
              {secretariat.core.slice(2).map((m, i) => (
                <motion.div
                  key={m.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Card {...m} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.ctaRow}>
          <Link to="/secretariat" className={styles.cta}>Meet the Full Team</Link>
        </div>
      </div>
    </section>
  );
}

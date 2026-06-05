import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { secretariat } from '../data';
import styles from './SecretariatSection.module.css';

const palette = ['#6E1D19','#4A0F0C','#511E42','#8B2420','#5A1A35'];

function Card({ initials, name, title, idx }) {
  return (
    <div className={styles.card}>
      <div className={styles.avatar} style={{ background: palette[idx % palette.length] }}>
        {initials}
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
          {secretariat.core.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card {...m} idx={i} />
            </motion.div>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <Link to="/secretariat" className={styles.cta}>Meet the Full Secretariat</Link>
        </div>
      </div>
    </section>
  );
}

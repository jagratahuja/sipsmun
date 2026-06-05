import { motion } from 'framer-motion';
import { secretariat } from '../data';
import styles from './SecretariatPage.module.css';

const palette = ['#6E1D19','#4A0F0C','#511E42','#8B2420','#5A1A35','#3D1515','#6E1D19','#4A0F0C','#511E42','#8B2420','#5A1A35','#3D1515','#6E1D19','#4A0F0C','#511E42'];

function Card({ initials, name, title, colorIdx, delay }) {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
    >
      <div className={styles.avatar} style={{ background: palette[colorIdx % palette.length] }}>
        {initials}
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
          <Card key={m.name} {...m} colorIdx={startIdx + i} delay={i * 0.06} />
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
        <Group heading="Core Team"               members={secretariat.core}  startIdx={0} />
        <Group heading="Departmental Heads"      members={secretariat.heads} startIdx={5} />
        <Group heading="Under Secretary Generals" members={secretariat.usgs}  startIdx={10} />
      </div>
    </div>
  );
}

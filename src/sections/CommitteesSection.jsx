import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { committees } from '../data';
import styles from './CommitteesSection.module.css';

export default function CommitteesSection() {
  return (
    <section className={styles.section} id="committees">
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.label}>Committees</span>
          <h2 className={styles.heading}>Five Chambers of Debate</h2>
          <p className={styles.sub}>From environmental policy to international press — find your arena.</p>
        </motion.div>
 
        <div className={styles.grid}>
          {committees.map((c, i) => (
            <motion.div
              key={c.id}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className={styles.cardTop}>
                <span className={styles.short}>{c.short}</span>
                {c.classTag ? <span className={styles.tagClass}>{c.classTag}</span> : c.bilingual ? <span className={styles.tagBi}>Bilingual</span> : <span className={styles.tagSpacer} />}
              </div>
              <p className={styles.full}>{c.full}</p>
              <div className={styles.meta}>
                {c.audience && <span className={styles.audience}>{c.audience}</span>}
                {c.categories && (
                  <div className={styles.cats}>
                    {c.categories.map(cat => (
                      <span key={cat} className={styles.cat}>{cat}</span>
                    ))}
                  </div>
                )}
              </div>
              {c.agenda && <p className={styles.agenda}>{c.agenda}</p>}
            </motion.div>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <Link to="/committees" className={styles.cta}>View in Detail</Link>
        </div>
      </div>
    </section>
  );
}

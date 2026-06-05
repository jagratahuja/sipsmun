import { motion } from 'framer-motion';
import { committees } from '../data';
import styles from './CommitteesPage.module.css';

const diffColor = { Beginner: '#22C55E', Intermediate: '#F4AD12', Advanced: '#EF4444' };

export default function CommitteesPage() {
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
          <h1 className={styles.heading}>Committees</h1>
          <p className={styles.sub}>Five unique chambers, each debating a different dimension of global policy.</p>
        </motion.div>
      </div>

      <div className={styles.content}>
        <div className={styles.grid}>
          {committees.map((c, i) => (
            <motion.article
              key={c.id}
              className={styles.card}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
            >
              <div className={styles.cardHead}>
                <div className={styles.cardHeadLeft}>
                  <span className={styles.short}>{c.short}</span>
                  <div className={styles.tags}>
                    {c.bilingual && <span className={styles.tagBi}>Bilingual</span>}
                    {c.difficulty && (
                      <span
                        className={styles.tagDiff}
                        style={{
                          color: diffColor[c.difficulty],
                          borderColor: diffColor[c.difficulty] + '44',
                          background: diffColor[c.difficulty] + '14',
                        }}
                      >
                        {c.difficulty}
                      </span>
                    )}
                  </div>
                </div>
                {c.audience && <span className={styles.audience}>{c.audience}</span>}
              </div>

              <h2 className={styles.full}>{c.full}</h2>

              {c.categories && (
                <div className={styles.cats}>
                  <span className={styles.catsLabel}>Categories:</span>
                  {c.categories.map(cat => (
                    <span key={cat} className={styles.cat}>{cat}</span>
                  ))}
                </div>
              )}

              <div className={styles.agendaRow}>
                <span className={styles.agendaKey}>Agenda</span>
                <span className={styles.agendaVal}>To be announced</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { conference, privacyPolicy, school } from '../data';
import styles from './PrivacyPolicyPage.module.css';

/** Render body text: supports \n\n as paragraph breaks and **bold** inline */
function PolicyBody({ text }) {
  const paragraphs = text.split('\n\n');
  return (
    <>
      {paragraphs.map((para, i) => {
        // Bullet list paragraph
        if (para.startsWith('•')) {
          const lines = para.split('\n').filter(Boolean);
          return (
            <ul key={i} className={styles.list}>
              {lines.map((line, j) => {
                const clean = line.replace(/^•\s*/, '');
                return (
                  <li key={j}>
                    <InlineText text={clean} />
                  </li>
                );
              })}
            </ul>
          );
        }
        return (
          <p key={i}>
            <InlineText text={para} />
          </p>
        );
      })}
    </>
  );
}

/** Render **bold** inline markers */
function InlineText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          part
        )
      )}
    </>
  );
}

export default function PrivacyPolicyPage() {
  const [activeId, setActiveId] = useState(privacyPolicy[0].id);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observers = [];
    privacyPolicy.forEach(({ id }) => {
      const el = sectionRefs.current[id];
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={styles.page}>
      {/* ── Hero ── */}
      <motion.section
        className={styles.hero}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.heroInner}>
          <span className={styles.label}>Legal &amp; Privacy</span>
          <h1 className={styles.heading}>Privacy Policy</h1>
          <p className={styles.sub}>
            This document describes how {conference.name} collects, uses, and
            protects information shared by delegates, schools, parents, and
            visitors.
          </p>
          <div className={styles.meta}>
            <span>Hosted by {school.name}</span>
            <span>Effective Date: 8 June 2026</span>
            <span>Last Updated: 8 June 2026</span>
          </div>
        </div>
        <div className={styles.heroAccent} aria-hidden="true" />
      </motion.section>

      {/* ── Notice banner ── */}
      <motion.div
        className={styles.noticeBanner}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15 }}
      >
        <div className={styles.noticeBannerInner}>
          <span className={styles.noticeIcon}>⚖</span>
          <p>
            This Privacy Policy reflects the current information handling
            practices of SIPS MUN 2026. Updates may be made as registration
            systems, contact channels, and conference operations are finalized.
          </p>
        </div>
      </motion.div>

      {/* ── Two-column layout: TOC + document ── */}
      <div className={styles.layout}>
        {/* Sticky TOC sidebar */}
        <aside className={styles.toc}>
          <span className={styles.tocHeading}>Contents</span>
          <nav>
            {privacyPolicy.map(({ id, title }, idx) => (
              <button
                key={id}
                className={`${styles.tocItem} ${activeId === id ? styles.tocActive : ''}`}
                onClick={() => scrollTo(id)}
              >
                <span className={styles.tocNum}>{String(idx + 1).padStart(2, '0')}</span>
                <span className={styles.tocLabel}>{title}</span>
              </button>
            ))}
          </nav>
          <div className={styles.tocFooter}>
            <span>SIPS MUN 2026</span>
            <span>{school.name}</span>
          </div>
        </aside>

        {/* Main policy document */}
        <main className={styles.document}>
          {privacyPolicy.map(({ id, title, body }, idx) => (
            <motion.section
              key={id}
              id={id}
              ref={(el) => (sectionRefs.current[id] = el)}
              className={styles.section}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
            >
              <div className={styles.sectionHeader}>
                <span className={styles.sectionNum}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className={styles.sectionTitle}>{title}</h2>
              </div>
              <div className={styles.sectionBody}>
                <PolicyBody text={body} />
              </div>
            </motion.section>
          ))}

          {/* Document footer */}
          <div className={styles.docFooter}>
            <p>
              This Privacy Policy is published by{' '}
              <strong>{school.name}</strong> on behalf of{' '}
              <strong>{conference.name}</strong>.
            </p>
            <p>
              For questions regarding this policy, please contact the SIPS MUN
              2026 organising team through the official conference Instagram:{' '}
              <a
                href={conference.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                {conference.instagramHandle}
              </a>
              . Additional contact information will be published prior to
              delegate registration.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { faqs } from '../data/faqs';
import Accordion from '../components/Accordion';
import styles from './FAQSection.module.css';

export default function FAQSection() {
  const previewFaqs = faqs.slice(0, 6);
  const [activeFaqId, setActiveFaqId] = useState(null);

  const handleToggleFaq = (id) => {
    setActiveFaqId(prev => prev === id ? null : id);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Got Questions?</span>
          <h2 className={styles.heading}>Frequently Asked Questions</h2>
          <p className={styles.description}>
            Find quick answers to common questions. Need more info? 
            Check out our full FAQ page.
          </p>
        </div>

        <div className={styles.faqGrid}>
          {previewFaqs.map((faq, i) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={styles.faqItem}
            >
              <Accordion 
                question={faq.question} 
                answer={faq.answer} 
                isOpen={activeFaqId === faq.id}
                onToggle={() => handleToggleFaq(faq.id)}
              />
            </motion.div>
          ))}
        </div>

        <div className={styles.footer}>
          <Link to="/faq" className="btn-secondary">
            View All FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}

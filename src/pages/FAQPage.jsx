import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { faqs, faqCategories } from '../data/faqs';
import Accordion from '../components/Accordion';
import styles from './FAQPage.module.css';

export default function FAQPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeFaqId, setActiveFaqId] = useState(null);

  const handleToggleFaq = (id) => {
    setActiveFaqId(prev => prev === id ? null : id);
  };

  const filteredFaqs = useMemo(() => {
    return faqs.filter(faq => {
      const matchesSearch = faq.question.toLowerCase().includes(search.toLowerCase()) || 
                            faq.answer.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className={styles.page}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
      </div>

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className={styles.label}>Need Help?</span>
        <h1 className={styles.heading}>Frequently Asked Questions</h1>
        <p className={styles.description}>
          Find answers to common questions about registration, committees, and more.
        </p>

        <div className={styles.searchContainer}>
          <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input 
            type="text" 
            placeholder="Search questions..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.categories}>
          <button 
            className={`${styles.catBtn} ${activeCategory === 'all' ? styles.active : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All
          </button>
          {faqCategories.map(cat => (
            <button 
              key={cat.id}
              className={`${styles.catBtn} ${activeCategory === cat.id ? styles.active : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={styles.faqList}>
          <AnimatePresence mode="popLayout">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map(faq => (
                <motion.div 
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <Accordion 
                    question={faq.question} 
                    answer={faq.answer} 
                    isOpen={activeFaqId === faq.id}
                    onToggle={() => handleToggleFaq(faq.id)}
                  />
                </motion.div>
              ))
            ) : (
              <motion.div 
                className={styles.noResults}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                No questions found matching "{search}"
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className={styles.footer}>
          <p>Still have questions?</p>
          <Link to="/contact" className="btn-secondary">Contact the Secretariat</Link>
        </div>
      </motion.div>
    </div>
  );
}

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { conference, registration } from '../data';
import styles from './BrochurePage.module.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function BrochurePage() {
  const [numPages, setNumPages] = useState(null);
  const brochurePdf = '/brochure/brochure.pdf';
  
  const [containerWidth, setContainerWidth] = useState(800);
  const containerRef = useRef(null);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth - 48); // subtract padding
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'SIPS MUN 2026 Brochure',
          text: 'Check out the official conference brochure for SIPS MUN 2026!',
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const deadlineStr = '20 July, 2026';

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
        <span className={styles.label}>{conference.name}</span>
        <h1 className={styles.heading}>Conference Brochure</h1>
        <p className={styles.description}>
          The official information packet containing committee details, delegate
          guidelines, and everything you need to prepare for {conference.name}.
        </p>

        <div className={styles.quickFactsBanner}>
          <div className={styles.factItem}>
            <span className={styles.factIcon}>📍</span>
            <div className={styles.factText}>
              <span className={styles.factLabel}>Venue</span>
              <span className={styles.factValue}>{conference.venue}</span>
            </div>
          </div>
          <div className={styles.factItem}>
            <span className={styles.factIcon}>📅</span>
            <div className={styles.factText}>
              <span className={styles.factLabel}>Dates</span>
              <span className={styles.factValue}>{conference.dates}</span>
            </div>
          </div>
          <div className={styles.factItem}>
            <span className={styles.factIcon}>⏳</span>
            <div className={styles.factText}>
              <span className={styles.factLabel}>Deadline</span>
              <span className={styles.factValue}>{deadlineStr}</span>
            </div>
          </div>
          <div className={styles.factItem}>
            <span className={styles.factIcon}>💳</span>
            <div className={styles.factText}>
              <span className={styles.factLabel}>Fees</span>
              <span className={styles.factValue}>₹1600 (Inst) / ₹1800 (Indv)</span>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <a
            href={brochurePdf}
            download
            className="btn-primary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download PDF
          </a>
          <button onClick={handleShare} className="btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            Share
          </button>
        </div>

        <div className={styles.pdfViewer} ref={containerRef}>
          <Document
            file={brochurePdf}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={<div className={styles.loading}>Loading brochure...</div>}
            error={<div className={styles.error}>Failed to load PDF. Please try downloading it instead.</div>}
            className={styles.document}
          >
            {numPages && Array.from(new Array(numPages), (el, index) => (
              <Page 
                key={`page_${index + 1}`}
                pageNumber={index + 1} 
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className={styles.pageRender}
                width={containerWidth > 0 ? containerWidth : 800}
              />
            ))}
          </Document>
        </div>

        <Link to="/" className={styles.backLink}>
          ← Back to Home
        </Link>
      </motion.div>
    </div>
  );
}

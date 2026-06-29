import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';

const logoSrc = '/assets/School%20Logo-Photoroom.png';

const links = [
  { to: '/',            label: 'Home' },
  { to: '/about',       label: 'About' },
  { to: '/committees',  label: 'Committees' },
  { to: '/secretariat', label: 'Secretariat' },
  { to: '/brochure',    label: 'Brochure' },
  { to: '/register',    label: 'Register' },
  { to: '/faq',         label: 'FAQ' },
  { to: '/contact',     label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo} onClick={closeMenu}>
          <img className={styles.logoMark} src={logoSrc} alt="Shah International School" width="1280" height="1280" />
          <span className={styles.logoText}>SIPS MUN 2026</span>
        </NavLink>

        <nav className={styles.desktop}>
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
              onClick={closeMenu}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          className={styles.burger}
          onClick={() => setOpen(v => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span className={`${styles.b} ${open ? styles.b1 : ''}`} />
          <span className={`${styles.b} ${open ? styles.b2 : ''}`} />
          <span className={`${styles.b} ${open ? styles.b3 : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.mobile}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {links.map(({ to, label }, i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.055 }}
              >
                <NavLink
                  to={to} end={to === '/'}
                  className={({ isActive }) => `${styles.mLink} ${isActive ? styles.mActive : ''}`}
                  onClick={closeMenu}
                >
                  {label}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

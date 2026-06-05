import { NavLink } from 'react-router-dom';
import { conference } from '../data';
import styles from './Footer.module.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/committees', label: 'Committees' },
  { to: '/secretariat', label: 'Secretariat' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoText}>SIPS MUN</span>
            <span className={styles.logoYear}>2026</span>
          </div>
          <p className={styles.school}>Shah International School</p>
          <a
            href={conference.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ig}
          >
            {conference.instagramHandle}
          </a>
        </div>
        <nav className={styles.links}>
          <span className={styles.linksHeading}>Navigation</span>
          {navLinks.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} className={styles.fLink}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className={styles.bottom}>
        <span>Built with ♥ by Jagrat Ahuja</span>
        <span>© 2026 All rights reserved.</span>
        <span className={styles.version}>v2.0</span>
      </div>
    </footer>
  );
}

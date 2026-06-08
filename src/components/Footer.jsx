import { NavLink } from 'react-router-dom';
import { conference } from '../data';
import styles from './Footer.module.css';

const logoSrc = '/assets/School%20Logo-Photoroom.png';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/committees', label: 'Committees' },
  { to: '/secretariat', label: 'Secretariat' },
  { to: '/contact', label: 'Contact' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <img className={styles.logoMark} src={logoSrc} alt="Shah International School" />
            <span className={styles.logoText}>SIPS MUN 2026</span>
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
          <div className={styles.poweredBy}>
            <span className={styles.poweredText}>Powered by</span>
            <a href="https://altior.in" target="_blank" rel="noopener noreferrer" className={styles.poweredLink}>
              <img className={styles.altiorLogo} src="/assets/altior.webp" alt="Altior Group" />
            </a>
          </div>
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
        <div className={styles.bottomCenter}>
          <span>Built with <span className={styles.heart}>&hearts;</span> by Jagrat Ahuja and Tathagat Singh</span>
          <span>© 2026 SIPS MUN. All Rights Reserved.</span>
        </div>
        <span className={styles.version}>v1.0</span>
      </div>
    </footer>
  );
}

import { NavLink } from 'react-router-dom';
import { conference, school, partner, conferenceContact } from '../data';
import styles from './Footer.module.css';

const logoSrc = '/assets/School%20Logo-Photoroom.png';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/committees', label: 'Committees' },
  { to: '/secretariat', label: 'Secretariat' },
  { to: '/contact', label: 'Contact' },
  { to: '/register', label: 'Register' },
  { to: '/brochure', label: 'Brochure' },
  { to: '/faq', label: 'FAQ' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms & Conditions' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <div className={styles.logo}>
              <img className={styles.logoMark} src={logoSrc} alt="Shah International School Logo" width="1280" height="1280" />
              <span className={styles.logoText}>SIPS MUN 2026</span>
            </div>
            <p className={styles.description}>
              The official Model United Nations conference of Shah International School.
              Empowering student leaders through diplomacy, critical debate, and global collaboration.
            </p>
            <div className={styles.poweredBy}>
              <span className={styles.poweredText}>Powered by</span>
              <a href={partner.website} target="_blank" rel="noopener noreferrer" className={styles.poweredLink}>
                <img className={styles.altiorLogo} src="/assets/altior.webp" alt="Altior Group" width="128" height="155" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className={styles.linksCol}>
            <p className={styles.colTitle}>Navigation</p>
            <ul className={styles.linkList}>
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) => `${styles.fLink} ${isActive ? styles.fLinkActive : ''}`}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Connect Column */}
          <div className={styles.linksCol}>
            <p className={styles.colTitle}>Connect</p>
            <ul className={styles.contactList}>
              <li>
                <a href={conference.instagram} target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.contactIcon}>
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>{conference.instagramHandle}</span>
                </a>
              </li>
              <li>
                {conferenceContact.email ? (
                  <a href={`mailto:${conferenceContact.email}`} className={styles.contactLink}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.contactIcon}>
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span>{conferenceContact.email}</span>
                  </a>
                ) : (
                  <div className={styles.contactTextMuted}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.contactIcon}>
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span>Email: Coming Soon</span>
                  </div>
                )}
              </li>
              <li>
                {conferenceContact.phone ? (
                  conferenceContact.phone.includes('|') ? (
                    <div className={styles.contactTextMuted} style={{ color: 'var(--text-secondary)' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.contactIcon}>
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 12.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span style={{ fontSize: '13px', lineHeight: '1.4' }}>
                        {conferenceContact.phone.split('|').map((part, index) => {
                          const num = part.trim();
                          return (
                            <span key={index}>
                              {index > 0 && <span style={{ color: 'var(--border)', margin: '0 4px' }}>|</span>}
                              <a href={`tel:${num.replace(/\s+/g, '')}`} className={styles.inlinePhoneLink}>
                                {num}
                              </a>
                            </span>
                          );
                        })}
                      </span>
                    </div>
                  ) : (
                    <a href={`tel:${conferenceContact.phone}`} className={styles.contactLink}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.contactIcon}>
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 12.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>{conferenceContact.phone}</span>
                    </a>
                  )
                ) : (
                  <div className={styles.contactTextMuted}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.contactIcon}>
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 12.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>Phone: Coming Soon</span>
                  </div>
                )}
              </li>
            </ul>
          </div>

          {/* Venue Column */}
          <div className={styles.venueCol}>
            <p className={styles.colTitle}>The Venue</p>
            <div className={styles.venueContent}>
              <p className={styles.schoolName}>{school.name}</p>
              <p className={styles.schoolAddress}>{school.address}</p>
              <a href={school.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.mapsLink}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.mapsIcon}>
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Separator */}
        <hr className={styles.divider} />

        {/* Footer Bottom */}
        <div className={styles.bottom}>
          <div className={styles.copyright}>
            <span>© {new Date().getFullYear()} SIPS MUN. All rights reserved.</span>
            <span className={styles.dividerDot}>•</span>
            <span>Hosted by <a href={school.website} target="_blank" rel="noopener noreferrer" className={styles.inlineSchoolLink}>{school.name}</a></span>
          </div>
          <div className={styles.credits}>
            <span>SIPS MUN 2026 · {school.name}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

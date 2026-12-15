import { useState } from 'react';
import { IconClose, IconMenu, PersonalMonogram } from './Icons';

const NAV_ITEMS = [
  { href: '#projects', label: 'Projects' },
  { href: '#dossier', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#quards', label: 'QUARDS' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ personal }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label={`${personal.name} home`}>
          <PersonalMonogram size={30} />
          <span className="brand-name">{personal.name}</span>
          <span className="brand-divider" aria-hidden="true">/</span>
          <span className="brand-role">Software &amp; Security</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="btn btn-primary nav-cta-desktop" style={{ height: 34, padding: '0 14px' }}>
            Get in touch
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <IconClose size={18} /> : <IconMenu size={18} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-links">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

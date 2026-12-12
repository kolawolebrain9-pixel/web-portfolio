import { useState } from 'react';
import { IconClose, IconMenu, PersonalMonogram } from './Icons';

const NAV_ITEMS = [
  { href: '#projects', label: '01 / Projects' },
  { href: '#dossier', label: '02 / About' },
  { href: '#experience', label: '03 / Experience' },
  { href: '#quards', label: '04 / QUARDS' },
  { href: '#contact', label: '05 / Contact' },
];

export default function Navbar({ personal }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label={`${personal.name} home`}>
          <PersonalMonogram size={38} />
          <span className="brand-meta">
            <span className="brand-name">{personal.name.toUpperCase()}</span>
            <span className="brand-sub">ENGINEER · CYBERSECURITY</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="btn btn-chrome nav-cta-desktop" style={{ padding: '9px 16px' }}>
            Get In Touch
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <IconClose size={19} /> : <IconMenu size={19} />}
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

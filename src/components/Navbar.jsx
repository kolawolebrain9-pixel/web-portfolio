/**
 * @file Navbar.jsx
 * @description Sticky top navigation bar with active-section scroll spy,
 * reading progress indicator, theme toggle, and responsive mobile drawer.
 */
import { useEffect, useState } from 'react';
import { IconClose, IconMenu, IconMoon, IconSun, PersonalMonogram } from './Icons';

// Ordered navigation anchors matching section IDs in `App.jsx`
const NAV_ITEMS = [
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'dossier', href: '#dossier', label: 'About' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'quards', href: '#quards', label: 'QUARDS' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

/**
 * Renders the top navigation header, scroll progress bar, and mobile drawer.
 *
 * @param {object} props
 * @param {object} props.personal - Personal profile metadata (`name`, etc.).
 * @param {'dark' | 'light'} [props.theme='dark'] - Current UI color theme.
 * @param {() => void} props.onToggleTheme - Callback to switch between light and dark themes.
 * @returns {JSX.Element}
 */
export default function Navbar({ personal, theme = 'dark', onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [progress, setProgress] = useState(0);

  // Track vertical scroll percentage and highlight the section nearest the top
  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(100, (scrollTop / maxScroll) * 100));

      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = item.id;
        }
      }
      setActiveId(current);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeId === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <IconSun size={16} /> : <IconMoon size={16} />}
          </button>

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

      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />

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

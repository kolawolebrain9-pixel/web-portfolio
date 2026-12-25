/**
 * @file App.jsx
 * @description Root portfolio layout component. Manages persisted light/dark
 * theme state, sets up scroll-triggered reveal animations for main sections,
 * and composes all top-level portfolio sections.
 */
import { useEffect, useState } from 'react';
import { ArchitectDossier, QuardsVenture } from './components/AboutAndStack';
import { ContactAndFooter, ExperienceSection } from './components/ExperienceAndContact';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import VortexBackground from './components/VortexBackground';
import { PORTFOLIO } from './data/portfolio';

/**
 * Resolves the initial theme preference from the pre-initialized DOM attribute
 * (set by `public/theme-init.js`), falling back to localStorage and `'dark'`.
 *
 * @returns {'dark' | 'light'} Active initial theme identifier.
 */
function getInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme;
  }
  try {
    const saved = localStorage.getItem('bk-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

/**
 * Root portfolio application shell.
 *
 * @returns {JSX.Element} Full single-page portfolio layout.
 */
export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  // Sync theme changes to the root `data-theme` attribute and persist to storage
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('bk-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  /** Toggles between dark and light color themes. */
  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  // Observe non-hero sections and apply `.is-visible` once they enter the viewport
  useEffect(() => {
    const sections = document.querySelectorAll('main > section:not(#top) > .container');
    sections.forEach((el) => el.classList.add('reveal'));

    // Immediately show all sections in environments without IntersectionObserver
    if (!('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -30px 0px' }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <VortexBackground />

      <div className="app-shell">
        <Navbar personal={PORTFOLIO.personal} theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <Hero personal={PORTFOLIO.personal} />

          <Projects
            filters={PORTFOLIO.projectFilters}
            projects={PORTFOLIO.projects}
          />

          <ArchitectDossier
            personal={PORTFOLIO.personal}
            codeShowcase={PORTFOLIO.codeShowcase}
          />

          <ExperienceSection experience={PORTFOLIO.experience} />

          <QuardsVenture quards={PORTFOLIO.quards} />

          <ContactAndFooter
            personal={PORTFOLIO.personal}
            quards={PORTFOLIO.quards}
          />
        </main>
      </div>
    </>
  );
}

import { useEffect } from 'react';
import { ArchitectDossier, QuardsVenture } from './components/AboutAndStack';
import { ContactAndFooter, ExperienceSection } from './components/ExperienceAndContact';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import VortexBackground from './components/VortexBackground';
import { PORTFOLIO } from './data/portfolio';

export default function App() {
  useEffect(() => {
    const sections = document.querySelectorAll('main > section:not(#top) > .container');
    sections.forEach((el) => el.classList.add('reveal'));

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
        <Navbar personal={PORTFOLIO.personal} />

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

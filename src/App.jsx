import { ArchitectDossier, QuardsVenture } from './components/AboutAndStack';
import { ContactAndFooter, ExperienceSection } from './components/ExperienceAndContact';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import VortexBackground from './components/VortexBackground';
import { PORTFOLIO } from './data/portfolio';

export default function App() {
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

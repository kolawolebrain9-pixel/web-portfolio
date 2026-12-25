/**
 * @file AboutAndStack.jsx
 * @description Portfolio sections covering personal background, technical stack,
 * live code excerpts (`ArchitectDossier`), and the QUARDS four-suit brand deck
 * (`QuardsVenture`) with pointer-driven 3D foil tilt effects.
 */
import CodeTerminal from './CodeTerminal';
import { IconArrowRight, IconArrowUpRight, QuardsLogoMark, SuitIcon } from './Icons';

// Sequential display indices paired with the four QUARDS playing-card suits
const CARD_RANKS = ['01', '02', '03', '04'];

/**
 * Renders the About & Technical Stack section alongside the interactive code viewer.
 *
 * @param {object} props
 * @param {object} props.personal - Personal bio paragraphs and grouped skill lists.
 * @param {Array<object>} props.codeShowcase - Tokenized source code snippets to display.
 * @returns {JSX.Element}
 */
export function ArchitectDossier({ personal, codeShowcase }) {
  return (
    <section id="dossier" className="section section-tinted">
      <div className="container">
        <div className="section-intro">
          <div className="section-label">02 / About &amp; Stack</div>
          <div>
            <h2 className="section-heading">
              How I build and <span className="serif-accent">secure</span> software.
            </h2>
            <p className="section-lead">
              Python, Node.js, React, and application security, backed by clean architecture and automated tests.
            </p>
          </div>
        </div>

        <div className="about-layout">
          <div>
            <div className="prose">
              {personal.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="capabilities-ledger" aria-label="Technical stack">
              {personal.skillGroups.map((group) => (
                <div key={group.title} className="cap-row">
                  <div className="cap-label">{group.title}</div>
                  <div className="cap-values">{group.items.join(' · ')}</div>
                </div>
              ))}
            </div>
          </div>

          <CodeTerminal snippets={codeShowcase} />
        </div>
      </div>
    </section>
  );
}

/**
 * Renders the QUARDS venture section with four interactive playing-card discipline cards.
 *
 * @param {object} props
 * @param {object} props.quards - QUARDS brand metadata, website URL, and suit definitions.
 * @returns {JSX.Element}
 */
export function QuardsVenture({ quards }) {
  /**
   * Maps pointer coordinates within a card to CSS custom properties (`--mx`, `--my`,
   * `--rx`, `--ry`) to drive specular highlight tracking and subtle 3D tilt.
   *
   * @param {React.PointerEvent<HTMLElement>} e
   */
  function handlePointerMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty('--mx', `${px * 100}%`);
    e.currentTarget.style.setProperty('--my', `${py * 100}%`);
    e.currentTarget.style.setProperty('--rx', `${(0.5 - py) * 7}deg`);
    e.currentTarget.style.setProperty('--ry', `${(px - 0.5) * 7}deg`);
  }

  /** Resets card 3D rotation angles when the pointer leaves the card bounds. */
  function handlePointerLeave(e) {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  }

  return (
    <section id="quards" className="section section-tinted">
      <div className="container">
        <div className="quards-header-bar">
          <div>
            <div className="section-label" style={{ marginBottom: 16 }}>
              04 / Venture · {quards.name}
            </div>
            <div className="quards-title-lockup">
              <QuardsLogoMark size={64} />
              <div>
                <h2 className="section-heading" style={{ margin: 0 }}>
                  {quards.name}
                </h2>
                <div className="quards-motto">{quards.tagline}</div>
              </div>
            </div>
            <p className="section-lead">{quards.description}</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a
              href={quards.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Visit QUARDS website
              <IconArrowUpRight size={15} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Work with QUARDS
              <IconArrowRight size={14} />
            </a>
          </div>
        </div>

        <div className="deck-spread">
          {quards.suits.map((card, idx) => (
            <article
              key={card.id}
              className="foil-card"
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <div className="foil-top">
                <div className="foil-pip">
                  <span>{CARD_RANKS[idx]}</span>
                  <SuitIcon suit={card.suit} size={16} />
                </div>
                <span className="foil-tag">{card.shortLabel}</span>
              </div>

              <div className="foil-center" aria-hidden="true">
                <div className="foil-suit-halo">
                  <SuitIcon suit={card.suit} size={42} />
                </div>
              </div>

              <div>
                <h3 className="foil-title">{card.pillar}</h3>
                <p className="foil-desc">{card.description}</p>
                <div className="foil-stack">{card.skills.join(' · ')}</div>
              </div>

              <div className="foil-bottom">
                <span>QUARDS // {card.id.toUpperCase()}</span>
                <span className="foil-inverted" aria-hidden="true">
                  <SuitIcon suit={card.suit} size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

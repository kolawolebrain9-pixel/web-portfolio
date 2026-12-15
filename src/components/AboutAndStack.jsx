import { useEffect, useRef, useState } from 'react';
import CodeTerminal from './CodeTerminal';
import { IconArrowRight, IconArrowUpRight, QuardsLogoMark, SuitIcon } from './Icons';

const CARD_RANKS = ['01', '02', '03', '04'];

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

export function QuardsVenture({ quards }) {
  const [deckDealt, setDeckDealt] = useState(false);
  const deckRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window) || !deckRef.current) {
      setDeckDealt(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.setTimeout(() => setDeckDealt(true), 160);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(deckRef.current);
    return () => observer.disconnect();
  }, []);

  function handlePointerMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty('--mx', `${px * 100}%`);
    e.currentTarget.style.setProperty('--my', `${py * 100}%`);
    e.currentTarget.style.setProperty('--rx', `${(0.5 - py) * 7}deg`);
    e.currentTarget.style.setProperty('--ry', `${(px - 0.5) * 7}deg`);
  }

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
            <button
              type="button"
              className="btn btn-ghost"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
              onClick={() => setDeckDealt((prev) => !prev)}
            >
              {deckDealt ? 'Stack deck' : 'Deal cards'}
            </button>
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

        <div
          ref={deckRef}
          className={`deck-spread ${deckDealt ? 'is-dealt' : 'is-stacked'}`}
        >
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

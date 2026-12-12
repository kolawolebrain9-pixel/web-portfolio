import CodeTerminal from './CodeTerminal';
import { IconArrowRight, QuardsLogoMark, SuitIcon } from './Icons';

const CARD_RANKS = ['01', '02', '03', '04'];

export function ArchitectDossier({ personal, codeShowcase }) {
  return (
    <section id="dossier" className="section">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <div className="hud-kicker">02 // Stack &amp; Architect Dossier</div>
            <h2 className="section-title">Builder precision. Attacker mindset.</h2>
            <p className="section-subtitle">
              Python, Node.js, React, and cybersecurity — unified into reliable production software.
            </p>
          </div>
        </div>

        <div className="dossier-split">
          <div>
            <div className="about-copy">
              {personal.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="principles-grid">
              {personal.principles.map((p) => (
                <div key={p.code} className="principle-box">
                  <div className="principle-head">
                    <span className="card-rank" style={{ color: 'var(--silver-dim)' }}>
                      {p.code}
                    </span>
                    <strong>{p.title}</strong>
                  </div>
                  <p>{p.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: 20 }}>
            <CodeTerminal snippets={codeShowcase} />

            <div className="principle-box" style={{ padding: 20 }}>
              <div className="modal-label" style={{ marginTop: 0, marginBottom: 14 }}>
                Core Technical Arsenal
              </div>
              <div style={{ display: 'grid', gap: 14 }}>
                {personal.skillGroups.map((group) => (
                  <div key={group.title}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--silver-bright)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
                      {group.title}
                    </div>
                    <div className="card-skills" style={{ marginBottom: 0 }}>
                      {group.items.map((item) => (
                        <span key={item} className="silver-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuardsVenture({ quards }) {
  return (
    <section id="quards" className="section section-bordered">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <div className="hud-kicker">04 // Founder&apos;s Venture — {quards.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14 }}>
              <QuardsLogoMark size={50} />
              <div>
                <h2 className="section-title" style={{ margin: 0 }}>
                  {quards.name}
                </h2>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--holo)',
                    marginTop: 4,
                  }}
                >
                  {quards.tagline}
                </div>
              </div>
            </div>
            <p className="section-subtitle">{quards.description}</p>
          </div>

          <a href="#contact" className="btn btn-wire">
            Build With QUARDS
            <IconArrowRight size={14} />
          </a>
        </div>

        <div className="deck-spread">
          {quards.suits.map((card, idx) => (
            <article key={card.id} className="quard-card">
              <div className="card-corner-top">
                <div className="card-index-col">
                  <span className="card-rank">{CARD_RANKS[idx]}</span>
                  <SuitIcon suit={card.suit} size={18} />
                </div>
                <span className="card-code-tag">{card.shortLabel}</span>
              </div>

              <div className="card-emblem-stage" aria-hidden="true">
                <div className="card-emblem-ring">
                  <SuitIcon suit={card.suit} size={46} />
                </div>
              </div>

              <div className="card-content">
                <h3 className="card-pillar-title">{card.pillar}</h3>
                <p className="card-pillar-desc">{card.description}</p>

                <div className="card-skills">
                  {card.skills.map((skill) => (
                    <span key={skill} className="silver-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card-corner-bottom">
                <span className="card-bottom-label">QUARDS // {card.id.toUpperCase()}</span>
                <span className="card-corner-inverted" aria-hidden="true">
                  <SuitIcon suit={card.suit} size={16} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

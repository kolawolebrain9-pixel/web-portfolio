import { useState } from 'react';
import {
  IconArrowRight,
  IconCheck,
  IconCopy,
  IconGithub,
  IconLinkedin,
} from './Icons';

export default function Hero({ personal }) {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  }

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-stage">
          <div>
            <div className="hero-hud-status">
              <span className="hud-pulse" aria-hidden="true" />
              <span>{personal.availability}</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-title-silver">{personal.headlineTop}</span>
            </h1>

            <p className="hero-subtitle">{personal.subheadline}</p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn btn-chrome">
                Explore Work
                <IconArrowRight size={15} />
              </a>
              <button
                type="button"
                className="btn btn-wire"
                onClick={handleCopyEmail}
              >
                {copied ? <IconCheck size={15} /> : <IconCopy size={15} />}
                {copied ? 'Copied To Clipboard' : personal.email}
              </button>
            </div>

            <div className="hero-telemetry-line">
              <a
                href={personal.links.github}
                target="_blank"
                rel="noreferrer"
                className="hero-telemetry-link"
              >
                <IconGithub size={16} />
                GITHUB
              </a>
              <a
                href={personal.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hero-telemetry-link"
              >
                <IconLinkedin size={16} />
                LINKEDIN
              </a>
              <a href="#quards" className="hero-telemetry-link">
                FOUNDER // QUARDS ↓
              </a>
              <span>PHYSICS · UNILAG</span>
            </div>
          </div>

          <div className="holo-chamber" aria-label="Hovering holographic hooded architect display">
            <div className="holo-frame">
              <span className="holo-bracket tl" aria-hidden="true" />
              <span className="holo-bracket tr" aria-hidden="true" />
              <span className="holo-bracket bl" aria-hidden="true" />
              <span className="holo-bracket br" aria-hidden="true" />

              <div className="holo-hud-top" aria-hidden="true">
                <span>HOLO-ID // BK-01</span>
                <span>PROJECTION ACTIVE</span>
              </div>

              <div className="holo-float-wrap">
                <img
                  src="/images/hero-hologram.jpg"
                  alt="Hovering holographic hooded figure projection for Brain Kolawole"
                  className="holo-image"
                />
              </div>

              <div className="holo-scanlines" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="hero-suit-rail" aria-label="Core engineering specialties">
          {personal.pillars.map((pillar) => (
            <a key={pillar.code} href="#dossier" className="hero-suit-cell">
              <span className="card-rank" style={{ color: 'var(--silver-dim)' }}>{pillar.code}</span>
              <div>
                <div className="hero-suit-label">{pillar.title}</div>
                <div className="hero-suit-sub">{pillar.sub}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * @file Hero.jsx
 * @description Above-the-fold hero section featuring availability status,
 * headline, one-click email copy action, social links, and holographic portrait.
 */
import { useState } from 'react';
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconCopy,
} from './Icons';

/**
 * Displays the portfolio hero banner and primary call-to-action controls.
 *
 * @param {object} props
 * @param {object} props.personal - Personal profile data (availability, email, links, subheadline).
 * @returns {JSX.Element}
 */
export default function Hero({ personal }) {
  const [copied, setCopied] = useState(false);

  /**
   * Copies the contact email to the clipboard and briefly displays confirmation;
   * falls back to opening a `mailto:` link if clipboard access is unavailable.
   */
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
      <div className="container" style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div className="hero-main">
          <div>
            <div className="hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              <span>{personal.availability}</span>
            </div>

            <h1 className="hero-title">
              Brain <span className="hero-title-italic">Kolawole</span>
            </h1>

            <p className="hero-role-line">
              Software Engineer &amp; Cybersecurity · Physics, UNILAG
            </p>

            <p className="hero-summary">{personal.subheadline}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View selected work
                <IconArrowRight size={15} />
              </a>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleCopyEmail}
              >
                {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                {copied ? 'Email copied' : personal.email}
              </button>
            </div>

            <div className="hero-links">
              <a
                href={personal.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-link"
              >
                GitHub
                <IconArrowUpRight size={14} />
              </a>
              <a
                href={personal.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-link"
              >
                LinkedIn
                <IconArrowUpRight size={14} />
              </a>
              <a href="#quards" className="inline-link">
                Founder of QUARDS ↓
              </a>
            </div>
          </div>

          <div className="holo-stage" aria-label="Holographic hooded portrait">
            <div className="holo-float">
              <img
                src="/images/hero-hologram.jpg"
                alt="Hovering holographic hooded figure for Brain Kolawole"
                className="holo-image"
              />
            </div>
            <span className="holo-caption">Lagos, NG · Remote</span>
          </div>
        </div>

        <div className="hero-foot">
          <div className="hero-foot-stack">
            <span>Python &amp; FastAPI</span>
            <span>Node.js &amp; Express</span>
            <span>React</span>
            <span>Application Security</span>
          </div>
          <a href="#projects" className="inline-link" style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
            Scroll to work ↓
          </a>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconGithub,
  IconLinkedin,
  IconLock,
  IconMail,
  IconSend,
  PersonalMonogram,
} from './Icons';

export function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="section section-bordered">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <div className="hud-kicker">03 // Field Record</div>
            <h2 className="section-title">Engineering &amp; security timeline.</h2>
            <p className="section-subtitle">
              Production systems architected, audited, and hardened across web, API, and cloud stacks.
            </p>
          </div>
        </div>

        <div className="ledger">
          {experience.map((item) => (
            <article key={`${item.company}-${item.period}`} className="ledger-row">
              <div>
                <div className="ledger-period">{item.period}</div>
                <div className="ledger-location">{item.location}</div>
              </div>

              <div>
                <h3 className="ledger-role">{item.role}</h3>
                <div className="ledger-company">{item.company}</div>
                <p className="ledger-summary">{item.summary}</p>
                <ul className="ledger-bullets">
                  {item.achievements.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
                <div className="card-skills" style={{ marginBottom: 0 }}>
                  {item.stack.map((tech) => (
                    <span key={tech} className="silver-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactAndFooter({ personal, quards }) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    website: '', // honeypot anti-spam field
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  }

  function buildMailtoHref() {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');

    // Silently ignore bot submissions that fill the hidden honeypot field
    if (formState.website) {
      setStatus('success');
      return;
    }

    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('sending');

    const endpoint =
      import.meta.env.VITE_CONTACT_ENDPOINT ||
      `https://formsubmit.co/ajax/${encodeURIComponent(personal.email)}`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `Portfolio Inquiry from ${name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Could not deliver message right now.');
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err?.message ||
          'Direct delivery failed. You can open this message directly in your email app below.'
      );
    }
  }

  return (
    <>
      <section id="contact" className="section">
        <div className="container">
          <div className="section-header-row">
            <div className="section-header">
              <div className="hud-kicker">05 // Encrypted Channel</div>
              <h2 className="section-title">Initiate a build or security engagement.</h2>
              <p className="section-subtitle">
                Available for software engineering roles, AppSec assessments, and {quards.name} collaborations.
              </p>
            </div>
          </div>

          <div className="contact-grid">
            <div className="contact-panel">
              <div className="hero-hud-status" style={{ marginBottom: 18 }}>
                <span className="hud-pulse" aria-hidden="true" />
                <span>CHANNEL OPEN // RESPONSE &lt; 24H</span>
              </div>

              <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                Direct Comms — {personal.name}
              </h3>
              <p style={{ margin: 0, color: 'var(--silver-muted)', fontSize: '0.93rem' }}>
                Reach out directly via email or social channels to discuss full-stack roles, security reviews, or working together through {quards.name}.
              </p>

              <div className="email-bar">
                <span className="email-address">{personal.email}</span>
                <button type="button" className="btn btn-subtle" onClick={handleCopyEmail}>
                  {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="channel-tiles">
                <a
                  href={personal.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="channel-tile"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                    <IconGithub size={15} />
                    GitHub
                  </span>
                  <IconArrowUpRight size={14} />
                </a>

                <a
                  href={personal.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="channel-tile"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                    <IconLinkedin size={15} />
                    LinkedIn
                  </span>
                  <IconArrowUpRight size={14} />
                </a>

                <a href={`mailto:${personal.email}`} className="channel-tile">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                    <IconMail size={15} />
                    Mailto
                  </span>
                  <IconArrowUpRight size={14} />
                </a>

                <div className="channel-tile" style={{ cursor: 'default' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                    <IconLock size={15} />
                    PGP Key
                  </span>
                  <span style={{ color: 'var(--holo)', fontSize: '0.68rem' }}>READY</span>
                </div>
              </div>
            </div>

            <form className="contact-panel" onSubmit={handleSubmit} noValidate>
              {status === 'success' ? (
                <div className="form-success" role="status">
                  <strong style={{ display: 'block', marginBottom: 8, fontFamily: 'var(--font-mono)', fontSize: '0.92rem' }}>
                    TRANSMISSION DELIVERED // THANK YOU, {formState.name.toUpperCase()}
                  </strong>
                  <p style={{ margin: '0 0 18px', color: 'var(--silver)', fontSize: '0.9rem' }}>
                    Your message has been sent to {personal.email}. I&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="btn btn-wire"
                    onClick={() => {
                      setStatus('idle');
                      setErrorMsg('');
                      setFormState({ name: '', email: '', message: '', website: '' });
                    }}
                  >
                    New Transmission
                  </button>
                </div>
              ) : (
                <div className="form-grid">
                  {/* Hidden anti-spam honeypot */}
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                    value={formState.website}
                    onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                  />

                  <div className="form-row-2">
                    <div className="field">
                      <label htmlFor="contact-name">Identifier / Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        disabled={status === 'sending'}
                        placeholder="Jordan Taylor"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="contact-email">Return Address</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        disabled={status === 'sending'}
                        placeholder="jordan@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-message">Brief / Scope</label>
                    <textarea
                      id="contact-message"
                      required
                      disabled={status === 'sending'}
                      placeholder="Outline the role, system, or security engagement you want to discuss..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    />
                  </div>

                  {errorMsg && (
                    <div className="form-error" role="alert">
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                    <button
                      type="submit"
                      className="btn btn-chrome"
                      disabled={status === 'sending'}
                    >
                      {status === 'sending' ? 'Transmitting...' : 'Transmit Message'}
                      <IconSend size={14} />
                    </button>

                    {status === 'error' && (
                      <a href={buildMailtoHref()} className="btn btn-wire">
                        <IconMail size={14} />
                        Open In Email App
                      </a>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <PersonalMonogram size={26} />
            <span>
              © {new Date().getFullYear()} {personal.name.toUpperCase()} // FOUNDER OF {quards.name}
            </span>
          </div>
          <a href="#top" className="hero-telemetry-link">
            RETURN TO TOP ↑
          </a>
        </div>
      </footer>
    </>
  );
}

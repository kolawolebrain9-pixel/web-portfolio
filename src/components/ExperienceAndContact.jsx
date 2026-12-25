/**
 * @file ExperienceAndContact.jsx
 * @description Renders the chronological work/education ledger (`ExperienceSection`)
 * and the contact section with clipboard email copy, honeypot-protected AJAX form
 * submission, mailto fallback, and site footer (`ContactAndFooter`).
 */
import { useState } from 'react';
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconMail,
  IconSend,
  PersonalMonogram,
} from './Icons';

/**
 * Displays chronological work and academic experience entries.
 *
 * @param {object} props
 * @param {Array<object>} props.experience - Ordered experience records.
 * @returns {JSX.Element}
 */
export function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="section section-solid">
      <div className="container">
        <div className="section-intro">
          <div className="section-label">03 / Experience</div>
          <div>
            <h2 className="section-heading">
              Work &amp; <span className="serif-accent">education.</span>
            </h2>
            <p className="section-lead">
              Software engineering, security projects, and academic background.
            </p>
          </div>
        </div>

        <div className="exp-ledger">
          {experience.map((item) => (
            <article key={`${item.company}-${item.period}`} className="exp-row">
              <div>
                <div className="exp-date">{item.period}</div>
                <div className="exp-loc">{item.location}</div>
              </div>

              <div>
                <h3 className="exp-role">{item.role}</h3>
                <div className="exp-org">{item.company}</div>
                <p className="exp-summary">{item.summary}</p>
                <ul className="exp-bullets">
                  {item.achievements.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Renders the contact form, direct email/social links, and page footer.
 *
 * @param {object} props
 * @param {object} props.personal - Personal email, name, and social profile URLs.
 * @param {object} props.quards - QUARDS brand metadata referenced in copy and footer.
 * @returns {JSX.Element}
 */
export function ContactAndFooter({ personal, quards }) {
  const [copied, setCopied] = useState(false);
  // Controlled contact form fields (`website` serves as a hidden anti-spam honeypot)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  });
  // Submission lifecycle: 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  /** Copies the contact email to the clipboard, falling back to a `mailto:` navigation. */
  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  }

  /** Builds a pre-filled `mailto:` URI used as a fallback if AJAX delivery fails. */
  function buildMailtoHref() {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  }

  /**
   * Validates form inputs, silently short-circuits honeypot bot submissions,
   * and posts the message to the configured endpoint (or FormSubmit fallback).
   *
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');

    // Silently report success if the hidden honeypot field was populated by a bot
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
      <section id="contact" className="section section-solid">
        <div className="container">
          <div className="section-intro">
            <div className="section-label">05 / Contact</div>
            <div>
              <h2 className="section-heading">
                Get in <span className="serif-accent">touch.</span>
              </h2>
              <p className="section-lead">
                Open to software engineering roles, security work, and collaborations through {quards.name}.
              </p>
            </div>
          </div>

          <div className="contact-layout">
            <div>
              <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '15px', lineHeight: 1.7 }}>
                Send a note using the form or email me directly. I respond quickly to engineering roles, technical reviews, and product builds.
              </p>

              <div className="contact-email-row">
                <span className="contact-email">{personal.email}</span>
                <button type="button" className="btn btn-ghost" style={{ height: 34, padding: '0 12px' }} onClick={handleCopyEmail}>
                  {copied ? <IconCheck size={13} /> : <IconCopy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="contact-socials">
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
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {status === 'success' ? (
                <div className="form-feedback" role="status">
                  <strong style={{ display: 'block', marginBottom: 6 }}>
                    Message sent — thanks, {formState.name}.
                  </strong>
                  <p style={{ margin: '0 0 16px', color: 'var(--ink-secondary)' }}>
                    Delivered to {personal.email}. I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      setStatus('idle');
                      setErrorMsg('');
                      setFormState({ name: '', email: '', message: '', website: '' });
                    }}
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <div className="form-grid">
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
                      <label htmlFor="contact-name">Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        disabled={status === 'sending'}
                        placeholder="Your name"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        disabled={status === 'sending'}
                        placeholder="you@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      required
                      disabled={status === 'sending'}
                      placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    />
                  </div>

                  {errorMsg && (
                    <div className="form-feedback" role="alert">
                      {errorMsg}
                    </div>
                  )}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                    <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                      {status === 'sending' ? 'Sending...' : 'Send message'}
                      <IconSend size={14} />
                    </button>

                    {status === 'error' && (
                      <a href={buildMailtoHref()} className="btn btn-ghost">
                        <IconMail size={14} />
                        Open in email app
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
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <PersonalMonogram size={22} />
            <span>
              © {new Date().getFullYear()} {personal.name} · Founder of {quards.name}
            </span>
          </div>
          <a href="#top" className="inline-link">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}

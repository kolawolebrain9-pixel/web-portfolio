import { useEffect, useRef, useState } from 'react';
import { IconArrowUpRight, IconClose, IconGithub, IconLock } from './Icons';
import ProjectVisual from './ProjectVisual';

export default function Projects({ filters, projects }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);

  const flagship = projects[0];
  const indexProjects = projects.slice(1);
  const visibleIndex =
    activeFilter === 'All'
      ? indexProjects
      : indexProjects.filter((p) => p.categories.includes(activeFilter));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  function handleDialogClick(e) {
    if (e.target === dialogRef.current) {
      setSelectedProject(null);
    }
  }

  return (
    <section id="projects" className="section section-solid">
      <div className="container">
        <div className="section-intro">
          <div className="section-label">01 / Projects</div>
          <div>
            <h2 className="section-heading">
              Selected work &amp; <span className="serif-accent">security tools.</span>
            </h2>
            <p className="section-lead">
              A live phishing-defense product plus four open-source Python security tools backed by automated tests.
            </p>
          </div>
        </div>

        {/* Flagship Editorial Showcase — Vouch */}
        {flagship && (
          <article className="flagship">
            <div
              className="flagship-media"
              onClick={() => setSelectedProject(flagship)}
              role="button"
              tabIndex={0}
              aria-label={`Open architecture details for ${flagship.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(flagship);
                }
              }}
            >
              <div className="browser-chrome" aria-hidden="true">
                <div className="browser-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span>email-guardian-backend.onrender.com</span>
              </div>
              <img
                src={flagship.previewImage}
                alt={`${flagship.title} live inbox interface`}
                className="flagship-img"
              />
            </div>

            <div>
              <div className="flagship-meta">
                <span>Flagship · {flagship.year}</span>
                <span>·</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <IconLock size={12} />
                  Private Repo
                </span>
              </div>

              <h3 className="flagship-title">{flagship.title}</h3>
              <p className="flagship-desc">{flagship.tagline}</p>

              <div className="flagship-specs">
                <div className="spec-row">
                  <span className="spec-key">Security</span>
                  <span className="spec-val">AES-256-GCM · SHA-256 hashes · Read-only OAuth2</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Stack</span>
                  <span className="spec-val">React 18 · Node.js · Express · Python FastAPI</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Storage</span>
                  <span className="spec-val">PostgreSQL &amp; SQLite (zero stored email bodies)</span>
                </div>
              </div>

              <div className="flagship-actions">
                <a
                  href={flagship.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Open live demo
                  <IconArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setSelectedProject(flagship)}
                >
                  Read architecture
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Open-Source Engineering Index */}
        <div className="index-header">
          <h3 className="index-title">Open-Source Python Security Repositories</h3>

          <div className="filter-tabs" role="tablist" aria-label="Filter open-source repositories">
            {['All', 'Cybersecurity', 'Python'].map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="project-index">
          {visibleIndex.map((project, idx) => (
            <article
              key={project.id}
              className="index-row"
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${project.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
            >
              <span className="index-num">{String(idx + 2).padStart(2, '0')}</span>

              <div>
                <div className="index-name">{project.title}</div>
                <span className="index-metric">{project.metrics[2] || project.metrics[0]}</span>
              </div>

              <p className="index-desc">{project.tagline}</p>

              <span className="index-stack">{project.stack.slice(0, 3).join(' · ')}</span>

              <span className="index-cta">
                Details
                <IconArrowUpRight size={14} />
              </span>
            </article>
          ))}
        </div>
      </div>

      {/* Native <dialog> Slide-Over Detail Sheet */}
      <dialog
        ref={dialogRef}
        className="project-sheet"
        aria-labelledby="sheet-project-title"
        onCancel={(e) => {
          e.preventDefault();
          setSelectedProject(null);
        }}
        onClick={handleDialogClick}
      >
        {selectedProject && (
          <>
            <div className="sheet-header">
              <div>
                <div className="section-label" style={{ marginBottom: 4 }}>
                  {selectedProject.year} · {selectedProject.categories.join(' / ')}
                </div>
                <h3 id="sheet-project-title" style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em' }}>
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <IconClose size={17} />
              </button>
            </div>

            <div className="sheet-visual">
              {selectedProject.previewImage ? (
                <img
                  src={selectedProject.previewImage}
                  alt={`${selectedProject.title} preview`}
                />
              ) : (
                <ProjectVisual type={selectedProject.previewType} />
              )}
            </div>

            <div className="sheet-body">
              <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '15px', lineHeight: 1.7 }}>
                {selectedProject.overview}
              </p>

              <div className="sheet-subhead">Key Engineering &amp; Security Highlights</div>
              <ul className="sheet-list">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <div className="sheet-subhead">Technologies</div>
              <div className="sheet-stack-line">
                {selectedProject.stack.join(' · ')}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 }}>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    Open live demo
                    <IconArrowUpRight size={15} />
                  </a>
                )}

                {selectedProject.privateRepo ? (
                  <span className="btn btn-ghost" style={{ cursor: 'default', opacity: 0.72 }}>
                    <IconLock size={14} />
                    Private Repository
                  </span>
                ) : (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <IconGithub size={15} />
                    View on GitHub
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

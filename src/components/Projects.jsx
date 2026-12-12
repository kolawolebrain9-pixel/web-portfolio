import { useEffect, useState } from 'react';
import { IconArrowUpRight, IconClose, IconGithub, IconLock } from './Icons';
import ProjectVisual from './ProjectVisual';

export default function Projects({ filters, projects }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter));

  useEffect(() => {
    if (!selectedProject) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e) {
      if (e.key === 'Escape') setSelectedProject(null);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section section-bordered">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <div className="hud-kicker">01 // Operational Systems</div>
            <h2 className="section-title">Shipped platforms &amp; security tooling.</h2>
            <p className="section-subtitle">
              Full-stack web applications, hardened Node.js services, and Python security utilities engineered end to end.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects by technology">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter === 'All' ? 'All Systems' : filter}
              </button>
            ))}
          </div>
        </div>

        <div className="dossier-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="dossier-card">
              <div
                className="dossier-visual"
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                aria-label={`Open dossier for ${project.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
              >
                {project.previewImage ? (
                  <img
                    src={project.previewImage}
                    alt={`${project.title} live interface preview`}
                    className="dossier-screenshot"
                  />
                ) : (
                  <ProjectVisual type={project.previewType} />
                )}
              </div>

              <div className="dossier-body">
                <div className="dossier-meta">
                  <span className="dossier-year">{project.categories.join(' · ')}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {project.featured && <span className="dossier-featured">Primary</span>}
                    <span className="dossier-year">{project.year}</span>
                  </div>
                </div>

                <h3 className="dossier-title">{project.title}</h3>
                <p className="dossier-desc">{project.tagline}</p>

                <div className="dossier-metrics">
                  {project.metrics.map((metric) => (
                    <span key={metric} className="metric-tag">
                      {metric}
                    </span>
                  ))}
                </div>

                <div className="card-skills" style={{ marginBottom: 18 }}>
                  {project.stack.map((tech) => (
                    <span key={tech} className="silver-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="dossier-actions">
                  <button
                    type="button"
                    className="btn btn-subtle"
                    onClick={() => setSelectedProject(project)}
                  >
                    Inspect Dossier
                  </button>

                  <div className="dossier-links">
                    {project.privateRepo ? (
                      <span className="text-link" style={{ cursor: 'default', opacity: 0.72 }}>
                        <IconLock size={13} />
                        Private Repo
                      </span>
                    ) : (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                      >
                        <IconGithub size={14} />
                        Source
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                      >
                        Live Demo
                        <IconArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-panel">
            <div className="modal-header">
              <div>
                <div className="hud-kicker" style={{ marginBottom: 8 }}>
                  SYSTEM DOSSIER // {selectedProject.year}
                </div>
                <h3 id="modal-project-title" className="dossier-title" style={{ margin: 0 }}>
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <IconClose size={18} />
              </button>
            </div>

            <div style={{ height: 260, borderBottom: '1px solid var(--line)', overflow: 'hidden', background: '#07090d' }}>
              {selectedProject.previewImage ? (
                <img
                  src={selectedProject.previewImage}
                  alt={`${selectedProject.title} live interface preview`}
                  className="dossier-screenshot"
                />
              ) : (
                <ProjectVisual type={selectedProject.previewType} />
              )}
            </div>

            <div className="modal-content">
              <div className="dossier-metrics">
                {selectedProject.metrics.map((metric) => (
                  <span key={metric} className="metric-tag">
                    {metric}
                  </span>
                ))}
              </div>

              <p style={{ margin: 0, color: 'var(--silver-muted)' }}>
                {selectedProject.overview}
              </p>

              <div className="modal-label">Architecture &amp; Security Highlights</div>
              <ul className="modal-list">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <div className="modal-label">Stack</div>
              <div className="card-skills" style={{ marginBottom: 24 }}>
                {selectedProject.stack.map((tech) => (
                  <span key={tech} className="silver-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-chrome"
                  >
                    Open Live Demo
                    <IconArrowUpRight size={15} />
                  </a>
                )}
                {selectedProject.privateRepo ? (
                  <span className="btn btn-wire" style={{ cursor: 'default', opacity: 0.78 }}>
                    <IconLock size={14} />
                    Proprietary / Private Repo
                  </span>
                ) : (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-wire"
                  >
                    <IconGithub size={15} />
                    View Repository
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

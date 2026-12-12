import { useState } from 'react';
import { IconArrowUpRight } from './Icons';

export default function CodeTerminal({ snippets }) {
  const [activeId, setActiveId] = useState(snippets[0].id);
  const activeSnippet = snippets.find((s) => s.id === activeId) || snippets[0];

  return (
    <div className="terminal-card" aria-label="Real code excerpts from GitHub repositories">
      <div className="terminal-topbar">
        <span className="terminal-id">CODE SAMPLES</span>

        <div className="terminal-tabs" role="tablist" aria-label="Source file tabs">
          {snippets.map((snippet) => (
            <button
              key={snippet.id}
              type="button"
              role="tab"
              aria-selected={snippet.id === activeSnippet.id}
              className={`terminal-tab ${snippet.id === activeSnippet.id ? 'active' : ''}`}
              onClick={() => setActiveId(snippet.id)}
            >
              {snippet.filename}
            </button>
          ))}
        </div>
      </div>

      <div className="terminal-body" role="tabpanel">
        {activeSnippet.lines.map((tokens, idx) => (
          <div key={idx} className="code-line">
            <span className="line-num">{idx + 1}</span>
            <span>
              {tokens.length === 0
                ? ' '
                : tokens.map((tok, tIdx) => (
                    <span key={tIdx} className={`tok-${tok.t}`}>
                      {tok.v}
                    </span>
                  ))}
            </span>
          </div>
        ))}
      </div>

      <div className="terminal-footer">
        <div className="terminal-cmd-row">
          <div className="terminal-cmd" title={activeSnippet.repoPath}>
            <span>//</span>
            {activeSnippet.repoPath}
          </div>
          <a
            href={activeSnippet.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="run-btn"
          >
            GitHub
            <IconArrowUpRight size={12} />
          </a>
        </div>
        {activeSnippet.caption && (
          <div
            style={{
              marginTop: 8,
              fontSize: '0.78rem',
              color: 'var(--silver-muted)',
            }}
          >
            {activeSnippet.caption}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { IconArrowUpRight } from './Icons';

export default function CodeTerminal({ snippets }) {
  const [activeId, setActiveId] = useState(snippets[0].id);
  const activeSnippet = snippets.find((s) => s.id === activeId) || snippets[0];

  return (
    <div className="code-pane" aria-label="Real code excerpts from GitHub repositories">
      <div className="code-pane-head">
        <div className="code-tabs" role="tablist" aria-label="Source file tabs">
          {snippets.map((snippet) => (
            <button
              key={snippet.id}
              type="button"
              role="tab"
              aria-selected={snippet.id === activeSnippet.id}
              className={`code-tab ${snippet.id === activeSnippet.id ? 'active' : ''}`}
              onClick={() => setActiveId(snippet.id)}
            >
              {snippet.filename}
            </button>
          ))}
        </div>

        <a
          href={activeSnippet.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-link"
          style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}
        >
          Source
          <IconArrowUpRight size={13} />
        </a>
      </div>

      <div className="code-body" role="tabpanel">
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

      <div className="code-pane-foot">
        <span>{activeSnippet.caption}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', whiteSpace: 'nowrap' }}>
          {activeSnippet.repoPath}
        </span>
      </div>
    </div>
  );
}

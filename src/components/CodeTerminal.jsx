import { useState } from 'react';
import { IconPlay } from './Icons';

export default function CodeTerminal({ snippets }) {
  const [activeId, setActiveId] = useState(snippets[0].id);
  const [ranMap, setRanMap] = useState({ [snippets[0].id]: true });

  const activeSnippet = snippets.find((s) => s.id === activeId) || snippets[0];
  const hasOutput = Boolean(ranMap[activeSnippet.id]);

  function handleRun() {
    setRanMap((prev) => ({ ...prev, [activeSnippet.id]: true }));
  }

  return (
    <div className="terminal-card" aria-label="Interactive QUARDS stack console">
      <div className="terminal-topbar">
        <span className="terminal-id">BK // CONSOLE</span>

        <div className="terminal-tabs" role="tablist" aria-label="Code language tabs">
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
          <div className="terminal-cmd" title={activeSnippet.command}>
            <span>$</span>
            {activeSnippet.command}
          </div>
          <button type="button" className="run-btn" onClick={handleRun}>
            <IconPlay size={11} />
            Run
          </button>
        </div>

        {hasOutput && (
          <div className="terminal-output" aria-live="polite">
            {activeSnippet.output.map((line, i) => (
              <div key={`${activeSnippet.id}-${i}`}>{line}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

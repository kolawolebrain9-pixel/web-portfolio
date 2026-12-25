/**
 * @file CodeTerminal.jsx
 * @description Tabbed, syntax-highlighted code viewer that displays real code
 * excerpts from GitHub repositories with one-click clipboard copy and source links.
 */
import { useState } from 'react';
import { IconArrowUpRight, IconCheck, IconCopy } from './Icons';

/**
 * Interactive tabbed code pane rendering pre-tokenized source lines.
 *
 * @param {object} props
 * @param {Array<object>} props.snippets - List of snippet objects with `id`, `filename`, `repoUrl`, `repoPath`, `caption`, and `lines`.
 * @returns {JSX.Element}
 */
export default function CodeTerminal({ snippets }) {
  const [activeId, setActiveId] = useState(snippets[0].id);
  const [copied, setCopied] = useState(false);
  const activeSnippet = snippets.find((s) => s.id === activeId) || snippets[0];

  /** Reconstructs plain-text source from token arrays and copies it to the clipboard. */
  async function handleCopyCode() {
    const plainText = activeSnippet.lines
      .map((tokens) => tokens.map((tok) => tok.v).join(''))
      .join('\n');
    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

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
              onClick={() => {
                setActiveId(snippet.id);
                setCopied(false);
              }}
            >
              {snippet.filename}
            </button>
          ))}
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-link"
            style={{ background: 'none', border: 'none', padding: 0, fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}
          >
            {copied ? <IconCheck size={12} /> : <IconCopy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>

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

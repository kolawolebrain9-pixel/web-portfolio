/**
 * @file ProjectVisual.jsx
 * @description Monochrome obsidian and brushed-silver architectural SVG preview
 * schematics rendered in the project detail sheet when no raster screenshot is set.
 */

/**
 * Renders a project-specific technical SVG diagram based on `type`.
 *
 * @param {object} props
 * @param {'vouch' | 'security' | 'telemetry' | 'gateway' | 'vault' | 'workspace' | string} props.type - Preview schematic variant.
 * @returns {JSX.Element}
 */
export default function ProjectVisual({ type }) {
  switch (type) {
    case 'vouch':
      return (
        <svg viewBox="0 0 420 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="420" height="200" fill="#07090d" />
          <g stroke="rgba(203,213,225,0.06)" strokeWidth="1">
            <line x1="0" y1="42" x2="420" y2="42" />
            <line x1="0" y1="100" x2="420" y2="100" />
            <line x1="0" y1="158" x2="420" y2="158" />
          </g>
          {/* Vouch Inbox & Telemetry Mockup */}
          <rect x="24" y="24" width="372" height="152" fill="#0c0f15" stroke="rgba(226,232,240,0.22)" />
          <rect x="24" y="24" width="372" height="26" fill="#121620" stroke="rgba(203,213,225,0.14)" />
          <text x="38" y="40" fill="#f8fafc" fontSize="9.2" fontWeight="700" fontFamily="monospace">VOUCH // PASSIVE INBOX GUARDIAN</text>
          <text x="312" y="40" fill="#f2f1ed" fontSize="8.2" fontFamily="monospace">AES-256-GCM</text>

          {/* Row 1: Safe */}
          <rect x="38" y="62" width="344" height="28" fill="#080a0f" stroke="rgba(203,213,225,0.14)" />
          <circle cx="52" cy="76" r="4" fill="#cbd5e1" />
          <text x="66" y="79" fill="#e2e8f0" fontSize="9" fontFamily="monospace">github.com · Security alert verified</text>
          <text x="336" y="79" fill="#94a3b8" fontSize="8.2" fontFamily="monospace">SAFE</text>

          {/* Row 2: Caution */}
          <rect x="38" y="96" width="344" height="28" fill="#080a0f" stroke="rgba(242,241,237,0.28)" />
          <circle cx="52" cy="110" r="4" fill="#f2f1ed" />
          <text x="66" y="113" fill="#e2e8f0" fontSize="9" fontFamily="monospace">billing-notice.co · Redirect mismatch</text>
          <text x="322" y="113" fill="#f2f1ed" fontSize="8.2" fontFamily="monospace">VERIFY</text>

          {/* Row 3: Scam / SHA-256 Community Fingerprint */}
          <rect x="38" y="130" width="344" height="34" fill="rgba(255,255,255,0.04)" stroke="rgba(248,250,252,0.42)" />
          <circle cx="52" cy="147" r="4" fill="#f8fafc" />
          <text x="66" y="144" fill="#f8fafc" fontSize="9" fontWeight="700" fontFamily="monospace">URGENT: Verify account · Brand spoof</text>
          <text x="66" y="157" fill="#94a3b8" fontSize="7.8" fontFamily="monospace">SHA-256 fingerprint matched · 212 reports today</text>
          <text x="324" y="147" fill="#f8fafc" fontSize="8.2" fontFamily="monospace">PHISH</text>
        </svg>
      );

    case 'security':
      return (
        <svg viewBox="0 0 420 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="420" height="200" fill="#07090d" />
          <g stroke="rgba(203,213,225,0.06)" strokeWidth="1">
            <line x1="0" y1="40" x2="420" y2="40" />
            <line x1="0" y1="90" x2="420" y2="90" />
            <line x1="0" y1="140" x2="420" y2="140" />
            <line x1="120" y1="0" x2="120" y2="200" />
            <line x1="270" y1="0" x2="270" y2="200" />
          </g>
          <rect x="26" y="30" width="234" height="140" fill="#0c0f15" stroke="rgba(226,232,240,0.2)" />
          <text x="40" y="50" fill="#f8fafc" fontSize="9.2" fontWeight="700" fontFamily="monospace">API SENTINEL // OWASP GATE</text>
          <rect x="40" y="64" width="204" height="22" fill="rgba(242,241,237,0.07)" stroke="rgba(242,241,237,0.3)" />
          <text x="50" y="78" fill="#f2f1ed" fontSize="9" fontFamily="monospace">PASS  TLS 1.3 · HSTS · CSP</text>
          <rect x="40" y="94" width="204" height="22" fill="rgba(255,255,255,0.03)" stroke="rgba(203,213,225,0.2)" />
          <text x="50" y="108" fill="#cbd5e1" fontSize="9" fontFamily="monospace">CHECK CORS · OpenAPI · /.env</text>
          <rect x="40" y="124" width="204" height="22" fill="rgba(255,255,255,0.05)" stroke="rgba(248,250,252,0.35)" />
          <text x="50" y="138" fill="#f8fafc" fontSize="9" fontFamily="monospace">SARIF 2.1.0 CI export ready</text>

          <polygon points="336,52 384,100 336,148 288,100" fill="rgba(226,232,240,0.05)" stroke="rgba(226,232,240,0.45)" strokeWidth="1.2" />
          <polygon points="336,64 372,100 336,136 300,100" fill="none" stroke="rgba(242,241,237,0.35)" strokeDasharray="4 3" />
          <text x="336" y="98" textAnchor="middle" fill="#f8fafc" fontSize="18" fontWeight="700" fontFamily="monospace">A+</text>
          <text x="336" y="114" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">POSTURE</text>
        </svg>
      );

    case 'telemetry':
      return (
        <svg viewBox="0 0 420 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="420" height="200" fill="#07090d" />
          <g stroke="rgba(203,213,225,0.07)" strokeWidth="1">
            <line x1="24" y1="152" x2="396" y2="152" />
            <line x1="24" y1="112" x2="396" y2="112" />
            <line x1="24" y1="72" x2="396" y2="72" />
          </g>
          <path
            d="M24 142 L68 138 L108 140 L145 124 L182 132 L212 56 L244 128 L286 122 L326 118 L360 126 L396 112"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 142 L68 138 L108 140 L145 124 L182 132 L212 56 L244 128 L286 122 L326 118 L360 126 L396 112 L396 170 L24 170 Z"
            fill="rgba(242,241,237,0.09)"
          />
          <circle cx="212" cy="56" r="5" fill="#f2f1ed" />
          <circle cx="212" cy="56" r="13" fill="none" stroke="rgba(242,241,237,0.45)" strokeWidth="1" />
          <rect x="232" y="34" width="162" height="28" fill="#0d1016" stroke="rgba(226,232,240,0.35)" />
          <text x="242" y="51" fill="#e2e8f0" fontSize="9" fontFamily="monospace">Z-SCORE SPIKE // Z=33.2</text>
          <text x="26" y="40" fill="#64748b" fontSize="9.2" fontFamily="monospace">PULSESIEM // LOG ANOMALY</text>
        </svg>
      );

    case 'gateway':
      return (
        <svg viewBox="0 0 420 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="420" height="200" fill="#07090d" />
          <rect x="24" y="44" width="88" height="28" fill="#0d1016" stroke="rgba(203,213,225,0.2)" />
          <text x="38" y="61" fill="#94a3b8" fontSize="9.2" fontFamily="monospace">POST /hook</text>
          <rect x="24" y="86" width="88" height="28" fill="#0d1016" stroke="rgba(203,213,225,0.2)" />
          <text x="38" y="103" fill="#94a3b8" fontSize="9.2" fontFamily="monospace">API Client</text>
          <rect x="24" y="128" width="88" height="28" fill="rgba(255,255,255,0.04)" stroke="rgba(248,250,252,0.38)" />
          <text x="34" y="145" fill="#f8fafc" fontSize="9.2" fontFamily="monospace">429 DENY</text>

          <path d="M112 58 L162 96 M112 100 L162 100 M112 142 L162 104" stroke="#94a3b8" strokeWidth="1.2" opacity="0.65" />
          <path d="M262 100 L306 72 M262 100 L306 128" stroke="#f2f1ed" strokeWidth="1.4" opacity="0.8" />

          <rect x="162" y="62" width="100" height="76" fill="#0e1219" stroke="#e2e8f0" strokeWidth="1.3" />
          <text x="212" y="96" textAnchor="middle" fill="#f8fafc" fontSize="9.8" fontWeight="700" fontFamily="monospace">RELAYSHIELD</text>
          <text x="212" y="114" textAnchor="middle" fill="#94a3b8" fontSize="8.2" fontFamily="monospace">HMAC // REDIS</text>

          <rect x="306" y="54" width="88" height="36" fill="#0d1016" stroke="rgba(242,241,237,0.4)" />
          <text x="350" y="76" textAnchor="middle" fill="#f2f1ed" fontSize="9.2" fontFamily="monospace">Core API</text>
          <rect x="306" y="110" width="88" height="36" fill="#0d1016" stroke="rgba(203,213,225,0.25)" />
          <text x="350" y="132" textAnchor="middle" fill="#cbd5e1" fontSize="9.2" fontFamily="monospace">Retry DLQ</text>
        </svg>
      );

    case 'vault':
      return (
        <svg viewBox="0 0 420 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="420" height="200" fill="#07090d" />
          <rect x="32" y="30" width="356" height="140" fill="#0c0f15" stroke="rgba(226,232,240,0.22)" />
          <rect x="48" y="48" width="110" height="7" fill="#cbd5e1" opacity="0.55" />
          <rect x="294" y="44" width="76" height="18" fill="rgba(242,241,237,0.08)" stroke="rgba(242,241,237,0.35)" />
          <text x="332" y="56" textAnchor="middle" fill="#f2f1ed" fontSize="8.5" fontFamily="monospace">AES-256</text>

          <rect x="48" y="76" width="322" height="24" fill="#07090d" stroke="rgba(203,213,225,0.14)" />
          <text x="60" y="92" fill="#f8fafc" fontSize="9.2" fontFamily="monospace">DATABASE_URL</text>
          <text x="202" y="92" fill="#64748b" fontSize="9.2" fontFamily="monospace">••••••••••••••••••••</text>

          <rect x="48" y="108" width="322" height="24" fill="#07090d" stroke="rgba(203,213,225,0.14)" />
          <text x="60" y="124" fill="#cbd5e1" fontSize="9.2" fontFamily="monospace">JWT_SIGNING_KEY</text>
          <text x="202" y="124" fill="#64748b" fontSize="9.2" fontFamily="monospace">••••••••••••••••••••</text>

          <text x="48" y="154" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">$ zero-vault pull-env --env prod  // audit valid ✓</text>
        </svg>
      );

    case 'workspace':
      return (
        <svg viewBox="0 0 420 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="420" height="200" fill="#07090d" />
          {[0, 1, 2].map((col) => (
            <g key={col} transform={`translate(${26 + col * 126}, 26)`}>
              <rect width="114" height="148" fill="#0c0f15" stroke="rgba(203,213,225,0.16)" />
              <rect x="12" y="14" width="54" height="5" fill={col === 1 ? '#f2f1ed' : '#64748b'} opacity="0.85" />
              <rect x="12" y="34" width="90" height="38" fill="#121620" stroke="rgba(203,213,225,0.12)" />
              <rect x="20" y="45" width="60" height="4" fill="#e2e8f0" opacity="0.7" />
              <rect x="20" y="56" width="40" height="4" fill="#94a3b8" opacity="0.55" />
              <rect x="12" y="82" width="90" height="46" fill="#121620" stroke={col === 1 ? 'rgba(248,250,252,0.4)' : 'rgba(203,213,225,0.12)'} />
              <rect x="20" y="94" width="68" height="4" fill="#e2e8f0" opacity="0.7" />
              <rect x="20" y="106" width="46" height="4" fill="#f2f1ed" opacity="0.6" />
            </g>
          ))}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 420 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="420" height="200" fill="#07090d" />
          <path d="M100 100 L160 66 M100 100 L160 134 M248 66 L306 100 M248 134 L306 100" stroke="#94a3b8" strokeWidth="1.4" opacity="0.65" />
          <rect x="24" y="80" width="76" height="40" fill="#0d1016" stroke="rgba(203,213,225,0.32)" />
          <text x="62" y="104" textAnchor="middle" fill="#e2e8f0" fontSize="9.2" fontFamily="monospace">INGEST</text>

          <rect x="160" y="46" width="88" height="40" fill="#0d1016" stroke="rgba(203,213,225,0.28)" />
          <text x="204" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9.2" fontFamily="monospace">TRANSFORM</text>

          <rect x="160" y="114" width="88" height="40" fill="#0d1016" stroke="rgba(203,213,225,0.28)" />
          <text x="204" y="138" textAnchor="middle" fill="#cbd5e1" fontSize="9.2" fontFamily="monospace">AUDIT</text>

          <rect x="306" y="80" width="88" height="40" fill="rgba(242,241,237,0.08)" stroke="#f2f1ed" />
          <text x="350" y="104" textAnchor="middle" fill="#f2f1ed" fontSize="9.2" fontFamily="monospace">DEPLOY ✓</text>
        </svg>
      );
  }
}

/**
 * Portfolio Configuration — Brain Kolawole
 */

export const PORTFOLIO = {
  personal: {
    name: 'Brain Kolawole',
    monogram: 'BK',
    role: 'Software Engineer & Cybersecurity',
    location: 'Lagos, Nigeria · Remote',
    availability: 'Open to software & security roles',
    headlineTop: 'Brain Kolawole.',
    subheadline:
      'Full-stack developer and cybersecurity specialist working with Python, Node.js, and React. I build fast web apps, backend APIs, and practical security tools. Currently studying Physics at the University of Lagos (UNILAG).',
    aboutParagraphs: [
      'I build backend services, web interfaces, and security tools across Python, Node.js, and React. Most of my work focuses on practical application security: safe authentication, encryption at rest, rate limiting, and catching threats before they hit users.',
      'Alongside software engineering, I am building QUARDS as my independent tech brand and studying Physics at the University of Lagos (UNILAG), which shapes how I reason through complex systems from first principles.',
    ],
    pillars: [
      { code: '01', title: 'Python & FastAPI', sub: 'APIs · Security Tools · Testing' },
      { code: '02', title: 'Node.js & Express', sub: 'Backends · OAuth2 · Rate Limits' },
      { code: '03', title: 'React & UI', sub: 'Frontend · Vite · Tailwind' },
      { code: '04', title: 'Cybersecurity', sub: 'AppSec · Crypto · Log Analysis' },
    ],
    principles: [
      {
        code: '01',
        title: 'Security in the Design',
        detail:
          'Least-privilege OAuth scopes, encrypted tokens at rest, strict input validation, and clear threat models from the start.',
      },
      {
        code: '02',
        title: 'Simple, Testable Backends',
        detail:
          'Modular Python and Node.js code with automated test suites instead of fragile monoliths.',
      },
      {
        code: '03',
        title: 'Clear User Interfaces',
        detail:
          'Responsive React frontends that turn complex security signals into plain, readable feedback.',
      },
      {
        code: '04',
        title: 'Measured, Not Guessed',
        detail:
          'Benchmarks, statistical baselines, and real test fixtures to verify performance and detection accuracy.',
      },
    ],
    skillGroups: [
      {
        title: 'Security & AppSec',
        items: ['Phishing & Threat Analysis', 'AES-256-GCM', 'SHA-256 Fingerprinting', 'OAuth2', 'OWASP API Top 10', 'DNS & Link Analysis', 'Rate Limiting', 'Audit Chains'],
      },
      {
        title: 'Python & Node.js',
        items: ['Python 3', 'FastAPI', 'httpx / asyncio', 'dnspython', 'Pytest', 'Node.js', 'Express', 'PostgreSQL', 'SQLite'],
      },
      {
        title: 'Frontend & Ops',
        items: ['React 18', 'Vite', 'Tailwind CSS', 'JavaScript', 'HTML & CSS', 'Git & GitHub Actions', 'Docker', 'Linux'],
      },
    ],
    email: 'kolawolebrain9@gmail.com',
    links: {
      github: 'https://github.com/kolawolebrain9-pixel',
      linkedin: 'https://www.linkedin.com/in/brain-kolawole-7093b740b/',
    },
  },

  quards: {
    name: 'QUARDS',
    tagline: 'Building scalable and secure systems.',
    description:
      'My independent tech brand structured around the four suits of a playing card. Each symbol represents one part of how I design, build, secure, and ship software.',
    suits: [
      {
        id: 'heart',
        suit: 'heart',
        pillar: 'UI / UX & Frontend',
        shortLabel: 'UI / UX',
        description:
          'Clean layouts, design systems, and responsive React interfaces built for clarity and speed.',
        skills: ['UI / UX Design', 'React', 'Vite', 'Tailwind CSS', 'Design Systems', 'Accessibility'],
      },
      {
        id: 'club',
        suit: 'club',
        pillar: 'Backend & APIs',
        shortLabel: 'Backend',
        description:
          'Node.js and Python services, OAuth flows, clean data schemas, and dependable APIs.',
        skills: ['Node.js', 'Python', 'FastAPI', 'Express', 'PostgreSQL', 'SQLite'],
      },
      {
        id: 'spade',
        suit: 'spade',
        pillar: 'Cybersecurity & AppSec',
        shortLabel: 'Security',
        description:
          'Phishing defense, encryption at rest, API auditing, rate limiting, and defensive engineering.',
        skills: ['AppSec', 'AES-256-GCM', 'OWASP API Top 10', 'OAuth2 Security', 'Threat Detection', 'Audit Logs'],
      },
      {
        id: 'diamond',
        suit: 'diamond',
        pillar: 'Automation & Infrastructure',
        shortLabel: 'Systems',
        description:
          'Automated tests, Python tooling, Docker setups, and CI pipelines that keep deployments predictable.',
        skills: ['Python Automation', 'Pytest', 'Docker', 'GitHub Actions', 'Linux / Bash', 'CI/CD'],
      },
    ],
  },

  /**
   * Real code excerpts pulled directly from Brain Kolawole's public GitHub repositories.
   */
  codeShowcase: [
    {
      id: 'anomaly',
      filename: 'anomaly.py',
      repoPath: 'pulse-siem/pulse_siem/anomaly.py',
      repoUrl: 'https://github.com/kolawolebrain9-pixel/pulse-siem/blob/main/pulse_siem/anomaly.py',
      caption: 'Modified Z-score (MAD) spike detection with Iglewicz & Hoaglin fallback.',
      lines: [
        [
          { t: 'kw', v: 'def' },
          { t: 'plain', v: ' ' },
          { t: 'fn', v: 'compute_modified_z_score' },
          { t: 'plain', v: '(value: ' },
          { t: 'type', v: 'float' },
          { t: 'plain', v: ', baseline: Sequence[' },
          { t: 'type', v: 'float' },
          { t: 'plain', v: ']) -> ' },
          { t: 'type', v: 'float' },
          { t: 'plain', v: ':' },
        ],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'if not' },
          { t: 'plain', v: ' baseline:' },
        ],
        [
          { t: 'plain', v: '        ' },
          { t: 'kw', v: 'return' },
          { t: 'plain', v: ' ' },
          { t: 'num', v: '0.0' },
        ],
        [
          { t: 'plain', v: '    med = statistics.' },
          { t: 'fn', v: 'median' },
          { t: 'plain', v: '(baseline)' },
        ],
        [
          { t: 'plain', v: '    deviations = [' },
          { t: 'fn', v: 'abs' },
          { t: 'plain', v: '(x - med) ' },
          { t: 'kw', v: 'for' },
          { t: 'plain', v: ' x ' },
          { t: 'kw', v: 'in' },
          { t: 'plain', v: ' baseline]' },
        ],
        [
          { t: 'plain', v: '    mad = statistics.' },
          { t: 'fn', v: 'median' },
          { t: 'plain', v: '(deviations)' },
        ],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'if' },
          { t: 'plain', v: ' mad > ' },
          { t: 'num', v: '1e-9' },
          { t: 'plain', v: ':' },
        ],
        [
          { t: 'plain', v: '        ' },
          { t: 'kw', v: 'return' },
          { t: 'plain', v: ' MAD_CONSISTENCY_CONSTANT * (value - med) / mad' },
        ],
        [
          { t: 'plain', v: '    mean_ad = statistics.' },
          { t: 'fn', v: 'fmean' },
          { t: 'plain', v: '(deviations)' },
        ],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'if' },
          { t: 'plain', v: ' mean_ad > ' },
          { t: 'num', v: '1e-9' },
          { t: 'plain', v: ':' },
        ],
        [
          { t: 'plain', v: '        ' },
          { t: 'kw', v: 'return' },
          { t: 'plain', v: ' (value - med) / (' },
          { t: 'num', v: '1.253314' },
          { t: 'plain', v: ' * mean_ad)' },
        ],
      ],
    },
    {
      id: 'crypto',
      filename: 'crypto.py',
      repoPath: 'zero-vault/zero_vault/crypto.py',
      repoUrl: 'https://github.com/kolawolebrain9-pixel/zero-vault/blob/main/zero_vault/crypto.py',
      caption: 'Length-prefixed AAD binding ciphertext to version, salt, nonce, and (project:env:key).',
      lines: [
        [
          { t: 'kw', v: 'def' },
          { t: 'plain', v: ' ' },
          { t: 'fn', v: 'build_secret_aad' },
          { t: 'plain', v: '(project: ' },
          { t: 'type', v: 'str' },
          { t: 'plain', v: ', env: ' },
          { t: 'type', v: 'str' },
          { t: 'plain', v: ', key: ' },
          { t: 'type', v: 'str' },
          { t: 'plain', v: ') -> ' },
          { t: 'type', v: 'str' },
          { t: 'plain', v: ':' },
        ],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'return' },
          { t: 'plain', v: ' ' },
          { t: 'str', v: 'f"{project}:{env}:{key}"' },
        ],
        [],
        [
          { t: 'kw', v: 'def' },
          { t: 'plain', v: ' ' },
          { t: 'fn', v: '_length_prefix' },
          { t: 'plain', v: '(data: ' },
          { t: 'type', v: 'bytes' },
          { t: 'plain', v: ') -> ' },
          { t: 'type', v: 'bytes' },
          { t: 'plain', v: ':' },
        ],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'return' },
          { t: 'plain', v: ' struct.' },
          { t: 'fn', v: 'pack' },
          { t: 'plain', v: '(' },
          { t: 'str', v: '">I"' },
          { t: 'plain', v: ', ' },
          { t: 'fn', v: 'len' },
          { t: 'plain', v: '(data)) + data' },
        ],
        [],
        [
          { t: 'kw', v: 'def' },
          { t: 'plain', v: ' ' },
          { t: 'fn', v: '_build_gcm_aad' },
          { t: 'plain', v: '(version: ' },
          { t: 'type', v: 'int' },
          { t: 'plain', v: ', salt: ' },
          { t: 'type', v: 'bytes' },
          { t: 'plain', v: ', nonce: ' },
          { t: 'type', v: 'bytes' },
          { t: 'plain', v: ', aad: ' },
          { t: 'type', v: 'bytes' },
          { t: 'plain', v: ') -> ' },
          { t: 'type', v: 'bytes' },
          { t: 'plain', v: ':' },
        ],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'return' },
          { t: 'plain', v: ' (' },
        ],
        [
          { t: 'plain', v: '        struct.' },
          { t: 'fn', v: 'pack' },
          { t: 'plain', v: '(' },
          { t: 'str', v: '">I"' },
          { t: 'plain', v: ', version) + _length_prefix(salt)' },
        ],
        [
          { t: 'plain', v: '        + _length_prefix(nonce) + _length_prefix(aad)' },
        ],
        [{ t: 'plain', v: '    )' }],
      ],
    },
    {
      id: 'abuse',
      filename: 'abuse.py',
      repoPath: 'relay-shield/relay_shield/abuse.py',
      repoUrl: 'https://github.com/kolawolebrain9-pixel/relay-shield/blob/main/relay_shield/abuse.py',
      caption: 'Progressive exponential backoff for repeat auth-failure bans under an RLock.',
      lines: [
        [
          { t: 'kw', v: 'def' },
          { t: 'plain', v: ' ' },
          { t: 'fn', v: '_next_ban_duration_locked' },
          { t: 'plain', v: '(self, ip: ' },
          { t: 'type', v: 'str' },
          { t: 'plain', v: ', now: ' },
          { t: 'type', v: 'float' },
          { t: 'plain', v: ') -> tuple[' },
          { t: 'type', v: 'int' },
          { t: 'plain', v: ', ' },
          { t: 'type', v: 'float' },
          { t: 'plain', v: ']:' },
        ],
        [
          { t: 'plain', v: '    prev = self._strikes.' },
          { t: 'fn', v: 'get' },
          { t: 'plain', v: '(ip)' },
        ],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'if' },
          { t: 'plain', v: ' prev ' },
          { t: 'kw', v: 'is None or' },
          { t: 'plain', v: ' (now - prev[' },
          { t: 'num', v: '1' },
          { t: 'plain', v: ']) > self.strike_reset_seconds:' },
        ],
        [
          { t: 'plain', v: '        strikes = ' },
          { t: 'num', v: '1' },
        ],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'else' },
          { t: 'plain', v: ':' },
        ],
        [
          { t: 'plain', v: '        strikes = prev[' },
          { t: 'num', v: '0' },
          { t: 'plain', v: '] + ' },
          { t: 'num', v: '1' },
        ],
        [
          { t: 'plain', v: '    self._strikes[ip] = (strikes, now)' },
        ],
        [
          { t: 'plain', v: '    duration = ' },
          { t: 'fn', v: 'min' },
          { t: 'plain', v: '(' },
        ],
        [
          { t: 'plain', v: '        self.max_ban_seconds,' },
        ],
        [
          { t: 'plain', v: '        self.base_ban_seconds * (self.backoff_factor ** (strikes - ' },
          { t: 'num', v: '1' },
          { t: 'plain', v: ')),' },
        ],
        [{ t: 'plain', v: '    )' }],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'return' },
          { t: 'plain', v: ' strikes, duration' },
        ],
      ],
    },
  ],

  projectFilters: ['All', 'Cybersecurity', 'Python', 'Node.js', 'React'],

  projects: [
    {
      id: 'vouch-email-guardian',
      title: 'Vouch (Email Guardian)',
      tagline:
        'Passive phishing defense tool that scans Gmail strictly read-only, encrypts OAuth tokens at rest (AES-256-GCM), and turns spoofed-domain and link heuristics into calm, plain-English alerts without storing email bodies.',
      categories: ['Cybersecurity', 'Python', 'Node.js', 'React'],
      featured: true,
      year: '2026',
      previewType: 'vouch',
      previewImage: '/images/vouch-preview.png',
      metrics: ['AES-256-GCM tokens', 'SHA-256 privacy hashes', 'Read-only Gmail OAuth2'],
      stack: [
        'Python 3',
        'FastAPI',
        'dnspython',
        'Pytest',
        'Node.js',
        'Express',
        'React 18',
        'Vite',
        'Tailwind CSS',
        'PostgreSQL',
        'SQLite',
        'Google OAuth2',
      ],
      liveUrl: 'https://email-guardian-backend.onrender.com/',
      privateRepo: true,
      overview:
        'Vouch connects to Gmail with strictly read-only permissions (gmail.readonly). Incoming messages are checked for brand impersonation, spoofed links, and urgency lures, showing clear badges and plain-English explanations without saving raw email bodies. The repo also includes a companion Python FastAPI email and DNS analysis engine.',
      highlights: [
        'Encrypts Google OAuth tokens at rest with AES-256-GCM and enforces Express rate limiting plus read-only Gmail scopes.',
        'Computes SHA-256(sender_domain:normalized_subject) community fingerprints to track scam frequency without storing private message bodies.',
        'Includes a companion Python FastAPI threat engine (EmailParser, link_analyzer, EmailThreatAnalyzer, dnspython, Pydantic).',
        'Ships with a responsive React 18 + Tailwind UI, interactive sample inbox mode, and automated Node.js and Pytest suites.',
      ],
    },
    {
      id: 'api-sentinel',
      title: 'API Sentinel',
      tagline:
        'Async Python API security scanner that checks headers, CORS reflection, JWT weaknesses, exposed debug routes, and rate-limit behavior, exporting SARIF 2.1.0 reports for GitHub Actions.',
      categories: ['Cybersecurity', 'Python'],
      featured: true,
      year: '2026',
      previewType: 'security',
      metrics: ['SARIF 2.1.0 output', 'Async httpx engine', '11/11 tests passing'],
      stack: ['Python 3', 'asyncio', 'httpx', 'SARIF 2.1.0', 'OpenAPI', 'Docker', 'GitHub Actions'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/api-sentinel',
      overview:
        'API Sentinel audits HTTP APIs and OpenAPI 3.x specs against OWASP API Top 10 misconfigurations using bounded async concurrency, grading targets from A+ to F with CI-blocking exit codes.',
      highlights: [
        'Checks HSTS/CSP headers, CORS origin reflection with credentials, stack-trace leakage, exposed /.env or /debug routes, and burst rate limits.',
        'Includes offline JWT auditing for alg:none, missing or excessive expiration claims, PII payloads, and weak HS256 dev secrets.',
        'Exports SARIF 2.1.0 JSON for GitHub Code Scanning with --fail-on severity gates.',
      ],
    },
    {
      id: 'relay-shield',
      title: 'RelayShield',
      tagline:
        'HTTP reverse proxy protecting upstream APIs with Token Bucket and Sliding Window rate limiters, progressive credential-stuffing bans, HMAC webhook verification, and Prometheus metrics.',
      categories: ['Cybersecurity', 'Python'],
      featured: false,
      year: '2026',
      previewType: 'gateway',
      metrics: ['200k+ ops/sec limiter', 'Redis Lua + In-Memory', '12/12 tests passing'],
      stack: ['Python 3', 'httpx', 'Redis Lua', 'HMAC-SHA256', 'Prometheus', 'Docker', 'GitHub Actions'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/relay-shield',
      overview:
        'RelayShield sits in front of backend APIs to absorb traffic bursts, stop repeated auth failures, verify replay-safe HMAC-SHA256 webhook signatures, and expose live Prometheus metrics.',
      highlights: [
        'Thread-safe Token Bucket and Sliding Window limiters with both atomic Redis Lua scripts and an in-memory TTL backend.',
        'Detects repeated 401/403 auth failures per IP and applies exponential-backoff bans with Retry-After and X-RelayShield-* headers.',
        'Verifies inbound webhooks using constant-time hmac.compare_digest and replay timestamp windows.',
      ],
    },
    {
      id: 'pulse-siem',
      title: 'PulseSIEM',
      tagline:
        'Log ingestion and anomaly engine pairing signature rules (SQLi, XSS, path traversal, SSH brute-force) with Modified Z-Score spike detection and Shannon entropy scoring.',
      categories: ['Cybersecurity', 'Python'],
      featured: false,
      year: '2026',
      previewType: 'telemetry',
      metrics: ['Modified Z-Score (MAD)', 'Shannon entropy checks', '15/15 tests passing'],
      stack: ['Python 3', 'SQLite', 'HTTP API', 'HMAC Webhooks', 'Statistics', 'Docker'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/pulse-siem',
      overview:
        'PulseSIEM parses Nginx, OpenSSH, and JSON API logs into a SQLite incident store, combining rule-based threat detection with rolling statistical baselines.',
      highlights: [
        'Auto-detecting parsers for Nginx/Apache Combined logs, OpenSSH auth logs, and JSON access logs.',
        'Flags volume and error-rate spikes via rolling Z-Score and Modified Z-Score (MAD) alongside Shannon entropy checks for suspicious payloads.',
        'Includes a REST API (/ingest, /alerts, /stats), alert deduplication, HMAC-signed webhooks, and JSON/CSV exports.',
      ],
    },
    {
      id: 'zero-vault',
      title: 'ZeroVault',
      tagline:
        'Client-side encrypted .env and secret manager using scrypt key derivation, AES-256 authenticated encryption bound to project/env AAD, scoped RBAC tokens, and a SHA-256 hash-chained audit log.',
      categories: ['Cybersecurity', 'Python'],
      featured: false,
      year: '2026',
      previewType: 'vault',
      metrics: ['Zero plaintext on server', 'Hash-chained audit log', '17/17 tests passing'],
      stack: ['Python 3', 'scrypt', 'AES-256 AEAD', 'HMAC-SHA256', 'SQLite', 'RBAC CLI + API', 'Docker'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/zero-vault',
      overview:
        'ZeroVault encrypts .env secrets locally before upload so the server only stores authenticated ciphertext envelopes, hashed RBAC tokens, and a verifiable audit chain.',
      highlights: [
        'Derives per-secret keys via scrypt and binds ciphertext to project:env:key AAD to prevent cross-environment swapping or tampering.',
        'Enforces scoped Bearer tokens (read/write/admin per project and environment) stored strictly as SHA-256 hashes.',
        'Maintains a SHA-256 hash-chained audit log whose verify-audit command pinpoints any modified or deleted historical entry.',
      ],
    },
  ],

  experience: [
    {
      period: '2025 — Present',
      role: 'Founder & Full-Stack / Security Engineer',
      company: 'QUARDS',
      location: 'Lagos · Remote',
      summary:
        'Building scalable and secure systems across Python, Node.js, React, and AppSec, including Vouch (Email Guardian) and open-source Python security tools.',
      achievements: [
        'Built and deployed Vouch (Email Guardian) with React 18, Node.js/Express, PostgreSQL/SQLite, AES-256-GCM token encryption, and SHA-256 scam fingerprinting.',
        'Authored four open-source Python security projects (API Sentinel, RelayShield, PulseSIEM, ZeroVault) backed by 55 automated tests and CI workflows.',
        'Structured QUARDS around four core disciplines: UI/UX, Backend, Cybersecurity, and Infrastructure.',
      ],
      stack: ['Python', 'FastAPI', 'Node.js', 'Express', 'React', 'Cybersecurity'],
    },
    {
      period: 'Present',
      role: 'B.Sc. Physics (Undergraduate)',
      company: 'University of Lagos (UNILAG)',
      location: 'Lagos, Nigeria',
      summary:
        'Studying Physics with a focus on mathematical modeling, analytical problem-solving, and quantitative reasoning alongside software engineering.',
      achievements: [
        'Applying statistical modeling and first-principles thinking to anomaly detection, rate-limiting algorithms, and system design.',
        'Building full-stack web applications and security utilities alongside university coursework.',
      ],
      stack: ['Physics', 'Statistical Modeling', 'Python', 'Cybersecurity'],
    },
  ],
};

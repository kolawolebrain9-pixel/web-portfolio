/**
 * @file portfolio.js
 * @description Centralized portfolio content and configuration for Brain Kolawole,
 * including personal bio, QUARDS brand pillars, syntax-tokenized code excerpts,
 * project metadata, and experience history.
 */

/** @type {object} Master data object consumed across all portfolio sections. */
export const PORTFOLIO = {
  // Core personal profile, engineering principles, skills, and social links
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

  // QUARDS independent brand metadata and four playing-card discipline pillars
  quards: {
    name: 'QUARDS',
    tagline: 'Building scalable and secure systems.',
    websiteUrl: import.meta.env.VITE_QUARDS_URL || 'http://127.0.0.1:5174/',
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

  // Category filter labels shown above the open-source projects index
  projectFilters: ['All', 'Cybersecurity', 'Python', 'Node.js', 'React'],

  // Flagship product (index 0) followed by open-source security repositories
  projects: [
    {
      id: 'vouch-email-guardian',
      title: 'Vouch (Email Guardian)',
      tagline:
        'Passive Gmail phishing defense that scans strictly read-only, encrypts OAuth tokens at rest (AES-256-GCM), checks SPF/DKIM/DMARC, Safe Browsing, RDAP domain age, and punycode spoofs, and explains threats in calm, plain English without storing email bodies.',
      categories: ['Cybersecurity', 'Node.js', 'React'],
      featured: true,
      year: '2026',
      previewType: 'vouch',
      previewImage: '/images/vouch-preview.png',
      metrics: ['AES-256-GCM + Strict CSP', 'SPF/DKIM/DMARC + RDAP', 'Read-only Gmail OAuth2'],
      stack: [
        'Node.js',
        'Express',
        'React 18',
        'Vite',
        'Tailwind CSS',
        'PostgreSQL',
        'Node SQLite',
        'Google OAuth2',
        'Safe Browsing v4',
        'ICANN RDAP',
      ],
      liveUrl: 'https://vouch-26h8.onrender.com/',
      privateRepo: true,
      overview:
        'Vouch connects to Gmail with strictly read-only permissions (gmail.readonly) and HMAC-SHA256 signed HttpOnly sessions. Its Node.js threat engine combines SPF/DKIM/DMARC header checks, eTLD+1 & punycode homograph detection, Google Safe Browsing v4, ICANN RDAP domain-age checks, and risky attachment screening — turning signals into plain-English cards without storing full email bodies.',
      highlights: [
        'Hardened web & auth security: AES-256-GCM OAuth token encryption at rest, HMAC-SHA256 signed HttpOnly SameSite=Lax sessions, strict OAuth state CSRF validation, strict script-src CSP (externalized theme init), HSTS, Origin/Referer CSRF checks, strict PostgreSQL TLS, and tiered Express rate limiters.',
        'Multi-layer phishing engine: SPF/DKIM/DMARC verification, eTLD+1 & punycode (xn--) homograph detection, Google Safe Browsing v4 + ICANN RDAP/WHOIS domain-age lookups, unified brand registry with ambiguous-name gating, ESP click-tracker allowlisting, risky attachment checks, and prompt-injection guarded AI explanations.',
        'Privacy-preserving community consensus: computes SHA-256(sender_domain:normalized_subject) fingerprints without storing email bodies and enforces multi-user quorum gating (3+ distinct users, >=70% flag ratio) before surfacing scam warnings.',
        'Polished React 18 + Tailwind SPA: code-split routes, Smart Learned Sender trust (never suppressing critical attack signals), All/Review/Safe filters, Undo toast, Light/Dark mode, Google Limited Use Privacy Policy (/privacy), isolated per-browser Sample Inbox Demo, and Node.js automated test suites.',
      ],
    },
    {
      id: 'api-sentinel',
      title: 'API Sentinel',
      tagline:
        'Checks web APIs for common security mistakes like missing headers, weak JWT tokens, open CORS, and leaked debug routes, then exports a SARIF report GitHub Actions can use to block unsafe releases.',
      categories: ['Cybersecurity', 'Python'],
      featured: true,
      year: '2026',
      previewType: 'security',
      metrics: ['SARIF 2.1.0 output', 'Async httpx engine', '11/11 tests passing'],
      stack: ['Python 3', 'asyncio', 'httpx', 'SARIF 2.1.0', 'OpenAPI', 'Docker', 'GitHub Actions'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/api-sentinel',
      overview:
        'An automated security scanner for HTTP APIs and OpenAPI specs. It tests endpoints asynchronously against OWASP API Top 10 mistakes, grades the target from A+ to F, and fails CI builds when severe issues are found.',
      highlights: [
        'Tests security headers (HSTS, CSP), unsafe CORS reflection, stack-trace leaks, exposed /.env or /debug routes, and missing rate limits.',
        'Inspects JWTs offline to catch alg:none tokens, missing expiration times, exposed user data, and weak HS256 dev secrets.',
        'Exports SARIF 2.1.0 reports for GitHub Code Scanning and supports --fail-on severity rules in CI/CD.',
      ],
    },
    {
      id: 'relay-shield',
      title: 'RelayShield',
      tagline:
        'Sits in front of a backend API to stop traffic spikes, automatically ban repeated failed logins, and verify incoming webhooks before bad requests ever reach the server.',
      categories: ['Cybersecurity', 'Python'],
      featured: false,
      year: '2026',
      previewType: 'gateway',
      metrics: ['200k+ ops/sec limiter', 'Redis Lua + In-Memory', '12/12 tests passing'],
      stack: ['Python 3', 'httpx', 'Redis Lua', 'HMAC-SHA256', 'Prometheus', 'Docker', 'GitHub Actions'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/relay-shield',
      overview:
        'A lightweight security reverse proxy for backend services. It enforces rate limits, blocks credential-stuffing bots, checks signed webhooks, and exposes live Prometheus traffic metrics.',
      highlights: [
        'Implements thread-safe Token Bucket and Sliding Window rate limiters with both atomic Redis Lua scripts and an in-memory TTL store.',
        'Watches for repeated 401/403 login failures per IP and applies increasing ban durations with Retry-After headers.',
        'Checks webhook signatures with constant-time HMAC-SHA256 comparison and timestamp windows to block replay attacks.',
      ],
    },
    {
      id: 'pulse-siem',
      title: 'PulseSIEM',
      tagline:
        'Reads server and login logs, flags real attacks like SQL injection and SSH brute-forcing, and uses rolling statistics to catch sudden traffic or error spikes.',
      categories: ['Cybersecurity', 'Python'],
      featured: false,
      year: '2026',
      previewType: 'telemetry',
      metrics: ['Modified Z-Score (MAD)', 'Shannon entropy checks', '15/15 tests passing'],
      stack: ['Python 3', 'SQLite', 'HTTP API', 'HMAC Webhooks', 'Statistics', 'Docker'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/pulse-siem',
      overview:
        'A lightweight log monitoring tool that turns raw Nginx, OpenSSH, and JSON API logs into structured security alerts stored in SQLite, combining attack rules with statistical spike detection.',
      highlights: [
        'Automatically parses Nginx/Apache access logs, OpenSSH auth logs, and JSON API logs into one format.',
        'Catches sudden traffic and 4xx/5xx error spikes using Z-Score and Modified Z-Score (MAD) baselines, plus Shannon entropy for unusual encoded payloads.',
        'Provides a live REST API (/ingest, /alerts, /stats), alert deduplication, HMAC-signed webhook alerts, and JSON/CSV export.',
      ],
    },
    {
      id: 'zero-vault',
      title: 'ZeroVault',
      tagline:
        'Encrypts .env secrets on your own machine before uploading them, so the server never sees your real passwords and records every access in a tamper-evident audit log.',
      categories: ['Cybersecurity', 'Python'],
      featured: false,
      year: '2026',
      previewType: 'vault',
      metrics: ['Zero plaintext on server', 'Hash-chained audit log', '17/17 tests passing'],
      stack: ['Python 3', 'scrypt', 'AES-256 AEAD', 'HMAC-SHA256', 'SQLite', 'RBAC CLI + API', 'Docker'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/zero-vault',
      overview:
        'A zero-knowledge secret manager with a CLI and HTTP vault server. Secrets are locked locally before upload so the database holds only encrypted data, hashed access tokens, and a verifiable audit trail.',
      highlights: [
        'Derives keys with scrypt and locks each secret with AES-256 authenticated encryption tied to its project, environment, and key name (AAD) so encrypted values cannot be swapped or altered.',
        'Uses scoped Bearer tokens (read, write, or admin per project and environment) stored only as SHA-256 hashes.',
        'Links every audit log entry with SHA-256 hashes so running verify-audit immediately catches any edited or deleted history.',
      ],
    },
  ],

  // Chronological work and academic experience entries
  experience: [
    {
      period: '2023 — Present',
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

/**
 * Centralized Portfolio Configuration — Brain Kolawole + QUARDS Venture
 * ---------------------------------------------------------------------
 * Populated with verified projects from /home/quantum/Documents/email-guardian
 * and real personal details. Update email/LinkedIn whenever ready.
 */

export const PORTFOLIO = {
  personal: {
    name: 'Brain Kolawole',
    monogram: 'BK',
    role: 'Full-Stack Software Engineer & Cybersecurity Specialist',
    location: 'Lagos · Remote Worldwide',
    availability: 'BRAIN KOLAWOLE // SOFTWARE ENGINEER & CYBERSECURITY',
    headlineTop: 'Brain Kolawole.',
    subheadline:
      'Full-stack software engineer and cybersecurity specialist building fast, resilient web applications across Python, Node.js, and React — backed by an analytical foundation in Physics at the University of Lagos (UNILAG).',
    aboutParagraphs: [
      'I’m Brain Kolawole, a full-stack software engineer and cybersecurity specialist building fast, dependable web systems across Python, Node.js, React, and AppSec. From architecting resilient APIs and responsive interfaces to catching vulnerabilities before code reaches production, I focus on engineering software that is secure by design — while also shaping my independent tech brand, QUARDS.',
      'Alongside my engineering work, I study Physics at the University of Lagos (UNILAG), sharpening the first-principles analytical thinking I bring to complex systems and security problem-solving.',
    ],
    pillars: [
      { code: '01', title: 'Python & FastAPI', sub: 'Backends · Automation · SecOps' },
      { code: '02', title: 'Node.js & APIs', sub: 'Express · Auth · Gateways' },
      { code: '03', title: 'React & UI/UX', sub: 'Interfaces · Systems · Speed' },
      { code: '04', title: 'Cybersecurity', sub: 'AppSec · Phishing · Crypto' },
    ],
    principles: [
      {
        code: '01',
        title: 'Secure by Design',
        detail:
          'Least privilege, read-only OAuth scopes, AES-256-GCM token encryption, and privacy-preserving hashing built in from day one.',
      },
      {
        code: '02',
        title: 'Clean System Architecture',
        detail:
          'Predictable Python & Node.js services, well-tested threat engines, and modular codebases built to scale cleanly.',
      },
      {
        code: '03',
        title: 'Calm, Sharp Interfaces',
        detail:
          'Responsive React frontends that translate dense security signals into clear, human-readable explanations.',
      },
      {
        code: '04',
        title: 'First-Principles Rigor',
        detail:
          'Automated unit & integration tests, rate limiting, and analytical problem-solving grounded in Physics and engineering discipline.',
      },
    ],
    skillGroups: [
      {
        title: 'Cybersecurity & AppSec',
        items: ['Phishing & Threat Analysis', 'AES-256-GCM', 'SHA-256 Fingerprinting', 'OAuth2 (Least Privilege)', 'OWASP Top 10', 'DNS / SPF / Link Analysis', 'Rate Limiting', 'Audit Logging'],
      },
      {
        title: 'Python & Node.js',
        items: ['Python 3', 'FastAPI', 'Uvicorn', 'Pydantic', 'dnspython', 'Pytest', 'Node.js', 'Express', 'PostgreSQL', 'SQLite'],
      },
      {
        title: 'React, UI & Tooling',
        items: ['React 18', 'Vite', 'Tailwind CSS', 'JavaScript (ES2024)', 'HTML5 & CSS3', 'Git & GitHub', 'Linux / Bash', 'Docker'],
      },
    ],
    email: 'kolawolebrain9@gmail.com',
    links: {
      github: 'https://github.com/kolawolebrain9-pixel',
      linkedin: 'https://www.linkedin.com/in/brain-kolawole-7093b740b/',
    },
  },

  /**
   * QUARDS — Dedicated Startup / Venture Section (displayed below personal portfolio sections)
   */
  quards: {
    name: 'QUARDS',
    tagline: 'Building scalable and secure systems.',
    description:
      'Alongside my individual engineering & security work, I’m building QUARDS: an independent tech brand structured around the four playing-card suits — where each emblem represents a core pillar of digital product creation.',
    suits: [
      {
        id: 'heart',
        suit: 'heart',
        pillar: 'UI / UX & Frontend',
        shortLabel: 'UI / UX',
        description:
          'Human-centered interfaces, design systems, and tactile React experiences engineered for speed and visual clarity.',
        skills: ['UI / UX Design', 'React', 'Vite', 'Tailwind CSS', 'Design Systems', 'Accessibility'],
      },
      {
        id: 'club',
        suit: 'club',
        pillar: 'Backend & APIs',
        shortLabel: 'Backend',
        description:
          'High-throughput Node.js and Python services, clean data models, OAuth integrations, and rock-solid API architecture.',
        skills: ['Node.js', 'Python', 'FastAPI', 'Express', 'PostgreSQL', 'SQLite'],
      },
      {
        id: 'spade',
        suit: 'spade',
        pillar: 'Cybersecurity & AppSec',
        shortLabel: 'Security',
        description:
          'Offensive awareness meets defensive architecture — phishing defense, encryption at rest, threat engines, and hardening.',
        skills: ['AppSec', 'AES-256-GCM', 'Threat Analysis', 'OAuth2 Security', 'OWASP Top 10', 'Audit Logs'],
      },
      {
        id: 'diamond',
        suit: 'diamond',
        pillar: 'Automation & Infrastructure',
        shortLabel: 'Systems',
        description:
          'Automated test suites, Python security tooling, containerized workflows, and zero-friction operational delivery.',
        skills: ['Python Automation', 'Pytest', 'Rate Limiting', 'Linux / Bash', 'Docker', 'CI/CD'],
      },
    ],
  },

  codeShowcase: [
    {
      id: 'profile',
      filename: 'brain.py',
      language: 'Python 3.12',
      command: 'python3 brain.py --whoami',
      lines: [
        [
          { t: 'kw', v: 'from' },
          { t: 'plain', v: ' dataclasses ' },
          { t: 'kw', v: 'import' },
          { t: 'plain', v: ' dataclass' },
        ],
        [],
        [{ t: 'dec', v: '@dataclass(frozen=True)' }],
        [
          { t: 'kw', v: 'class' },
          { t: 'plain', v: ' ' },
          { t: 'type', v: 'Engineer' },
          { t: 'plain', v: ':' },
        ],
        [
          { t: 'plain', v: '    name: ' },
          { t: 'type', v: 'str' },
          { t: 'plain', v: ' = ' },
          { t: 'str', v: '"Brain Kolawole"' },
        ],
        [
          { t: 'plain', v: '    stack: ' },
          { t: 'type', v: 'tuple' },
          { t: 'plain', v: ' = (' },
          { t: 'str', v: '"Python"' },
          { t: 'plain', v: ', ' },
          { t: 'str', v: '"Node.js"' },
          { t: 'plain', v: ', ' },
          { t: 'str', v: '"React"' },
          { t: 'plain', v: ', ' },
          { t: 'str', v: '"AppSec"' },
          { t: 'plain', v: ')' },
        ],
        [
          { t: 'plain', v: '    venture: ' },
          { t: 'type', v: 'str' },
          { t: 'plain', v: ' = ' },
          { t: 'str', v: '"QUARDS"' },
        ],
        [
          { t: 'plain', v: '    education: ' },
          { t: 'type', v: 'str' },
          { t: 'plain', v: ' = ' },
          { t: 'str', v: '"Physics · UNILAG"' },
        ],
        [],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'def' },
          { t: 'plain', v: ' ' },
          { t: 'fn', v: 'flagship' },
          { t: 'plain', v: '(self) -> ' },
          { t: 'type', v: 'dict' },
          { t: 'plain', v: ':' },
        ],
        [
          { t: 'plain', v: '        ' },
          { t: 'kw', v: 'return' },
          { t: 'plain', v: ' {' },
          { t: 'str', v: '"project"' },
          { t: 'plain', v: ': ' },
          { t: 'str', v: '"Vouch / Email Guardian"' },
          { t: 'plain', v: ', ' },
          { t: 'str', v: '"hardened"' },
          { t: 'plain', v: ': ' },
          { t: 'kw', v: 'True' },
          { t: 'plain', v: '}' },
        ],
      ],
      output: [
        '→ whoami: Brain Kolawole // Software Engineer · Cybersecurity · Physics (UNILAG)',
        '✓ Core: Python · Node.js · React · AppSec · Founder @ QUARDS',
        '✓ Output: {"project": "Vouch / Email Guardian", "hardened": True}',
      ],
    },
    {
      id: 'security',
      filename: 'vouch_crypto.js',
      language: 'Cybersecurity · Node.js',
      command: 'node --test server/tests/vouch.test.js',
      lines: [
        [
          { t: 'kw', v: 'import' },
          { t: 'plain', v: ' crypto ' },
          { t: 'kw', v: 'from' },
          { t: 'plain', v: ' ' },
          { t: 'str', v: '"node:crypto"' },
          { t: 'plain', v: ';' },
        ],
        [],
        [
          { t: 'kw', v: 'export function' },
          { t: 'plain', v: ' ' },
          { t: 'fn', v: 'fingerprintThreat' },
          { t: 'plain', v: '(domain, subject) {' },
        ],
        [
          { t: 'plain', v: '  ' },
          { t: 'kw', v: 'const' },
          { t: 'plain', v: ' normalized = subject.' },
          { t: 'fn', v: 'trim' },
          { t: 'plain', v: '().' },
          { t: 'fn', v: 'toLowerCase' },
          { t: 'plain', v: '();' },
        ],
        [
          { t: 'plain', v: '  ' },
          { t: 'kw', v: 'return' },
          { t: 'plain', v: ' crypto.' },
          { t: 'fn', v: 'createHash' },
          { t: 'plain', v: '(' },
          { t: 'str', v: '"sha256"' },
          { t: 'plain', v: ')' },
        ],
        [
          { t: 'plain', v: '    .' },
          { t: 'fn', v: 'update' },
          { t: 'plain', v: '(`${domain}:${normalized}`)' },
        ],
        [
          { t: 'plain', v: '    .' },
          { t: 'fn', v: 'digest' },
          { t: 'plain', v: '(' },
          { t: 'str', v: '"hex"' },
          { t: 'plain', v: ');' },
        ],
        [{ t: 'plain', v: '}' }],
      ],
      output: [
        '→ Running Vouch security & threat engine test suite...',
        '✓ AES-256-GCM OAuth token encryption/decryption verified',
        '✓ Privacy-preserving SHA-256 community fingerprinting passed (0 bodies stored)',
      ],
    },
    {
      id: 'fastapi',
      filename: 'analyzer.py',
      language: 'Python · FastAPI',
      command: 'pytest tests/test_analyzer.py -q',
      lines: [
        [
          { t: 'kw', v: 'from' },
          { t: 'plain', v: ' fastapi ' },
          { t: 'kw', v: 'import' },
          { t: 'plain', v: ' FastAPI' },
        ],
        [
          { t: 'kw', v: 'from' },
          { t: 'plain', v: ' src.core.verifier.analyzer ' },
          { t: 'kw', v: 'import' },
          { t: 'plain', v: ' EmailThreatAnalyzer' },
        ],
        [],
        [
          { t: 'plain', v: 'app = ' },
          { t: 'fn', v: 'FastAPI' },
          { t: 'plain', v: '(title=' },
          { t: 'str', v: '"Email Guardian"' },
          { t: 'plain', v: ')' },
        ],
        [
          { t: 'plain', v: 'analyzer = ' },
          { t: 'fn', v: 'EmailThreatAnalyzer' },
          { t: 'plain', v: '()' },
        ],
        [],
        [
          { t: 'kw', v: 'def' },
          { t: 'plain', v: ' ' },
          { t: 'fn', v: 'score_email' },
          { t: 'plain', v: '(parsed_email) -> ' },
          { t: 'type', v: 'dict' },
          { t: 'plain', v: ':' },
        ],
        [
          { t: 'plain', v: '    ' },
          { t: 'kw', v: 'return' },
          { t: 'plain', v: ' analyzer.' },
          { t: 'fn', v: 'evaluate' },
          { t: 'plain', v: '(parsed_email)' },
        ],
      ],
      output: [
        '→ Email Guardian Threat Engine (FastAPI + dnspython + Pydantic)...',
        '✓ Sender spoofing, link redirects & urgency heuristics analyzed',
        '✓ Test suite passing: parser · analyzer · database · API routes',
      ],
    },
  ],

  projectFilters: ['All', 'Cybersecurity', 'Node.js', 'React', 'Python'],

  projects: [
    {
      id: 'vouch-email-guardian',
      title: 'Vouch (Email Guardian) — Passive Email Safety Platform',
      tagline:
        'Passive phishing defense tool that scans Gmail strictly read-only, encrypts OAuth tokens at rest (AES-256-GCM), and turns spoofed-domain and link heuristics into calm, plain-English alerts — without ever storing email bodies.',
      categories: ['Cybersecurity', 'Python', 'Node.js', 'React'],
      featured: true,
      year: '2026',
      previewType: 'vouch',
      previewImage: '/images/vouch-preview.png',
      metrics: ['AES-256-GCM tokens', 'SHA-256 privacy hashes', 'Read-only Gmail OAuth2', 'FastAPI + Express'],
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
        'Vouch protects inboxes passively using strictly read-only Gmail OAuth2 permissions (gmail.readonly). Incoming messages are evaluated against brand-impersonation, spoofed-link, and urgency-lure heuristics — surfacing clear badges and plain-English explanations without ever storing raw email bodies, alongside a companion Python FastAPI email and DNS threat-analysis module.',
      highlights: [
        'Encrypts Google OAuth tokens at rest with AES-256-GCM and enforces Express rate limiting plus strict read-only Gmail API scopes.',
        'Computes privacy-preserving SHA-256(sender_domain:normalized_subject) community fingerprints to surface scam volume without saving private email contents.',
        'Includes a companion Python FastAPI email & DNS threat-analysis engine (EmailParser, link_analyzer, EmailThreatAnalyzer, dnspython, Pydantic).',
        'Ships with a responsive React 18 + Tailwind UI, interactive demo mode, and automated Node.js & Pytest test suites.',
      ],
    },
    {
      id: 'api-sentinel',
      title: 'API Sentinel — OWASP API Security Scanner & CI Gate',
      tagline:
        'Async Python API auditor that checks security headers, CORS reflection, JWT weaknesses, exposed debug routes, and rate-limit resilience — exporting SARIF 2.1.0 for GitHub Code Scanning.',
      categories: ['Cybersecurity', 'Python'],
      featured: true,
      year: '2026',
      previewType: 'security',
      metrics: ['SARIF 2.1.0 CI Gate', 'Async httpx engine', '11/11 tests passing'],
      stack: ['Python 3', 'asyncio', 'httpx', 'SARIF 2.1.0', 'OpenAPI', 'Docker', 'GitHub Actions'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/api-sentinel',
      overview:
        'API Sentinel audits HTTP APIs and OpenAPI 3.x specs against OWASP API Top 10 misconfigurations with bounded async concurrency, returning A+..F security posture grades and CI-blocking exit codes.',
      highlights: [
        'Audits HSTS/CSP/header posture, CORS origin reflection with credentials, verbose stack-trace leaks, exposed /.env or /debug routes, and burst rate limiting.',
        'Includes offline JWT inspection detecting alg:none, missing/excessive expiration, PII claims, and weak HS256 dev secrets.',
        'Exports standard SARIF 2.1.0 JSON reports and supports --fail-on severity thresholds for automated GitHub Actions CI gates.',
      ],
    },
    {
      id: 'relay-shield',
      title: 'RelayShield — Abuse-Resistant Rate Limiter & Security Proxy',
      tagline:
        'HTTP reverse proxy protecting upstream APIs with Token Bucket & Sliding Window limiters, credential-stuffing auto-bans, constant-time HMAC webhook verification, and Prometheus metrics.',
      categories: ['Cybersecurity', 'Python'],
      featured: false,
      year: '2026',
      previewType: 'gateway',
      metrics: ['200k+ ops/sec limiter', 'Redis Lua + In-Memory', '12/12 tests passing'],
      stack: ['Python 3', 'httpx', 'Redis Lua', 'HMAC-SHA256', 'Prometheus', 'Docker', 'GitHub Actions'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/relay-shield',
      overview:
        'RelayShield sits in front of backend APIs to absorb traffic bursts, stop credential-stuffing loops, enforce replay-safe HMAC-SHA256 webhook signatures, and expose real-time Prometheus telemetry.',
      highlights: [
        'Thread-safe Token Bucket and Sliding Window limiters backed by an extensible storage layer supporting atomic Redis Lua scripts and in-memory TTL pruning.',
        'Detects rapid 401/403 authentication failures per IP and applies progressive temporary bans with standard Retry-After and X-RelayShield-* headers.',
        'Validates inbound webhooks using constant-time hmac.compare_digest and strict timestamp replay windows, verified end-to-end against live mock upstreams.',
      ],
    },
    {
      id: 'pulse-siem',
      title: 'PulseSIEM — Mini-SIEM & Statistical Log Anomaly Detector',
      tagline:
        'Multi-format log ingestion engine pairing signature rules (SQLi, XSS, traversal, SSH brute-force) with Modified Z-Score spike detection and Shannon entropy analysis.',
      categories: ['Cybersecurity', 'Python'],
      featured: false,
      year: '2026',
      previewType: 'telemetry',
      metrics: ['Modified Z-Score (MAD)', 'Shannon entropy checks', '15/15 tests passing'],
      stack: ['Python 3', 'SQLite', 'HTTP API', 'HMAC Webhooks', 'Statistical Modeling', 'Docker'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/pulse-siem',
      overview:
        'PulseSIEM parses Nginx, OpenSSH, and JSON API logs into a unified incident store — combining classic security detection rules with quantitative baseline anomaly detection grounded in statistical physics.',
      highlights: [
        'Auto-detecting parsers for Nginx/Apache Combined logs, OpenSSH auth events, and structured JSON access logs.',
        'Detects volume and error-rate spikes using rolling Z-Score & Modified Z-Score (MAD) baselines alongside Shannon entropy flagging for high-entropy payloads.',
        'Provides a live REST API (/ingest, /alerts, /stats), alert deduplication, HMAC-SHA256 signed webhook dispatch, and JSON/CSV incident exports.',
      ],
    },
    {
      id: 'zero-vault',
      title: 'ZeroVault — Zero-Knowledge Secret & .env Manager',
      tagline:
        'Client-side encrypted secret manager using scrypt key derivation, AES-256 authenticated encryption bound to project/env AAD, scoped RBAC tokens, and a SHA-256 hash-chained audit ledger.',
      categories: ['Cybersecurity', 'Python'],
      featured: false,
      year: '2026',
      previewType: 'vault',
      metrics: ['Zero plaintext on server', 'Hash-chained audit log', '17/17 tests passing'],
      stack: ['Python 3', 'scrypt', 'AES-256 AEAD', 'HMAC-SHA256', 'SQLite', 'RBAC CLI + API', 'Docker'],
      repoUrl: 'https://github.com/kolawolebrain9-pixel/zero-vault',
      overview:
        'ZeroVault encrypts .env secrets locally before they ever leave the developer machine so the server only stores authenticated ciphertext envelopes, hashed RBAC tokens, and a cryptographically verifiable audit chain.',
      highlights: [
        'Derives per-secret keys via scrypt and binds ciphertext to project:env:key AAD to prevent cross-environment ciphertext swapping or bit-flip tampering.',
        'Enforces least-privilege scoped Bearer tokens (read/write/admin per project and environment) stored exclusively as SHA-256 hashes.',
        'Maintains an immutable SHA-256 hash-chained audit log with verify-audit detection that pinpoints the exact sequence index if any historical row is mutated or deleted.',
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
        'Building scalable and secure systems across Python, Node.js, React, and AppSec — architecting security-first products like Vouch (Email Guardian).',
      achievements: [
        'Engineered Vouch (Email Guardian) end-to-end across React 18, Node.js/Express, PostgreSQL/SQLite, and a Python FastAPI threat-analysis engine.',
        'Implemented AES-256-GCM OAuth token encryption, read-only Gmail API integration, and privacy-preserving SHA-256 community scam fingerprinting.',
        'Established QUARDS around four engineering disciplines — UI/UX, Backend, Cybersecurity, and Automation/Infrastructure.',
      ],
      stack: ['Python', 'FastAPI', 'Node.js', 'Express', 'React', 'Cybersecurity'],
    },
    {
      period: 'Present',
      role: 'B.Sc. Physics (Undergraduate)',
      company: 'University of Lagos (UNILAG)',
      location: 'Lagos, Nigeria',
      summary:
        'Pursuing a degree in Physics with focus on mathematical modeling, analytical reasoning, and first-principles problem-solving alongside software & security engineering.',
      achievements: [
        'Translating rigorous analytical & systems modeling from Physics into software architecture, threat heuristics, and clean engineering practices.',
        'Actively building real-world full-stack and cybersecurity tools alongside university coursework.',
      ],
      stack: ['Physics', 'Analytical Modeling', 'Python', 'Cybersecurity'],
    },
  ],
};

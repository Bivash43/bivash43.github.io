export const NAV_SECTIONS = [
  {
    id: 'experience',
    code: '01',
    label: '01. Experience',
    shortLabel: 'Experience',
    fileName: 'experience.md',
    fileTag: 'MD',
    fileTone: 'sky',
    left: 498,
    top: 66,
    rotate: '-2.2deg',
    lines: [76, 54],
  },
  {
    id: 'projects',
    code: '02',
    label: '02. Projects',
    shortLabel: 'Projects',
    fileName: 'projects.json',
    fileTag: '{}',
    fileTone: 'amber',
    left: 590,
    top: 58,
    rotate: '1.4deg',
    lines: [82, 60],
  },
  {
    id: 'education',
    code: '03',
    label: '03. Education',
    shortLabel: 'Education',
    fileName: 'education.md',
    fileTag: 'MD',
    fileTone: 'sky',
    left: 682,
    top: 64,
    rotate: '-1.6deg',
    lines: [72, 48],
  },
  {
    id: 'contact',
    code: '04',
    label: '04. Contact',
    shortLabel: 'Contact',
    fileName: 'contact.sh',
    fileTag: '$_',
    fileTone: 'green',
    left: 774,
    top: 56,
    rotate: '2.5deg',
    lines: [68, 52],
  },
];

export const FOCUS_NOTES = [
  {
    id: 'focus-note-mres',
    label: 'MRes AI Research',
    meta: 'FOCUS',
    targetSection: 'education',
    targetItemId: 'mres-ai',
    left: 530,
    top: 158,
    rotate: '1.8deg',
  },
  {
    id: 'focus-note-agentic',
    label: 'Agentic AI Assistant',
    meta: 'BUILDING',
    targetSection: 'projects',
    targetItemId: 'personal-assistant',
    targetFilter: 'AI/Agents',
    left: 636,
    top: 164,
    rotate: '-1.9deg',
  },
  {
    id: 'focus-note-roles',
    label: 'Open to 2027 SWE/AI Roles',
    meta: 'STATUS',
    targetSection: 'contact',
    targetItemId: 'availability',
    left: 744,
    top: 154,
    rotate: '2.2deg',
  },
];

export const PROFILE = {
  name: 'Bivash Thapa Magar',
  role: 'Software Engineer & AI Researcher',
  bioShort: 'Distributed backend systems, local-first AI agents & XAI drift research.',
  tagline:
    'Engineering high-throughput event-driven backends and safety-first AI tools — from sub-5ms fraud pipelines to Grade A banking platforms and MRes explainable AI research.',
  location: 'London, UK',
  area: 'Wembley, London, UK',
  timezone: 'Europe/London',
  status: 'online • building',
  availability: 'Open to 2027 SWE / AI Roles',
  email: 'bivash43e@gmail.com',
  github: 'https://github.com/Bivash43',
  linkedin: 'https://linkedin.com/in/bivash-magar-connect',
  cvUrl: '/Bivash_Thapa_Magar_CV.pdf',
  coreStack: [
    'Python 3.12',
    'Java 21 / Spring Boot',
    'Apache Kafka',
    'Redis',
    'XGBoost & SHAP',
    'Ollama / Agents',
    'PostgreSQL / MySQL',
    'Docker & CI/CD',
  ],
  heroMetrics: [
    { value: '80%', label: 'Core Banking Speedup' },
    { value: '<5ms', label: 'Fraud Velocity Guard' },
    { value: '7+', label: 'Containerized Services' },
  ],
};

export const EXPERIENCE_ROLES = [
  {
    id: 'amnil',
    role: 'Associate Software Engineer',
    company: 'AMNIL Technologies',
    location: 'Lalitpur, Nepal',
    period: '04/2023 – 06/2025',
    duration: '2+ Years',
    badge: 'Core Banking',
    summary:
      'Engineered and optimized high-volume core banking backend platforms serving Grade A financial institutions, automating legacy operational workflows.',
    metrics: [
      { value: '80%', label: 'Processing Speedup' },
      { value: 'Grade A', label: 'Banking Clients' },
      { value: '2+ yrs', label: 'Production Delivery' },
    ],
    highlights: [
      'Re-architected critical Laravel & MySQL query pipelines and batch processors, cutting transaction and workflow processing times by 80%.',
      'Designed resilient, high-throughput RESTful APIs integrating internal banking ledgers and automating manual compliance workflows.',
      'Implemented granular Role-Based Access Control (RBAC), audit trails, and backend hardening aligned with strict financial regulations.',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'RESTful APIs', 'RBAC', 'Financial Compliance'],
  },
  {
    id: 'mres-researcher',
    role: 'MRes AI Researcher',
    company: 'University of Hertfordshire',
    location: 'Hatfield / London, UK',
    period: '2025 – Present',
    duration: 'Ongoing',
    badge: 'XAI Research',
    summary:
      'Conducting postgraduate research auditing post-hoc explainability methods (SHAP & LIME) under real-world covariate drift in credit default risk models.',
    metrics: [
      { value: 'SHAP / LIME', label: 'XAI Audit Scope' },
      { value: 'PSI', label: 'Drift Quantification' },
      { value: '2015–16', label: 'LendingClub Cohorts' },
    ],
    highlights: [
      'Designing reproducible experiment workflows (`xai-drift-audit`) with `uv`, strict `mypy`, `ruff`, and automated `pytest` CI verification.',
      'Benchmarking feature distribution shifts across multi-year credit cohorts using Population Stability Index (PSI) and MLflow tracking.',
      'Evaluating explanation attribution stability and rank consistency to inform safer regulated ML governance in finance.',
    ],
    stack: ['Python 3.12', 'SHAP', 'LIME', 'MLflow', 'Parquet', 'pytest', 'mypy'],
  },
  {
    id: 'systems-builder',
    role: 'Distributed Systems & AI Builder',
    company: 'Independent Engineering',
    location: 'London, UK',
    period: '2025 – Present',
    duration: 'Active Builds',
    badge: 'Systems & Agents',
    summary:
      'Architecting production-grade reference systems across real-time fraud streaming and local-first safety-bounded LLM agents.',
    metrics: [
      { value: '<5ms', label: 'Redis Burst Reject' },
      { value: '32-Part', label: 'Kafka Event Streams' },
      { value: 'Local-First', label: 'Ollama Tool Loop' },
    ],
    highlights: [
      'Built Project Sentinel with Transactional Outbox, ShedLock, Dead Letter Queues, and vectorized Python XGBoost micro-batch scoring.',
      'Engineered a strictly typed local personal AI assistant enforcing read-only OAuth scopes, `max_steps=5` caps, and offline deterministic testing.',
      'Instrumented services with Micrometer, Prometheus, and Grafana across multi-container Docker Compose topologies.',
    ],
    stack: ['Java 21', 'Spring Boot', 'Apache Kafka', 'Redis', 'Ollama', 'Prometheus', 'Docker'],
  },
];

export const PROJECT_FILTERS = ['All', 'AI/Agents', 'Backend', 'Research'];

export const PROJECTS = [
  {
    id: 'sentinel',
    title: 'Project Sentinel',
    shortTitle: 'Project Sentinel',
    subtitle: 'Real-Time Fraud Detection & Event-Driven Orchestration',
    period: '03/2026 – Present',
    status: 'Production Architecture',
    categories: ['Backend', 'AI/Agents'],
    primaryCategory: 'Backend',
    problem:
      'High-frequency financial fraud bursts overwhelm synchronous ML scoring services and risk inconsistent ledger writes during partial failures.',
    architecture:
      'Persistence-first Java 21 Spring Boot ingestion paired with a sub-5ms Redis velocity guard, 32-partition Apache Kafka event streams (Transactional Outbox + ShedLock + DLQ), and horizontally scalable vectorized Python XGBoost workers backed by MLflow.',
    metrics: [
      { value: '<5ms', label: 'Velocity Guard' },
      { value: '32', label: 'Kafka Partitions' },
      { value: '7+', label: 'Docker Services' },
    ],
    highlights: [
      'Transactional Outbox + ShedLock + DLQ guarantee resilient, exactly-once fraud event processing.',
      'Vectorized XGBoost micro-batch scoring served directly from MLflow Production registry.',
      'JWT + RBAC security with full Micrometer, Prometheus, and Grafana telemetry dashboards.',
    ],
    stack: ['Java 21', 'Spring Boot', 'Apache Kafka', 'Redis', 'PostgreSQL', 'XGBoost', 'MLflow', 'Grafana'],
    githubUrl: 'https://github.com/Bivash43/sentinal_system',
    demoLabel: 'Architecture Specs',
    demoUrl: 'https://github.com/Bivash43/sentinal_system#readme',
  },
  {
    id: 'personal-assistant',
    title: 'Agentic AI Assistant',
    shortTitle: 'Agentic Assistant',
    subtitle: 'Local-First Personal AI Assistant · Ollama + Safety-First Tool Loop',
    period: '2026 – Phase 1',
    status: 'Active Build · Phase 1',
    categories: ['AI/Agents', 'Backend'],
    primaryCategory: 'AI/Agents',
    problem:
      'Autonomous LLM assistants that touch personal email and schedules often rely on cloud data sharing and lack hard code-enforced safety rails.',
    architecture:
      'Modular Python 3.12 runtime powered by local Ollama models with clean separation across agent loop (`agent.py`), tool adapters (`gmail/tools.py`), strict `pydantic-settings`, and offline deterministic tests (`FakeLLM`).',
    metrics: [
      { value: 'max 5', label: 'Tool Step Cap' },
      { value: '0o600', label: 'Token Security' },
      { value: '100%', label: 'Local LLM Default' },
    ],
    highlights: [
      'Code-enforced read-only `gmail.readonly` OAuth scope, metadata-only fetches, and output truncation.',
      'Strict `mypy`, `ruff`, and offline `pytest` verification suite with mocked Gmail & FakeLLM doubles.',
      'Phased roadmap expanding from Email search into Calendar scheduling, Markdown notes, and human-in-the-loop write approvals.',
    ],
    stack: ['Python 3.12', 'Ollama', 'Pydantic', 'Gmail API', 'OAuth 2.0', 'uv', 'pytest', 'mypy'],
    githubUrl: 'https://github.com/Bivash43/personal-assistant',
    demoLabel: 'Roadmap & Docs',
    demoUrl: 'https://github.com/Bivash43/personal-assistant#readme',
  },
  {
    id: 'xai-drift-audit',
    title: 'XAI Drift Audit',
    shortTitle: 'XAI Drift Audit',
    subtitle: 'MRes Dissertation · Credit Explainability Under Data Drift',
    period: '2026 – Ongoing',
    status: 'Research · Early Phase',
    categories: ['Research', 'AI/Agents'],
    primaryCategory: 'Research',
    problem:
      'Financial regulators rely on SHAP and LIME explanations for credit decisions, yet explanation rankings can silently destabilize when borrower distributions shift.',
    architecture:
      'Reproducible research framework ingesting 2015 vs. 2016 LendingClub cohorts in Parquet, computing feature Population Stability Index (PSI), logging baseline credit models in MLflow, and auditing SHAP/LIME rank consistency across drifted windows.',
    metrics: [
      { value: 'SHAP/LIME', label: 'Audited Explainers' },
      { value: 'PSI', label: 'Drift Metric' },
      { value: 'CI-Checked', label: 'Ruff · Mypy · Pytest' },
    ],
    highlights: [
      'Completed repository skeleton, `uv` environment, CI quality gates, and initial 2015 vs. 2016 LendingClub EDA.',
      'Building reusable cohort preprocessing pipelines and baseline default classifiers logged to MLflow.',
      'Next phase: quantitative explanation stability benchmarks under controlled and temporal covariate drift.',
    ],
    stack: ['Python 3.12', 'SHAP', 'LIME', 'PSI', 'MLflow', 'Parquet', 'uv', 'pytest'],
    githubUrl: 'https://github.com/Bivash43/xai-drift-audit',
    demoLabel: 'Research Repo',
    demoUrl: 'https://github.com/Bivash43/xai-drift-audit#readme',
  },
];

export const EDUCATION_ENTRIES = [
  {
    id: 'mres-ai',
    degree: 'MRes Artificial Intelligence in Business',
    shortTitle: 'MRes AI in Business',
    institution: 'University of Hertfordshire',
    location: 'United Kingdom',
    period: '2025 – 2027 (Expected)',
    status: 'In Progress',
    dissertationTitle: 'XAI Drift Audit: Explanation Stability Under Covariate Drift in Credit Risk',
    dissertationSummary:
      'Investigating how post-hoc explainable AI methods (SHAP and LIME) behave when financial credit default models encounter real-world temporal data drift across multi-year LendingClub cohorts.',
    modules: [
      'Research Methods in AI',
      'Explainable Machine Learning (XAI)',
      'Statistical Drift & Risk Auditing',
      'Applied ML Systems & MLOps',
      'AI Governance & Financial Compliance',
      'Reproducible Experiment Engineering',
    ],
    achievements: [
      'Established reproducible Python 3.12 research pipeline (`xai-drift-audit`) with automated `ruff`, `mypy`, and `pytest` CI checks.',
      'Completed exploratory cohort drift analysis comparing 2015 vs. 2016 credit default feature distributions.',
      'Bridging production banking backend experience with rigorous empirical explainability evaluation.',
    ],
  },
  {
    id: 'prior-qualifications',
    degree: 'Prior Qualifications & Engineering Recognition',
    shortTitle: 'Prior Qualifications & Awards',
    institution: 'Software Engineering & Industry Track',
    location: 'Nepal & United Kingdom',
    period: '2019 – 2025',
    status: 'Completed',
    dissertationTitle: 'Core Computer Science Foundations & Enterprise Financial Engineering',
    dissertationSummary:
      'Built strong fundamentals in algorithms, relational database architecture, distributed backend design, and secure enterprise web engineering before transitioning into postgraduate AI research in London.',
    modules: [
      'Data Structures & Algorithms',
      'Relational Databases & Query Tuning',
      'Software Architecture & Design Patterns',
      'Distributed Messaging & Caching',
      'API Security, JWT & RBAC',
      'Cloud Infrastructure & Containers',
    ],
    achievements: [
      'Delivered an 80% processing-time speedup on production Grade A core banking systems at AMNIL Technologies.',
      'Recognized for automating manual banking workflows and enforcing strict regulatory audit & RBAC standards.',
      'Built end-to-end portfolio spanning event-driven Java/Kafka pipelines and local-first Python AI tooling.',
    ],
  },
];

export const CONTACT_INFO = {
  headline: 'Open to 2027 SWE & AI Engineering Roles',
  subheadline: 'Based in London, UK • Available for Graduate / Mid-Level SWE, Backend & Applied AI roles',
  availabilityBadge: 'Actively Connecting for 2027 Roles & Research Collaborations',
  collaborationTracks: [
    {
      title: 'Backend & Distributed Systems',
      detail: 'Low-latency APIs, Kafka event pipelines, Redis caching, Spring Boot, Laravel & PostgreSQL/MySQL.',
    },
    {
      title: 'Applied AI & Agentic Systems',
      detail: 'Safety-first tool-calling LLM agents, local inference (Ollama), MLflow pipelines & production ML.',
    },
    {
      title: 'Explainable AI Research',
      detail: 'Model auditing, SHAP/LIME stability, PSI drift monitoring, and trustworthy financial ML.',
    },
  ],
  locationNote: 'Wembley, London, UK (Europe/London) — open to London hybrid/on-site or UK remote teams.',
};

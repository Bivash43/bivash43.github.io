export const profile = {
  name: 'Bivash Magar',
  initials: 'BM',
  role: 'Software Engineer',
  specialty: 'Backend Systems & AI Infrastructure',
  tagline:
    'I engineer high-throughput, event-driven backend systems and local-first AI tools — from sub-5ms fraud detection to banking platforms and ongoing explainable AI research.',
  location: 'Wembley, London, UK',
  timezone: 'Europe/London',
  email: 'bivash43e@gmail.com',
  github: 'https://github.com/Bivash43',
  linkedin: 'https://linkedin.com/in/bivash-magar-connect',
  availability: 'Open to Software & AI Engineering Roles',
  about: [
    'Software Engineer with a strong foundation in scalable backend architecture, having engineered and optimized core banking systems for Grade A financial institutions at AMNIL Technologies with an 80% reduction in processing times.',
    'Currently pursuing a Masters in Research in Artificial Intelligence in Business at the University of Hertfordshire, working on my dissertation in xai-drift-audit (currently in its very early phase of development).',
  ],
  metrics: [
    { label: 'Core Banking Speedup', value: '80%', detail: 'AMNIL Tech · Grade A banks' },
    { label: 'Fraud Velocity Guard', value: '<5ms', detail: 'Redis sub-5ms checks' },
    { label: 'Distributed Stack', value: '7+', detail: 'Containerized services' },
  ],
};

export const projects = [
  {
    id: 'sentinel',
    title: 'Project Sentinel',
    subtitle: 'Real-Time Fraud Detection & Event-Driven Orchestration',
    period: '03/2026 – Present',
    status: 'Production Architecture',
    accent: 'emerald',
    githubUrl: 'https://github.com/Bivash43/sentinal_system',
    summary:
      'Distributed fraud detection pipeline combining a Java 21 Spring Boot API, Redis velocity guard, 32-partition Apache Kafka streams, and a vectorized Python XGBoost ML worker with MLflow model registry.',
    highlights: [
      'Persistence-First workflow with Transactional Outbox Pattern, ShedLock distributed locking, and Dead Letter Queue (DLQ) for resilient, exactly-once event processing.',
      'Redis-based Velocity Guard rejects high-frequency burst attacks in under 5ms before hitting downstream scoring.',
      'Horizontally scalable Python ML worker running vectorized XGBoost micro-batches served from MLflow Production models.',
      'JWT + RBAC security layer with audit logging and full observability via Micrometer, Prometheus, and Grafana across 7+ Docker Compose services.',
    ],
    tech: [
      'Java 21',
      'Spring Boot',
      'Apache Kafka',
      'Redis',
      'PostgreSQL',
      'Python',
      'XGBoost',
      'MLflow',
      'Prometheus',
      'Grafana',
      'Docker',
    ],
  },
  {
    id: 'xai-drift-audit',
    title: 'XAI Drift Audit',
    subtitle: 'Masters in Research Dissertation · Credit Explainability Under Drift',
    period: '2026 – Ongoing',
    status: 'Under Progress · Early Phase',
    accent: 'cyan',
    githubUrl: 'https://github.com/Bivash43/xai-drift-audit',
    summary:
      'Ongoing dissertation research in its very initial phase, investigating how post-hoc XAI methods (SHAP, LIME) behave under data drift in credit default models across 2015 vs. 2016 LendingClub cohorts.',
    highlights: [
      'Currently in early development: repository skeleton, uv Python environment, CI checks (Ruff, mypy, pytest), and initial 2015 vs. 2016 LendingClub EDA are complete.',
      'Next research milestones include reusable preprocessing pipelines, baseline credit default modeling with MLflow, and Population Stability Index (PSI) drift quantification.',
      'Planned evaluation will benchmark SHAP and LIME attribution stability and rank consistency across drifted time windows.',
    ],
    tech: ['Python', 'SHAP', 'LIME', 'PSI', 'MLflow', 'Parquet', 'uv', 'pytest', 'mypy'],
    roadmap: [
      { label: 'Project skeleton, uv setup & 2015 vs. 2016 LendingClub EDA', status: 'done' },
      { label: 'Reusable data loader & preprocessing pipeline (data/loader.py)', status: 'in_progress' },
      { label: 'Baseline credit default model & MLflow logging (models/train.py)', status: 'planned' },
      { label: 'Feature drift quantification via PSI (drift/psi.py)', status: 'planned' },
      { label: 'SHAP & LIME explanation wrappers (explain/)', status: 'planned' },
      { label: 'Explanation stability metrics across drifted windows', status: 'planned' },
      { label: 'End-to-end experiment runner & unit test suite', status: 'planned' },
    ],
  },
  {
    id: 'personal-assistant',
    title: 'personal-assistant',
    subtitle: 'Local-First Personal AI Assistant · Ollama + Safety-First Tool Loop',
    period: '2026 – Phase 1',
    status: 'Early Development · Phase 1',
    accent: 'amber',
    githubUrl: 'https://github.com/Bivash43/personal-assistant',
    summary:
      'Modular, local-first personal AI assistant running a local LLM via Ollama by default, built with strict Python typing and code-enforced safety boundaries (read-only Gmail search, step limits, and offline deterministic tests) ahead of human-in-the-loop write approvals.',
    highlights: [
      'Layered architecture separating model loop (llm.py, agent.py, prompts.py), tool formatting (gmail/tools.py), search/parsing, and OAuth credentials.',
      'Code-enforced safety boundaries: max_steps=5 tool loop cap, strictly read-only gmail.readonly OAuth scope, 0o600 token permissions, metadata-only fetches, and output truncation.',
      'Production-grade Python workflow using Python 3.12, uv, pydantic-settings, mypy (strict), ruff, and offline unit tests via FakeLLM and mocked Gmail services.',
      'Phased roadmap progressing from Phase 1 Email through Calendar scheduling, Markdown/Obsidian notes, and background automation / optional MCP.',
    ],
    tech: [
      'Python 3.12',
      'Ollama',
      'pydantic-settings',
      'Gmail API',
      'OAuth 2.0',
      'uv',
      'pytest',
      'mypy (strict)',
      'ruff',
    ],
    progressPhases: [
      {
        id: 'core',
        label: 'Core',
        items: [
          { name: 'Typed settings from env vars & .env (ASSISTANT_*)', status: 'built' },
          { name: 'LLM factory (Ollama default)', status: 'built' },
          { name: 'Tool-calling loop (max_steps=5, error handling)', status: 'built' },
          { name: 'Date-aware system prompt builder', status: 'built' },
          { name: 'Offline unit tests (FakeLLM & mocked Gmail)', status: 'built' },
          { name: 'CLI entrypoint', status: 'planned' },
          { name: 'SQLite action log', status: 'planned' },
          { name: 'Human-in-the-loop approval gate', status: 'planned' },
          { name: 'LangGraph migration', status: 'planned' },
          { name: 'Cloud providers (OpenAI, Anthropic)', status: 'planned' },
        ],
      },
      {
        id: 'phase1',
        label: 'Phase 1: Email',
        items: [
          { name: 'Gmail OAuth desktop login & refresh (0o600 token)', status: 'built' },
          { name: 'Read-only search_gmail tool (<=25 cap, days_back <=365)', status: 'built' },
          { name: 'Reading full email body', status: 'planned' },
          { name: 'Creating email drafts', status: 'planned' },
        ],
      },
      {
        id: 'future',
        label: 'Phases 2–4',
        items: [
          { name: 'Phase 2: Calendar scheduling & conflict checking', status: 'planned' },
          { name: 'Phase 3: Notes & personal knowledge base (Markdown/Obsidian)', status: 'planned' },
          { name: 'Phase 4: Proactive background automation & optional MCP', status: 'planned' },
        ],
      },
    ],
  },
];

export const experience = {
  company: 'AMNIL Technologies',
  role: 'Associate Software Engineer',
  period: '04/2023 – 06/2025',
  duration: '2+ Years',
  location: 'Lalitpur, Nepal',
  headlineImpact: '80% faster core banking processing times',
  stack: ['Laravel', 'PHP', 'MySQL', 'RESTful APIs', 'RBAC', 'Financial Compliance'],
  highlights: [
    { label: 'Performance Gain', value: '80%', note: 'Processing speedup' },
    { label: 'Domain', value: 'Grade A', note: 'Banking institutions' },
    { label: 'Tenure', value: '2+ yrs', note: 'Production backend' },
  ],
  bullets: [
    'Architected and scaled core backend systems for Grade A banking institutions using Laravel and MySQL, delivering an 80% improvement in transaction and workflow processing times.',
    'Engineered secure, high-throughput RESTful APIs supporting high-volume financial operations and automating previously manual banking workflows.',
    'Implemented granular role-based access control (RBAC) and backend security practices aligned with strict financial regulatory compliance.',
  ],
};

export const education = {
  degree: 'Masters in Research in Artificial Intelligence in Business',
  institution: 'University of Hertfordshire',
  location: 'United Kingdom',
  dissertation: 'xai-drift-audit (Early Phase)',
  focus:
    'Currently conducting my Masters in Research dissertation on xai-drift-audit — auditing the stability of explainable AI methods (SHAP, LIME) under data drift in credit models. The project is currently in a very early phase of development.',
};

export const skillCategories = [
  {
    category: 'Backend & APIs',
    skills: ['Java 21 (Spring Boot)', 'PHP (Laravel)', 'Python', 'JavaScript / React', 'RESTful APIs', 'JWT & RBAC'],
  },
  {
    category: 'AI & MLOps',
    skills: ['XGBoost', 'scikit-learn', 'SHAP & LIME', 'MLflow', 'Ollama (Local LLMs)', 'Data Drift (PSI)'],
  },
  {
    category: 'Data & Messaging',
    skills: ['Apache Kafka', 'PostgreSQL', 'MySQL', 'Redis', 'Liquibase', 'Transactional Outbox'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS (ECS)', 'Docker & Compose', 'GitHub Actions CI/CD', 'Prometheus', 'Grafana', 'Micrometer'],
  },
];

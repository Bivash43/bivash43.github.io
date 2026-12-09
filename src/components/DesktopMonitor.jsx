const EXPLORER_FILES = [
  { name: 'README.md', tag: 'MD', active: true, tone: 'sky' },
  { name: 'experience.md', tag: 'MD', active: false, tone: 'sky' },
  { name: 'projects.json', tag: '{}', active: false, tone: 'amber' },
  { name: 'education.md', tag: 'MD', active: false, tone: 'sky' },
  { name: 'contact.sh', tag: '$_', active: false, tone: 'green' },
];

export function DesktopMonitor() {
  return (
    <main
      className="monitor-station"
      id="desktop-monitor"
      aria-label="Primary desktop monitor"
    >
      {/* Ambient screen backlight halo */}
      <div className="monitor-glow-halo" aria-hidden="true" />

      {/* Illustrated Monitor Stand Neck & Flat Base */}
      <svg
        className="monitor-stand-svg"
        viewBox="0 0 596 368"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="standNeckGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#12151c" />
            <stop offset="45%" stopColor="#262b36" />
            <stop offset="100%" stopColor="#0f1218" />
          </linearGradient>

          <linearGradient id="standBaseGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#222630" />
            <stop offset="100%" stopColor="#101218" />
          </linearGradient>
        </defs>

        {/* Ground shadow beneath monitor base */}
        <ellipse cx="298" cy="360" rx="134" ry="12" fill="#040508" opacity="0.72" />

        {/* Central matte stand neck */}
        <path
          d="M 273 298 L 323 298 L 330 348 L 266 348 Z"
          fill="url(#standNeckGrad)"
          stroke="#080a0f"
          strokeWidth="2"
        />

        {/* Wide low-profile rectangular base plate */}
        <path
          d="M 186 342 L 410 342 L 424 358 L 172 358 Z"
          fill="url(#standBaseGrad)"
          stroke="#080a0f"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line
          x1="188"
          y1="344"
          x2="408"
          y2="344"
          stroke="rgba(255, 224, 185, 0.14)"
          strokeWidth="1.1"
        />
      </svg>

      {/* Primary Wide Desktop Monitor Chassis */}
      <div className="monitor-frame">
        <div className="monitor-screen">
          {/* IDE Top Window Bar */}
          <header className="ide-topbar">
            <div className="ide-window-dots" aria-hidden="true">
              <span className="ide-dot ide-dot--close" />
              <span className="ide-dot ide-dot--min" />
              <span className="ide-dot ide-dot--max" />
            </div>

            <div className="ide-tabs">
              <span className="ide-tab ide-tab--active">
                <span className="ide-tab__icon">#</span>
                README.md
              </span>
              <span className="ide-tab">system_status.json</span>
            </div>

            <span className="ide-topbar__path">bivash43.github.io</span>
          </header>

          {/* IDE Split Workspace: Minimal File Explorer + README Hero */}
          <div className="monitor-ide-body">
            <aside className="monitor-sidebar" aria-label="Workspace files">
              <span className="monitor-sidebar__heading">Explorer</span>
              {EXPLORER_FILES.map((file) => (
                <div
                  key={file.name}
                  className={`monitor-file-item ${
                    file.active ? 'monitor-file-item--active' : ''
                  }`}
                >
                  <span
                    className={`monitor-file-tag ${
                      file.tone === 'amber'
                        ? 'monitor-file-tag--amber'
                        : file.tone === 'green'
                          ? 'monitor-file-tag--green'
                          : ''
                    }`}
                  >
                    {file.tag}
                  </span>
                  <span>{file.name}</span>
                </div>
              ))}
            </aside>

            <div className="monitor-editor">
              <div className="ide-gutter" aria-hidden="true">
                <span>01</span>
                <span>02</span>
                <span>03</span>
                <span>04</span>
                <span>05</span>
                <span>06</span>
                <span>07</span>
                <span>08</span>
                <span>09</span>
              </div>

              <article className="monitor-readme">
                <p className="readme-kicker">~/workspace/README.md</p>

                <h1 className="readme-hero-title">
                  <span className="readme-hash" aria-hidden="true">
                    #
                  </span>
                  Hi, I&apos;m Bivash Thapa Magar
                  <span className="readme-hero-role">
                    &mdash; Software Engineer &amp; AI Researcher
                  </span>
                </h1>

                <div className="readme-meta-block">
                  <div>
                    <span className="readme-meta-key">focus</span>:{' '}
                    <span className="readme-meta-str">
                      &quot;MRes AI Research &amp; Agentic AI Systems&quot;
                    </span>
                  </div>
                  <div>
                    <span className="readme-meta-key">stack</span>:{' '}
                    <span className="readme-meta-val">
                      Python &bull; Distributed Systems &bull; Applied ML
                    </span>
                  </div>
                </div>

                <p className="readme-prompt-line">
                  <span>$ select a sticky note above to inspect workspace</span>
                  <span className="readme-cursor" aria-hidden="true" />
                </p>
              </article>
            </div>
          </div>

          {/* IDE Bottom Status Bar */}
          <footer className="ide-statusbar">
            <span className="ide-statusbar__primary">
              <span className="ide-statusbar__branch-dot" aria-hidden="true" />
              main* &bull; Python &bull; London, UK
            </span>
            <span className="ide-statusbar__right">
              <span>UTF-8</span>
              <span>Markdown</span>
            </span>
          </footer>
        </div>

        {/* Monitor Lower Chin Accent & Subtle Power LED */}
        <div className="monitor-chin" aria-hidden="true">
          <span className="monitor-brand">MSI</span>
          <span className="monitor-power-led" />
        </div>
      </div>
    </main>
  );
}

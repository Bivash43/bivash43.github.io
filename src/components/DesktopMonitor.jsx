import { useMemo } from 'react';
import {
  computeCenteredScreenQuad,
  computePoppedQuad,
  computeQuadMatrix3d,
} from '../utils/perspective';

const VIRTUAL_WIDTH = 800;
const VIRTUAL_HEIGHT = 450;

// Exact perspective corners covering the center monitor panel + inner green-lit bezel lip (1024x768)
const MONITOR_SCREEN_QUAD = [
  [403.0, 261.8], // top-left
  [695.5, 266.2], // top-right
  [690.5, 432.2], // bottom-right
  [404.0, 431.8], // bottom-left
];

const MONITOR_REST_MATRIX = computeQuadMatrix3d(
  VIRTUAL_WIDTH,
  VIRTUAL_HEIGHT,
  MONITOR_SCREEN_QUAD
);

const MONITOR_PEEK_MATRIX = computeQuadMatrix3d(
  VIRTUAL_WIDTH,
  VIRTUAL_HEIGHT,
  computePoppedQuad(MONITOR_SCREEN_QUAD, 1.036, -3)
);

const EXPLORER_FILES = [
  { name: 'README.md', tag: 'MD', active: true, tone: 'sky' },
  { name: 'experience.md', tag: 'MD', active: false, tone: 'sky' },
  { name: 'projects.json', tag: '{}', active: false, tone: 'amber' },
  { name: 'education.md', tag: 'MD', active: false, tone: 'sky' },
  { name: 'contact.sh', tag: '$_', active: false, tone: 'green' },
];

function LinuxWindowControls() {
  return (
    <div className="linux-wm-controls" aria-hidden="true">
      <span className="linux-wm-btn linux-wm-btn--min">
        <svg viewBox="0 0 12 12" width="11" height="11">
          <line x1="2.5" y1="6.5" x2="9.5" y2="6.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      </span>
      <span className="linux-wm-btn linux-wm-btn--max">
        <svg viewBox="0 0 12 12" width="11" height="11">
          <rect x="2.7" y="2.7" width="6.6" height="6.6" rx="0.8" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      </span>
      <span className="linux-wm-btn linux-wm-btn--close">
        <svg viewBox="0 0 12 12" width="11" height="11">
          <path d="M3 3 L9 9 M9 3 L3 9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      </span>
    </div>
  );
}

export function DesktopMonitor({
  viewMode = 'rest',
  viewportMetrics,
  onZoneEnter,
  onZoneLeave,
  onActivate,
}) {
  const isPeeking = viewMode === 'peek';
  const isZoomed = viewMode === 'zoomed';

  const zoomedMatrix = useMemo(() => {
    if (!viewportMetrics) return MONITOR_REST_MATRIX;
    const centeredQuad = computeCenteredScreenQuad(
      VIRTUAL_WIDTH,
      VIRTUAL_HEIGHT,
      viewportMetrics,
      0.78,
      0.8
    );
    return computeQuadMatrix3d(VIRTUAL_WIDTH, VIRTUAL_HEIGHT, centeredQuad);
  }, [viewportMetrics]);

  const currentMatrix = isZoomed
    ? zoomedMatrix
    : isPeeking
      ? MONITOR_PEEK_MATRIX
      : MONITOR_REST_MATRIX;

  return (
    <>
      {/* Active only while zoomed so outer desk corners remain bridged without flicker */}
      <div
        className={`screen-hover-sensor screen-hover-sensor--monitor ${
          isZoomed ? 'screen-hover-sensor--active' : ''
        }`}
        aria-hidden="true"
        style={{
          width: `${VIRTUAL_WIDTH}px`,
          height: `${VIRTUAL_HEIGHT}px`,
          transform: MONITOR_REST_MATRIX,
        }}
        onPointerEnter={() => onZoneEnter?.('monitor', 'sensor')}
        onPointerLeave={() => onZoneLeave?.('monitor', 'sensor')}
      />

      <main
        className={`screen-quad-overlay monitor-screen-overlay ${
          isPeeking ? 'screen-quad-overlay--peeking' : ''
        } ${isZoomed ? 'screen-quad-overlay--zoomed' : ''}`}
        id="desktop-monitor"
        aria-label="Primary desktop monitor"
        style={{
          width: `${VIRTUAL_WIDTH}px`,
          height: `${VIRTUAL_HEIGHT}px`,
          transform: currentMatrix,
        }}
        onPointerEnter={() => onZoneEnter?.('monitor', 'screen')}
        onPointerLeave={() => onZoneLeave?.('monitor', 'screen')}
        onClick={() => {
          if (!isZoomed) {
            onActivate?.('monitor');
          }
        }}
      >
        <div
          className={`monitor-screen ${isPeeking ? 'monitor-screen--peeking' : ''} ${
            isZoomed ? 'monitor-screen--zoomed' : ''
          }`}
        >
          {/* Subtle top-edge dwell progress indicator while hovering */}
          <span
            className={`screen-dwell-bar ${
              isPeeking ? 'screen-dwell-bar--active' : ''
            }`}
            aria-hidden="true"
          />

          {/* Linux Tiling WM / GTK Dark Header Bar */}
          <header className="ide-topbar">
            <div className="linux-wm-left">
              <span className="linux-distro-badge" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="12" height="12">
                  <path
                    d="M8 1.5 L14 14 L11.4 13.1 C10.4 10.9 9.3 9.7 8 9.7 C6.7 9.7 5.6 10.9 4.6 13.1 L2 14 Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="linux-ws-pill linux-ws-pill--active">1:code</span>
              <span className="linux-ws-pill">2:term</span>
              <span className="linux-ws-pill">3:gpu</span>
            </div>

            <div className="ide-tabs">
              <span className="ide-tab ide-tab--active">
                <span className="ide-tab__icon">#</span>
                README.md
              </span>
              <span className="ide-tab">system_status.json</span>
            </div>

            <div className="linux-wm-right">
              <span className="ide-topbar__path">bivash@arch:~/portfolio</span>
              <LinuxWindowControls />
            </div>
          </header>

          {/* IDE Split Workspace: Minimal File Explorer + README Hero */}
          <div className="monitor-ide-body">
            <aside className="monitor-sidebar" aria-label="Workspace files">
              <span className="monitor-sidebar__heading">~/portfolio</span>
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
                <span>10</span>
              </div>

              <article className="monitor-readme">
                <p className="readme-kicker">~/portfolio/README.md</p>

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
                  <span className="linux-prompt-prefix">
                    <span className="linux-prompt-user">bivash@arch</span>
                    <span className="linux-prompt-sep">:</span>
                    <span className="linux-prompt-dir">~/portfolio</span>
                    <span className="linux-prompt-sig">$</span>
                  </span>
                  <span>select a sticky note above to inspect</span>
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
              {isPeeking ? (
                <span className="ide-statusbar__hint">Click or hold to focus</span>
              ) : (
                <>
                  <span className="ide-statusbar__os">Arch Linux</span>
                  <span>LF</span>
                  <span>UTF-8</span>
                  <span>Markdown</span>
                </>
              )}
            </span>
          </footer>
        </div>
      </main>
    </>
  );
}

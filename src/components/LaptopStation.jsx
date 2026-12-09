import { useMemo } from 'react';
import {
  computeCenteredScreenQuad,
  computePoppedQuad,
  computeQuadMatrix3d,
} from '../utils/perspective';

const VIRTUAL_WIDTH = 640;
const VIRTUAL_HEIGHT = 368;

// Exact perspective corners covering the left laptop panel + inner green-lit bezel lip (1024x768)
const LAPTOP_SCREEN_QUAD = [
  [123.5, 291.5], // top-left
  [369.0, 295.0], // top-right
  [383.0, 412.5], // bottom-right
  [149.0, 452.0], // bottom-left
];

const LAPTOP_REST_MATRIX = computeQuadMatrix3d(
  VIRTUAL_WIDTH,
  VIRTUAL_HEIGHT,
  LAPTOP_SCREEN_QUAD
);

const LAPTOP_PEEK_MATRIX = computeQuadMatrix3d(
  VIRTUAL_WIDTH,
  VIRTUAL_HEIGHT,
  computePoppedQuad(LAPTOP_SCREEN_QUAD, 1.04, -3.5)
);

function LinuxWindowControls() {
  return (
    <div className="linux-wm-controls" aria-hidden="true">
      <span className="linux-wm-btn linux-wm-btn--min">
        <svg viewBox="0 0 12 12" width="10" height="10">
          <line x1="2.5" y1="6.5" x2="9.5" y2="6.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      </span>
      <span className="linux-wm-btn linux-wm-btn--max">
        <svg viewBox="0 0 12 12" width="10" height="10">
          <rect x="2.7" y="2.7" width="6.6" height="6.6" rx="0.8" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      </span>
      <span className="linux-wm-btn linux-wm-btn--close">
        <svg viewBox="0 0 12 12" width="10" height="10">
          <path d="M3 3 L9 9 M9 3 L3 9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      </span>
    </div>
  );
}

export function LaptopStation({
  viewMode = 'rest',
  viewportMetrics,
  onZoneEnter,
  onZoneLeave,
  onActivate,
}) {
  const isPeeking = viewMode === 'peek';
  const isZoomed = viewMode === 'zoomed';

  const zoomedMatrix = useMemo(() => {
    if (!viewportMetrics) return LAPTOP_REST_MATRIX;
    const centeredQuad = computeCenteredScreenQuad(
      VIRTUAL_WIDTH,
      VIRTUAL_HEIGHT,
      viewportMetrics,
      0.74,
      0.78
    );
    return computeQuadMatrix3d(VIRTUAL_WIDTH, VIRTUAL_HEIGHT, centeredQuad);
  }, [viewportMetrics]);

  const currentMatrix = isZoomed
    ? zoomedMatrix
    : isPeeking
      ? LAPTOP_PEEK_MATRIX
      : LAPTOP_REST_MATRIX;

  return (
    <>
      {/* Active only while zoomed so outer desk corners remain bridged without flicker */}
      <div
        className={`screen-hover-sensor screen-hover-sensor--laptop ${
          isZoomed ? 'screen-hover-sensor--active' : ''
        }`}
        aria-hidden="true"
        style={{
          width: `${VIRTUAL_WIDTH}px`,
          height: `${VIRTUAL_HEIGHT}px`,
          transform: LAPTOP_REST_MATRIX,
        }}
        onPointerEnter={() => onZoneEnter?.('laptop', 'sensor')}
        onPointerLeave={() => onZoneLeave?.('laptop', 'sensor')}
      />

      <section
        className={`screen-quad-overlay laptop-screen-overlay ${
          isPeeking ? 'screen-quad-overlay--peeking' : ''
        } ${isZoomed ? 'screen-quad-overlay--zoomed' : ''}`}
        id="laptop-station"
        aria-label="Developer laptop displaying system status"
        style={{
          width: `${VIRTUAL_WIDTH}px`,
          height: `${VIRTUAL_HEIGHT}px`,
          transform: currentMatrix,
        }}
        onPointerEnter={() => onZoneEnter?.('laptop', 'screen')}
        onPointerLeave={() => onZoneLeave?.('laptop', 'screen')}
        onClick={() => {
          if (!isZoomed) {
            onActivate?.('laptop');
          }
        }}
      >
        <div
          className={`laptop-screen ${isPeeking ? 'laptop-screen--peeking' : ''} ${
            isZoomed ? 'laptop-screen--zoomed' : ''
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
          <div className="ide-topbar ide-topbar--compact">
            <div className="linux-wm-left">
              <span className="linux-distro-badge" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="11" height="11">
                  <path
                    d="M8 1.5 L14 14 L11.4 13.1 C10.4 10.9 9.3 9.7 8 9.7 C6.7 9.7 5.6 10.9 4.6 13.1 L2 14 Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="linux-ws-pill linux-ws-pill--active">1</span>
              <span className="linux-ws-pill">2</span>
            </div>

            <div className="ide-tabs">
              <span className="ide-tab ide-tab--active">
                <span className="ide-tab__icon ide-tab__icon--json">{'{}'}</span>
                system_status.json
              </span>
            </div>

            <div className="linux-wm-right">
              <span className="ide-topbar__path">bivash@arch:~/desk</span>
              <LinuxWindowControls />
            </div>
          </div>

          <div className="laptop-json-body">
            <div className="json-card">
              <pre className="json-code">
                <span className="json-brace">{'{'}</span>
                {'\n  '}
                <span className="json-key">&quot;status&quot;</span>:{' '}
                <span className="json-live-dot" aria-hidden="true" />
                <span className="json-str">&quot;online &bull; building&quot;</span>,
                {'\n  '}
                <span className="json-key">&quot;program&quot;</span>:{' '}
                <span className="json-str">&quot;MRes AI Research&quot;</span>,
                {'\n  '}
                <span className="json-key">&quot;active_build&quot;</span>:{' '}
                <span className="json-str">&quot;Agentic AI Assistant&quot;</span>,
                {'\n  '}
                <span className="json-key">&quot;stack&quot;</span>:{' '}
                <span className="json-amber">[&quot;Python&quot;, &quot;LLM Agents&quot;, &quot;Systems&quot;]</span>,
                {'\n  '}
                <span className="json-key">&quot;target_roles&quot;</span>:{' '}
                <span className="json-str">&quot;2027 SWE / AI&quot;</span>
                {'\n'}
                <span className="json-brace">{'}'}</span>
              </pre>
            </div>
          </div>

          <footer className="ide-statusbar ide-statusbar--compact">
            <span className="ide-statusbar__primary">
              <span className="ide-statusbar__branch-dot" aria-hidden="true" />
              main* &bull; Python &bull; London, UK
            </span>
            <span className="ide-statusbar__right">
              {isPeeking ? (
                <span className="ide-statusbar__hint">Click or hold to focus</span>
              ) : (
                <>
                  <span className="ide-statusbar__os">Linux</span>
                  <span>LF</span>
                  <span>JSON</span>
                </>
              )}
            </span>
          </footer>
        </div>
      </section>
    </>
  );
}

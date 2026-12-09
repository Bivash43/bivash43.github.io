import { useMemo } from 'react';
import {
  computeCenteredScreenQuad,
  computePoppedQuad,
  computeQuadMatrix3d,
} from '../utils/perspective';
import {
  EDUCATION_ENTRIES,
  EXPERIENCE_ROLES,
  NAV_SECTIONS,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';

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
  computePoppedQuad(LAPTOP_SCREEN_QUAD, 1.036, -3)
);

const EXPLORER_FILES = [
  { id: 'home', name: 'README.md', tag: 'MD', tone: 'sky' },
  ...NAV_SECTIONS.map((sec) => ({
    id: sec.id,
    name: sec.fileName,
    tag: sec.fileTag,
    tone: sec.fileTone,
  })),
];

function LinuxWindowControls({ isZoomed, onToggleZoom }) {
  return (
    <div className="linux-wm-controls">
      <button
        type="button"
        className={`linux-wm-btn linux-wm-btn--expand ${
          isZoomed ? 'linux-wm-btn--active' : ''
        }`}
        aria-label={isZoomed ? 'Return laptop to desk view' : 'Expand laptop screen'}
        title={isZoomed ? 'Back to desk (Esc)' : 'Expand laptop view'}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          onToggleZoom?.();
        }}
      >
        <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
          {isZoomed ? (
            <path
              d="M4.5 2.5 L4.5 4.5 L2.5 4.5 M7.5 9.5 L7.5 7.5 L9.5 7.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M7.2 2.2 L9.8 2.2 L9.8 4.8 M4.8 9.8 L2.2 9.8 L2.2 7.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </button>
      <span className="linux-wm-btn linux-wm-btn--min" aria-hidden="true">
        <svg viewBox="0 0 12 12" width="10" height="10">
          <line x1="2.5" y1="6.5" x2="9.5" y2="6.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      </span>
      <span className="linux-wm-btn linux-wm-btn--close" aria-hidden="true">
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
  activeSection = 'home',
  selectedExperienceId,
  selectedProjectId,
  selectedEducationId,
  onSelectSection,
  onZoneEnter,
  onZoneLeave,
  onToggleZoom,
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

  const activeFile =
    EXPLORER_FILES.find((f) => f.id === activeSection) || EXPLORER_FILES[0];

  const activeExperience = useMemo(
    () =>
      EXPERIENCE_ROLES.find((r) => r.id === selectedExperienceId) ||
      EXPERIENCE_ROLES[0],
    [selectedExperienceId]
  );

  const activeProject = useMemo(
    () =>
      PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0],
    [selectedProjectId]
  );

  const activeEducation = useMemo(
    () =>
      EDUCATION_ENTRIES.find((e) => e.id === selectedEducationId) ||
      EDUCATION_ENTRIES[0],
    [selectedEducationId]
  );

  const activeTargetLabel = useMemo(() => {
    if (activeSection === 'experience') {
      return activeExperience.company;
    }
    if (activeSection === 'projects') {
      return (
        PROJECTS.find((p) => p.id === selectedProjectId)?.title ||
        'Project Sentinel'
      );
    }
    if (activeSection === 'education') {
      return activeEducation.institution;
    }
    if (activeSection === 'contact') {
      return PROFILE.email;
    }
    return 'README overview';
  }, [
    activeSection,
    activeExperience,
    activeEducation,
    selectedProjectId,
  ]);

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
        aria-label="Developer laptop workspace file navigation and system status"
        style={{
          width: `${VIRTUAL_WIDTH}px`,
          height: `${VIRTUAL_HEIGHT}px`,
          transform: currentMatrix,
        }}
        onPointerEnter={() => onZoneEnter?.('laptop', 'screen')}
        onPointerLeave={() => onZoneLeave?.('laptop', 'screen')}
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

          {/* Linux Tiling WM Header Bar */}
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
              <span className="linux-ws-pill linux-ws-pill--active">
                1:nav
              </span>
            </div>

            <div className="ide-tabs">
              <span className="ide-tab ide-tab--active">
                <span className="ide-tab__icon ide-tab__icon--json">{'{}'}</span>
                system_status.json
              </span>
            </div>

            <div className="linux-wm-right">
              <span className="ide-topbar__path">bivash@arch:~/portfolio</span>
              <LinuxWindowControls isZoomed={isZoomed} onToggleZoom={onToggleZoom} />
            </div>
          </div>

          {/* Split Laptop Workspace: .md File Navigation Explorer + Live System Status */}
          <div className="laptop-ide-split">
            <aside className="laptop-explorer" aria-label="Workspace files">
              <span className="laptop-explorer__heading">~/portfolio</span>
              {EXPLORER_FILES.map((file) => {
                const isActive = activeSection === file.id;
                return (
                  <button
                    key={file.id}
                    id={`laptop-file-${file.id}`}
                    type="button"
                    className={`laptop-file-item ${
                      isActive ? 'laptop-file-item--active' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSection?.(file.id);
                    }}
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
                  </button>
                );
              })}
            </aside>

            <div className="laptop-status-pane">
              <div className="json-card">
                {activeSection === 'experience' ? (
                  <pre className="json-code">
                    <span className="json-brace">{'{'}</span>
                    {'\n  '}
                    <span className="json-key">&quot;active_file&quot;</span>:{' '}
                    <span className="json-amber">&quot;{activeFile.name}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;inspecting&quot;</span>:{' '}
                    <span className="json-str">&quot;{activeExperience.company}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;duration&quot;</span>:{' '}
                    <span className="json-amber">
                      &quot;{activeExperience.period} ({activeExperience.duration})&quot;
                    </span>,
                    {'\n  '}
                    <span className="json-key">&quot;core&quot;</span>:{' '}
                    <span className="json-amber">
                      [{activeExperience.stack.map((s) => `"${s}"`).join(', ')}]
                    </span>
                    {'\n'}
                    <span className="json-brace">{'}'}</span>
                  </pre>
                ) : activeSection === 'education' ? (
                  <pre className="json-code">
                    <span className="json-brace">{'{'}</span>
                    {'\n  '}
                    <span className="json-key">&quot;active_file&quot;</span>:{' '}
                    <span className="json-amber">&quot;{activeFile.name}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;inspecting&quot;</span>:{' '}
                    <span className="json-str">&quot;{activeEducation.institution}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;duration&quot;</span>:{' '}
                    <span className="json-amber">&quot;{activeEducation.duration}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;core&quot;</span>:{' '}
                    <span className="json-amber">
                      [{activeEducation.core.map((s) => `"${s}"`).join(', ')}]
                    </span>
                    {'\n'}
                    <span className="json-brace">{'}'}</span>
                  </pre>
                ) : activeSection === 'projects' ? (
                  <pre className="json-code">
                    <span className="json-brace">{'{'}</span>
                    {'\n  '}
                    <span className="json-key">&quot;active_file&quot;</span>:{' '}
                    <span className="json-amber">&quot;{activeFile.name}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;inspecting&quot;</span>:{' '}
                    <span className="json-str">&quot;{activeProject.title}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;status&quot;</span>:{' '}
                    <span className="json-live-dot" aria-hidden="true" />
                    <span className="json-str">&quot;{activeProject.status}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;stack&quot;</span>:{' '}
                    <span className="json-amber">
                      [{activeProject.stack.slice(0, 5).map((s) => `"${s}"`).join(', ')}]
                    </span>
                    {'\n'}
                    <span className="json-brace">{'}'}</span>
                  </pre>
                ) : activeSection === 'contact' ? (
                  <pre className="json-code">
                    <span className="json-brace">{'{'}</span>
                    {'\n  '}
                    <span className="json-key">&quot;active_file&quot;</span>:{' '}
                    <span className="json-amber">&quot;{activeFile.name}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;location&quot;</span>:{' '}
                    <span className="json-amber">&quot;{PROFILE.location}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;email&quot;</span>:{' '}
                    <span className="json-str">&quot;{PROFILE.email}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;target_roles&quot;</span>:{' '}
                    <span className="json-amber">
                      [{PROFILE.targetRoles.map((r) => `"${r}"`).join(', ')}]
                    </span>
                    {'\n'}
                    <span className="json-brace">{'}'}</span>
                  </pre>
                ) : (
                  <pre className="json-code">
                    <span className="json-brace">{'{'}</span>
                    {'\n  '}
                    <span className="json-key">&quot;location&quot;</span>:{' '}
                    <span className="json-amber">&quot;{PROFILE.location}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;program&quot;</span>:{' '}
                    <span className="json-str">&quot;{PROFILE.program}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;dissertation&quot;</span>:{' '}
                    <span className="json-str">&quot;{PROFILE.dissertationFocus}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;target_roles&quot;</span>:{' '}
                    <span className="json-live-dot" aria-hidden="true" />
                    <span className="json-amber">
                      [{PROFILE.targetRoles.map((r) => `"${r}"`).join(', ')}]
                    </span>
                    {'\n'}
                    <span className="json-brace">{'}'}</span>
                  </pre>
                )}
              </div>
            </div>
          </div>

          <footer className="ide-statusbar ide-statusbar--compact">
            <span className="ide-statusbar__primary">
              <span className="ide-statusbar__branch-dot" aria-hidden="true" />
              main* &bull; Python &bull; London, UK
            </span>
            <span className="ide-statusbar__right">
              {isPeeking ? (
                <span className="ide-statusbar__hint">Hold to focus</span>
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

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
  PROJECT_FILTERS,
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

const SECTION_TAB_META = {
  home: { file: 'system_status.json', icon: '{}', tone: 'json', lang: 'JSON' },
  experience: { file: 'experience.log', icon: '::', tone: 'sky', lang: 'TIMELINE' },
  projects: { file: 'projects.dir', icon: '[]', tone: 'amber', lang: 'INDEX' },
  education: { file: 'education.log', icon: '::', tone: 'sky', lang: 'ACADEMIC' },
  contact: { file: 'contact.sh', icon: '$_', tone: 'green', lang: 'BASH' },
};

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
  projectFilter = 'All',
  selectedProjectId,
  selectedEducationId,
  copiedEmail = false,
  onSelectSection,
  onSelectExperience,
  onSelectProjectFilter,
  onSelectProject,
  onSelectEducation,
  onCopyEmail,
  onScreenEnter,
  onScreenLeave,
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

  const tabMeta = SECTION_TAB_META[activeSection] || SECTION_TAB_META.home;

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(projectFilter));
  }, [projectFilter]);

  return (
    <section
      className={`screen-quad-overlay laptop-screen-overlay ${
        isPeeking ? 'screen-quad-overlay--peeking' : ''
      } ${isZoomed ? 'screen-quad-overlay--zoomed' : ''}`}
      id="laptop-station"
      aria-label="Developer laptop master index"
      style={{
        width: `${VIRTUAL_WIDTH}px`,
        height: `${VIRTUAL_HEIGHT}px`,
        transform: currentMatrix,
      }}
      onPointerEnter={() => onScreenEnter?.()}
      onPointerLeave={() => onScreenLeave?.()}
    >
      <div
        className={`laptop-screen ${isPeeking ? 'laptop-screen--peeking' : ''} ${
          isZoomed ? 'laptop-screen--zoomed' : ''
        }`}
      >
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
              {activeSection === 'home' ? '0:sys' : `1:${activeSection.slice(0, 4)}`}
            </span>
          </div>

          <div className="ide-tabs">
            <span className="ide-tab ide-tab--active">
              <span className={`ide-tab__icon ide-tab__icon--${tabMeta.tone}`}>
                {tabMeta.icon}
              </span>
              {tabMeta.file}
            </span>
          </div>

          <div className="linux-wm-right">
            <span className="ide-topbar__path">bivash@arch:~/desk</span>
            <LinuxWindowControls isZoomed={isZoomed} onToggleZoom={onToggleZoom} />
          </div>
        </div>

        {/* Master Panel Body (Animated on section switch) */}
        <div className="laptop-master-body">
          <div key={activeSection} className="ide-panel-animate laptop-panel-inner">
            {/* DEFAULT LANDING: system_status.json + quick-jump shortcuts */}
            {activeSection === 'home' && (
              <div className="laptop-home-layout">
                <div className="json-card">
                  <pre className="json-code">
                    <span className="json-brace">{'{'}</span>
                    {'\n  '}
                    <span className="json-key">&quot;bio&quot;</span>:{' '}
                    <span className="json-str">&quot;{PROFILE.bioShort}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;location&quot;</span>:{' '}
                    <span className="json-amber">&quot;{PROFILE.location}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;availability&quot;</span>:{' '}
                    <span className="json-live-dot" aria-hidden="true" />
                    <span className="json-str">&quot;{PROFILE.availability}&quot;</span>,
                    {'\n  '}
                    <span className="json-key">&quot;focus&quot;</span>:{' '}
                    <span className="json-amber">[&quot;MRes XAI&quot;, &quot;Agents&quot;, &quot;Backend&quot;]</span>
                    {'\n'}
                    <span className="json-brace">{'}'}</span>
                  </pre>
                </div>

                <div className="laptop-quick-jumps" role="navigation" aria-label="Quick section jump">
                  <span className="laptop-quick-jumps__label">quick_jump:</span>
                  <div className="laptop-quick-jumps__grid">
                    {NAV_SECTIONS.map((sec) => (
                      <button
                        key={sec.id}
                        type="button"
                        className="laptop-jump-chip"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectSection?.(sec.id);
                        }}
                      >
                        <span className="laptop-jump-chip__code">{sec.code}</span>
                        <span>{sec.shortLabel}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 01. EXPERIENCE: Interactive Chronological Timeline */}
            {activeSection === 'experience' && (
              <div className="laptop-list-layout">
                <div className="laptop-section-head">
                  <span className="laptop-section-title">01 / Experience Timeline</span>
                  <span className="laptop-section-count">{EXPERIENCE_ROLES.length} roles</span>
                </div>

                <div className="laptop-timeline" role="listbox" aria-label="Experience roles">
                  {EXPERIENCE_ROLES.map((item) => {
                    const isSelected = selectedExperienceId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`laptop-timeline-item ${
                          isSelected ? 'laptop-timeline-item--active' : ''
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectExperience?.(item.id);
                        }}
                      >
                        <span className="laptop-timeline-dot" aria-hidden="true" />
                        <div className="laptop-timeline-content">
                          <div className="laptop-timeline-top">
                            <span className="laptop-timeline-role">{item.role}</span>
                            <span className="laptop-timeline-period">{item.period}</span>
                          </div>
                          <div className="laptop-timeline-bottom">
                            <span className="laptop-timeline-org">{item.company}</span>
                            <span className="laptop-pill-tag">{item.badge}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 02. PROJECTS: Filterable Project Directory */}
            {activeSection === 'projects' && (
              <div className="laptop-list-layout">
                <div className="laptop-filter-bar" role="tablist" aria-label="Filter projects">
                  {PROJECT_FILTERS.map((filter) => {
                    const isActive = projectFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`laptop-filter-pill ${
                          isActive ? 'laptop-filter-pill--active' : ''
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProjectFilter?.(filter);
                        }}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>

                <div className="laptop-project-list" role="listbox" aria-label="Projects directory">
                  {filteredProjects.map((project) => {
                    const isSelected = selectedProjectId === project.id;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`laptop-project-card ${
                          isSelected ? 'laptop-project-card--active' : ''
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject?.(project.id);
                        }}
                      >
                        <div className="laptop-project-card__top">
                          <span className="laptop-project-card__title">
                            {project.title}
                          </span>
                          <span className="laptop-pill-tag laptop-pill-tag--amber">
                            {project.primaryCategory}
                          </span>
                        </div>
                        <p className="laptop-project-card__sub">{project.subtitle}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 03. EDUCATION: Academic Timeline Switcher */}
            {activeSection === 'education' && (
              <div className="laptop-list-layout">
                <div className="laptop-section-head">
                  <span className="laptop-section-title">03 / Academic Track</span>
                  <span className="laptop-section-count">{EDUCATION_ENTRIES.length} entries</span>
                </div>

                <div className="laptop-edu-list" role="listbox" aria-label="Education timeline">
                  {EDUCATION_ENTRIES.map((edu) => {
                    const isSelected = selectedEducationId === edu.id;
                    return (
                      <button
                        key={edu.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`laptop-edu-card ${
                          isSelected ? 'laptop-edu-card--active' : ''
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectEducation?.(edu.id);
                        }}
                      >
                        <div className="laptop-edu-card__top">
                          <span className="laptop-edu-card__title">{edu.shortTitle}</span>
                          <span className="laptop-pill-tag">{edu.status}</span>
                        </div>
                        <span className="laptop-edu-card__inst">
                          {edu.institution} &bull; {edu.period}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 04. CONTACT: Quick-Action Command Panel */}
            {activeSection === 'contact' && (
              <div className="laptop-list-layout">
                <div className="laptop-section-head">
                  <span className="laptop-section-title">04 / Quick Actions</span>
                  {copiedEmail ? (
                    <span className="laptop-copied-toast" role="status">
                      Copied!
                    </span>
                  ) : (
                    <span className="laptop-section-count">direct links</span>
                  )}
                </div>

                <div className="laptop-contact-actions">
                  <button
                    type="button"
                    id="copy-email-btn"
                    className={`laptop-action-btn laptop-action-btn--primary ${
                      copiedEmail ? 'laptop-action-btn--copied' : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onCopyEmail?.();
                    }}
                  >
                    <span className="laptop-action-btn__left">
                      <span className="laptop-action-icon" aria-hidden="true">@</span>
                      <span>
                        {copiedEmail ? 'Copied to clipboard!' : 'Copy Email'}
                      </span>
                    </span>
                    <span className="laptop-action-meta">{PROFILE.email}</span>
                  </button>

                  <a
                    href={PROFILE.cvUrl}
                    download="Bivash_Thapa_Magar_CV.pdf"
                    className="laptop-action-btn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="laptop-action-btn__left">
                      <span className="laptop-action-icon" aria-hidden="true">&darr;</span>
                      <span>Download CV (PDF)</span>
                    </span>
                    <span className="laptop-action-meta">PDF</span>
                  </a>

                  <div className="laptop-social-row">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="laptop-action-btn laptop-action-btn--compact"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="laptop-action-icon" aria-hidden="true">gh</span>
                      <span>GitHub ↗</span>
                    </a>

                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="laptop-action-btn laptop-action-btn--compact"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="laptop-action-icon" aria-hidden="true">in</span>
                      <span>LinkedIn ↗</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <footer className="ide-statusbar ide-statusbar--compact">
          <span className="ide-statusbar__primary">
            <span className="ide-statusbar__branch-dot" aria-hidden="true" />
            main* &bull; Python &bull; London, UK
          </span>
          <span className="ide-statusbar__right">
            <span className="ide-statusbar__os">Linux</span>
            <span>{tabMeta.lang}</span>
          </span>
        </footer>
      </div>
    </section>
  );
}

import { useMemo } from 'react';
import {
  computeCenteredScreenQuad,
  computePoppedQuad,
  computeQuadMatrix3d,
} from '../utils/perspective';
import {
  CONTACT_INFO,
  EDUCATION_ENTRIES,
  EXPERIENCE_ROLES,
  PROFILE,
  PROJECT_FILTERS,
  PROJECTS,
} from '../data/portfolioData';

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
  computePoppedQuad(MONITOR_SCREEN_QUAD, 1.032, -2.5)
);

export function DesktopMonitor({
  viewMode = 'rest',
  viewportMetrics,
  activeSection = 'home',
  selectedExperienceId,
  projectFilter = 'All',
  selectedProjectId,
  selectedEducationId,
  copiedEmail = false,
  onGoHome,
  onSelectExperience,
  onSelectProjectFilter,
  onSelectProject,
  onSelectEducation,
  onCopyEmail,
  onZoneEnter,
  onZoneLeave,
  onToggleZoom,
}) {
  const isPeeking = viewMode === 'peek';
  const isZoomed = viewMode === 'zoomed';

  const zoomedMatrix = useMemo(() => {
    if (!viewportMetrics) return MONITOR_REST_MATRIX;
    const centeredQuad = computeCenteredScreenQuad(
      VIRTUAL_WIDTH,
      VIRTUAL_HEIGHT,
      viewportMetrics,
      0.8,
      0.82
    );
    return computeQuadMatrix3d(VIRTUAL_WIDTH, VIRTUAL_HEIGHT, centeredQuad);
  }, [viewportMetrics]);

  const currentMatrix = isZoomed
    ? zoomedMatrix
    : isPeeking
      ? MONITOR_PEEK_MATRIX
      : MONITOR_REST_MATRIX;

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(projectFilter));
  }, [projectFilter]);

  const activeExperience =
    EXPERIENCE_ROLES.find((r) => r.id === selectedExperienceId) ||
    EXPERIENCE_ROLES[0];
  const activeProject =
    PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];
  const activeEducation =
    EDUCATION_ENTRIES.find((e) => e.id === selectedEducationId) ||
    EDUCATION_ENTRIES[0];

  const activeTabInfo = useMemo(() => {
    switch (activeSection) {
      case 'experience':
        return {
          title: `Experience / ${activeExperience.company}`,
          lang: 'Timeline',
          detailKey: activeExperience.id,
        };
      case 'projects':
        return {
          title: `Projects / ${activeProject.title}`,
          lang: 'Case Study',
          detailKey: activeProject.id,
        };
      case 'education':
        return {
          title: `Education / ${activeEducation.shortTitle}`,
          lang: 'Academic',
          detailKey: activeEducation.id,
        };
      case 'contact':
        return {
          title: 'Contact / Availability',
          lang: 'Direct',
          detailKey: 'contact',
        };
      default:
        return {
          title: 'Overview / README.md',
          lang: 'Markdown',
          detailKey: 'home',
        };
    }
  }, [activeSection, activeExperience, activeProject, activeEducation]);

  const showContextualSidebar = activeSection !== 'home';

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
        aria-label="Primary desktop monitor content view"
        style={{
          width: `${VIRTUAL_WIDTH}px`,
          height: `${VIRTUAL_HEIGHT}px`,
          transform: currentMatrix,
        }}
        onPointerEnter={() => onZoneEnter?.('monitor', 'screen')}
        onPointerLeave={() => onZoneLeave?.('monitor', 'screen')}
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

          {/* Linux Tiling WM Header Bar with Home/README Reset & Expand/Focus Toggle */}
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

              <button
                type="button"
                id="monitor-home-btn"
                className={`linux-home-btn ${
                  activeSection === 'home' ? 'linux-home-btn--active' : ''
                }`}
                title="Return to README landing overview"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onGoHome?.();
                }}
              >
                <span aria-hidden="true">~</span> Home / README
              </button>
            </div>

            <div className="ide-tabs">
              <span className="ide-tab ide-tab--active">
                <span className="ide-tab__icon">#</span>
                {activeTabInfo.title}
              </span>
            </div>

            <div className="linux-wm-right">
              <button
                type="button"
                id="monitor-expand-btn"
                className={`monitor-focus-toggle ${
                  isZoomed ? 'monitor-focus-toggle--active' : ''
                }`}
                aria-pressed={isZoomed}
                title={
                  isZoomed
                    ? 'Return monitor to desk (Esc)'
                    : 'Expand monitor for centered reading view'
                }
                onPointerDown={(e) => {
                  e.stopPropagation();
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleZoom?.();
                }}
              >
                <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
                  {isZoomed ? (
                    <path
                      d="M4.5 2 L4.5 4.5 L2 4.5 M7.5 10 L7.5 7.5 L10 7.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <path
                      d="M7.2 2 L10 2 L10 4.8 M4.8 10 L2 10 L2 7.2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
                <span>{isZoomed ? 'Desk' : 'Focus'}</span>
              </button>

              <div className="linux-wm-controls" aria-hidden="true">
                <span className="linux-wm-btn linux-wm-btn--min">
                  <svg viewBox="0 0 12 12" width="10" height="10">
                    <line x1="2.5" y1="6.5" x2="9.5" y2="6.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="linux-wm-btn linux-wm-btn--close">
                  <svg viewBox="0 0 12 12" width="10" height="10">
                    <path d="M3 3 L9 9 M9 3 L3 9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
            </div>
          </header>

          {/* Contextual Content Sidebar (Experience / Projects / Education / Contact) + Detail View */}
          <div className="monitor-ide-body">
            {showContextualSidebar && (
              <aside
                className="monitor-context-sidebar"
                aria-label={`${activeSection} items`}
              >
                {/* 01. EXPERIENCE LIST */}
                {activeSection === 'experience' && (
                  <div key="ctx-exp" className="ide-panel-animate monitor-ctx-stack">
                    <span className="monitor-sidebar__heading">
                      Experience ({EXPERIENCE_ROLES.length})
                    </span>
                    <div className="monitor-ctx-list" role="listbox" aria-label="Experience roles">
                      {EXPERIENCE_ROLES.map((item) => {
                        const isSelected = selectedExperienceId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            className={`monitor-ctx-card ${
                              isSelected ? 'monitor-ctx-card--active' : ''
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectExperience?.(item.id);
                            }}
                          >
                            <span className="monitor-ctx-card__title">
                              {item.role}
                            </span>
                            <span className="monitor-ctx-card__sub">
                              {item.company}
                            </span>
                            <span className="monitor-ctx-card__meta">
                              {item.period}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 02. PROJECTS FILTER + LIST */}
                {activeSection === 'projects' && (
                  <div key="ctx-proj" className="ide-panel-animate monitor-ctx-stack">
                    <span className="monitor-sidebar__heading">
                      Projects ({filteredProjects.length})
                    </span>
                    <div
                      className="monitor-filter-grid"
                      role="tablist"
                      aria-label="Filter projects"
                    >
                      {PROJECT_FILTERS.map((filter) => {
                        const isActive = projectFilter === filter;
                        return (
                          <button
                            key={filter}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            className={`monitor-filter-chip ${
                              isActive ? 'monitor-filter-chip--active' : ''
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

                    <div className="monitor-ctx-list" role="listbox" aria-label="Projects list">
                      {filteredProjects.map((project) => {
                        const isSelected = selectedProjectId === project.id;
                        return (
                          <button
                            key={project.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            className={`monitor-ctx-card ${
                              isSelected ? 'monitor-ctx-card--active' : ''
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectProject?.(project.id);
                            }}
                          >
                            <span className="monitor-ctx-card__title">
                              {project.title}
                            </span>
                            <span className="monitor-ctx-card__meta">
                              {project.primaryCategory} &bull; {project.period}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 03. EDUCATION LIST */}
                {activeSection === 'education' && (
                  <div key="ctx-edu" className="ide-panel-animate monitor-ctx-stack">
                    <span className="monitor-sidebar__heading">
                      Education ({EDUCATION_ENTRIES.length})
                    </span>
                    <div className="monitor-ctx-list" role="listbox" aria-label="Education list">
                      {EDUCATION_ENTRIES.map((edu) => {
                        const isSelected = selectedEducationId === edu.id;
                        return (
                          <button
                            key={edu.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            className={`monitor-ctx-card ${
                              isSelected ? 'monitor-ctx-card--active' : ''
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectEducation?.(edu.id);
                            }}
                          >
                            <span className="monitor-ctx-card__title">
                              {edu.shortTitle}
                            </span>
                            <span className="monitor-ctx-card__sub">
                              {edu.institution}
                            </span>
                            <span className="monitor-ctx-card__meta">
                              {edu.period}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 04. CONTACT QUICK ACTIONS */}
                {activeSection === 'contact' && (
                  <div key="ctx-contact" className="ide-panel-animate monitor-ctx-stack">
                    <div className="monitor-ctx-head-row">
                      <span className="monitor-sidebar__heading">Quick Actions</span>
                      {copiedEmail && (
                        <span className="laptop-copied-toast" role="status">
                          Copied!
                        </span>
                      )}
                    </div>

                    <div className="monitor-ctx-list">
                      <button
                        type="button"
                        id="copy-email-btn"
                        className={`monitor-ctx-action monitor-ctx-action--primary ${
                          copiedEmail ? 'monitor-ctx-action--copied' : ''
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onCopyEmail?.();
                        }}
                      >
                        <span className="monitor-ctx-action__label">
                          {copiedEmail ? 'Copied Email!' : 'Copy Email'}
                        </span>
                        <span className="monitor-ctx-action__meta">
                          {PROFILE.email}
                        </span>
                      </button>

                      <a
                        href={PROFILE.cvUrl}
                        download="Bivash_Thapa_Magar_CV.pdf"
                        className="monitor-ctx-action"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span className="monitor-ctx-action__label">
                          Download CV
                        </span>
                        <span className="monitor-ctx-action__meta">PDF &darr;</span>
                      </a>

                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        className="monitor-ctx-action"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span className="monitor-ctx-action__label">GitHub ↗</span>
                        <span className="monitor-ctx-action__meta">@Bivash43</span>
                      </a>

                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="monitor-ctx-action"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span className="monitor-ctx-action__label">LinkedIn ↗</span>
                        <span className="monitor-ctx-action__meta">Connect</span>
                      </a>
                    </div>
                  </div>
                )}
              </aside>
            )}

            <div className="monitor-editor">
              <div
                key={`${activeSection}-${activeTabInfo.detailKey}`}
                className="ide-panel-animate monitor-detail-scroll"
              >
                {/* DEFAULT LANDING: Full-Width README.md */}
                {activeSection === 'home' && (
                  <article className="monitor-readme monitor-readme--wide">
                    <p className="readme-kicker">~/portfolio/README.md</p>

                    <h1 className="readme-hero-title">
                      <span className="readme-hash" aria-hidden="true">
                        #
                      </span>
                      Hi, I&apos;m {PROFILE.name}
                      <span className="readme-hero-role">
                        &mdash; {PROFILE.role}
                      </span>
                    </h1>

                    <p className="readme-tagline">{PROFILE.tagline}</p>

                    <div className="detail-metrics-row">
                      {PROFILE.heroMetrics.map((m) => (
                        <div key={m.label} className="detail-metric-card">
                          <span className="detail-metric-card__val">{m.value}</span>
                          <span className="detail-metric-card__lbl">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="detail-tags-wrap">
                      {PROFILE.coreStack.map((tag) => (
                        <span key={tag} className="detail-stack-badge">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="readme-prompt-line">
                      <span className="linux-prompt-prefix">
                        <span className="linux-prompt-user">bivash@arch</span>
                        <span className="linux-prompt-sep">:</span>
                        <span className="linux-prompt-dir">~/portfolio</span>
                        <span className="linux-prompt-sig">$</span>
                      </span>
                      <span className="readme-sticky-hint">
                        &uarr; select a yellow sticky note above or a file on the left laptop
                      </span>
                      <span className="readme-cursor" aria-hidden="true" />
                    </p>
                  </article>
                )}

                {/* 01. EXPERIENCE DETAIL VIEW */}
                {activeSection === 'experience' && (
                  <article className="detail-article">
                    <div className="detail-header">
                      <div>
                        <span className="detail-kicker">
                          {activeExperience.company} &bull; {activeExperience.location}
                        </span>
                        <h2 className="detail-title">{activeExperience.role}</h2>
                      </div>
                      <span className="detail-period-pill">
                        {activeExperience.period}
                      </span>
                    </div>

                    <p className="detail-summary">{activeExperience.summary}</p>

                    <div className="detail-metrics-row">
                      {activeExperience.metrics.map((m) => (
                        <div key={m.label} className="detail-metric-card">
                          <span className="detail-metric-card__val">{m.value}</span>
                          <span className="detail-metric-card__lbl">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <ul className="detail-bullets">
                      {activeExperience.highlights.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>

                    <div className="detail-tags-wrap">
                      {activeExperience.stack.map((tech) => (
                        <span key={tech} className="detail-stack-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                )}

                {/* 02. PROJECTS CASE STUDY VIEW */}
                {activeSection === 'projects' && (
                  <article className="detail-article">
                    <div className="detail-header">
                      <div>
                        <span className="detail-kicker">
                          {activeProject.period} &bull; {activeProject.status}
                        </span>
                        <h2 className="detail-title">{activeProject.title}</h2>
                      </div>
                      <div className="detail-actions-inline">
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="detail-btn detail-btn--primary"
                          onClick={(e) => e.stopPropagation()}
                        >
                          GitHub ↗
                        </a>
                        <a
                          href={activeProject.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="detail-btn"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {activeProject.demoLabel} ↗
                        </a>
                      </div>
                    </div>

                    <div className="detail-two-col">
                      <div className="detail-callout">
                        <span className="detail-callout__label">Problem</span>
                        <p>{activeProject.problem}</p>
                      </div>
                      <div className="detail-callout detail-callout--teal">
                        <span className="detail-callout__label">Architecture</span>
                        <p>{activeProject.architecture}</p>
                      </div>
                    </div>

                    <div className="detail-metrics-row">
                      {activeProject.metrics.map((m) => (
                        <div key={m.label} className="detail-metric-card">
                          <span className="detail-metric-card__val">{m.value}</span>
                          <span className="detail-metric-card__lbl">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <ul className="detail-bullets">
                      {activeProject.highlights.map((outcome, idx) => (
                        <li key={idx}>{outcome}</li>
                      ))}
                    </ul>

                    <div className="detail-tags-wrap">
                      {activeProject.stack.map((tech) => (
                        <span key={tech} className="detail-stack-badge detail-stack-badge--amber">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                )}

                {/* 03. EDUCATION DETAIL VIEW */}
                {activeSection === 'education' && (
                  <article className="detail-article">
                    <div className="detail-header">
                      <div>
                        <span className="detail-kicker">
                          {activeEducation.institution} &bull; {activeEducation.location}
                        </span>
                        <h2 className="detail-title">{activeEducation.degree}</h2>
                      </div>
                      <span className="detail-period-pill">
                        {activeEducation.period}
                      </span>
                    </div>

                    {activeEducation.honors && (
                      <div className="detail-honors-badge">
                        <span aria-hidden="true">&#9733;</span>
                        <span>{activeEducation.honors}</span>
                      </div>
                    )}

                    <div className="detail-callout detail-callout--teal">
                      <span className="detail-callout__label">
                        Dissertation / Focus &mdash; {activeEducation.dissertationTitle}
                      </span>
                      <p>{activeEducation.dissertationSummary}</p>
                    </div>

                    <div>
                      <span className="detail-sublabel">Key Modules &amp; Focus Areas</span>
                      <div className="detail-tags-wrap">
                        {activeEducation.modules.map((mod) => (
                          <span key={mod} className="detail-stack-badge">
                            {mod}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ul className="detail-bullets">
                      {activeEducation.achievements.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </article>
                )}

                {/* 04. CONTACT & AVAILABILITY VIEW */}
                {activeSection === 'contact' && (
                  <article className="detail-article">
                    <div className="detail-availability-card">
                      <div className="detail-availability-top">
                        <span className="detail-live-badge">
                          <span className="json-live-dot" aria-hidden="true" />
                          {CONTACT_INFO.availabilityBadge}
                        </span>
                        <span className="detail-period-pill">{PROFILE.location}</span>
                      </div>
                      <h2 className="detail-title">{CONTACT_INFO.headline}</h2>
                      <p className="detail-summary">{CONTACT_INFO.subheadline}</p>
                    </div>

                    <div className="detail-collab-grid">
                      {CONTACT_INFO.collaborationTracks.map((track) => (
                        <div key={track.title} className="detail-callout">
                          <span className="detail-callout__label">{track.title}</span>
                          <p>{track.detail}</p>
                        </div>
                      ))}
                    </div>

                    <div className="detail-contact-footer">
                      <div className="detail-contact-meta">
                        <span>{CONTACT_INFO.locationNote}</span>
                      </div>
                      <button
                        type="button"
                        className="detail-btn detail-btn--primary"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCopyEmail?.();
                        }}
                      >
                        {copiedEmail ? 'Copied Email!' : `Copy ${PROFILE.email}`}
                      </button>
                    </div>
                  </article>
                )}
              </div>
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
                <span className="ide-statusbar__hint">Hold or click Focus</span>
              ) : (
                <>
                  <span className="ide-statusbar__os">Arch Linux</span>
                  <span>LF</span>
                  <span>UTF-8</span>
                  <span>{activeTabInfo.lang}</span>
                </>
              )}
            </span>
          </footer>
        </div>
      </main>
    </>
  );
}

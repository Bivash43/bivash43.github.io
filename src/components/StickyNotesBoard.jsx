import { FOCUS_NOTES, NAV_SECTIONS } from '../data/portfolioData';

export function StickyNotesBoard({
  activeSection,
  selectedProjectId,
  selectedEducationId,
  onSelectSection,
  onSelectFocusNote,
}) {
  const isFocusNoteActive = (note) => {
    if (activeSection !== note.targetSection) return false;
    if (note.targetSection === 'projects') {
      return selectedProjectId === note.targetItemId;
    }
    if (note.targetSection === 'education') {
      return selectedEducationId === note.targetItemId;
    }
    return true;
  };

  return (
    <div className="sticky-board" aria-label="Wall sticky notes">
      {/* Primary Navigation Sticky Notes (4 Yellow Pillars) */}
      <nav aria-label="Portfolio sections">
        {NAV_SECTIONS.map((note) => {
          const isActive = activeSection === note.id;
          return (
            <button
              key={note.id}
              id={`nav-note-${note.id}`}
              type="button"
              className={`sticky-note sticky-note--nav ${
                isActive ? 'sticky-note--active' : ''
              }`}
              style={{
                left: `${note.left}px`,
                top: `${note.top}px`,
                '--note-rot': note.rotate,
              }}
              aria-pressed={isActive}
              aria-current={isActive ? 'page' : undefined}
              aria-label={`Open ${note.label} section`}
              onClick={() => onSelectSection?.(note.id)}
            >
              {isActive && (
                <span className="sticky-note__pin" aria-hidden="true" />
              )}
              <span className="sticky-note__meta">
                {note.code} / NAV
              </span>
              <span className="sticky-note__title">{note.label}</span>
              <span className="sticky-note__doodle" aria-hidden="true">
                {note.lines.map((width, idx) => (
                  <span key={idx} style={{ width: `${width}%` }} />
                ))}
              </span>
              <span className="sticky-note__fold" aria-hidden="true" />
            </button>
          );
        })}
      </nav>

      {/* Live Focus / Current Status Sticky Notes (3 Teal/Blue Quick-Jump Notes) */}
      <aside aria-label="Current focus quick-jump notes">
        {FOCUS_NOTES.map((note) => {
          const isActive = isFocusNoteActive(note);
          return (
            <button
              key={note.id}
              id={note.id}
              type="button"
              className={`sticky-note sticky-note--focus ${
                isActive ? 'sticky-note--focus-active' : ''
              }`}
              style={{
                left: `${note.left}px`,
                top: `${note.top}px`,
                '--note-rot': note.rotate,
              }}
              aria-pressed={isActive}
              aria-label={`Jump to ${note.label}`}
              onClick={() => onSelectFocusNote?.(note)}
            >
              {isActive && (
                <span className="sticky-note__pin sticky-note__pin--focus" aria-hidden="true" />
              )}
              <span className="sticky-note__meta">{note.meta}</span>
              <span className="sticky-note__title">{note.label}</span>
              <span className="sticky-note__jump-hint" aria-hidden="true">
                &rarr; {note.targetSection}
              </span>
              <span className="sticky-note__fold" aria-hidden="true" />
            </button>
          );
        })}
      </aside>
    </div>
  );
}

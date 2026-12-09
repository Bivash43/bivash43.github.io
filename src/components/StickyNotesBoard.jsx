const NAV_NOTES = [
  {
    id: 'nav-note-experience',
    label: 'Experience',
    meta: '01 / NAV',
    left: 902,
    top: 16,
    rotate: '-1.8deg',
    lines: [76, 54],
  },
  {
    id: 'nav-note-projects',
    label: 'Projects',
    meta: '02 / NAV',
    left: 778,
    top: 108,
    rotate: '-2.8deg',
    lines: [82, 60],
  },
  {
    id: 'nav-note-education',
    label: 'Education',
    meta: '03 / NAV',
    left: 912,
    top: 114,
    rotate: '1.6deg',
    lines: [72, 48],
  },
  {
    id: 'nav-note-contact',
    label: 'Contact',
    meta: '04 / NAV',
    left: 1044,
    top: 92,
    rotate: '3deg',
    lines: [68, 52],
  },
];

const FOCUS_NOTES = [
  {
    id: 'focus-note-mres',
    label: 'MRes AI Research',
    meta: 'FOCUS',
    left: 716,
    top: 214,
    rotate: '2.2deg',
  },
  {
    id: 'focus-note-agentic',
    label: 'Agentic AI Assistant',
    meta: 'BUILDING',
    left: 874,
    top: 222,
    rotate: '-2deg',
  },
  {
    id: 'focus-note-roles',
    label: 'Open to 2027 SWE/AI Roles',
    meta: 'STATUS',
    left: 1052,
    top: 204,
    rotate: '2.6deg',
  },
];

export function StickyNotesBoard() {
  return (
    <div className="sticky-board" aria-label="Wall sticky notes">
      {/* Primary Navigation Sticky Notes (Yellow) */}
      <nav aria-label="Portfolio sections">
        {NAV_NOTES.map((note) => (
          <button
            key={note.id}
            id={note.id}
            type="button"
            className="sticky-note sticky-note--nav"
            style={{
              left: `${note.left}px`,
              top: `${note.top}px`,
              '--note-rot': note.rotate,
            }}
            aria-label={`${note.label} section`}
          >
            <span className="sticky-note__meta">{note.meta}</span>
            <span className="sticky-note__title">{note.label}</span>
            <span className="sticky-note__doodle" aria-hidden="true">
              {note.lines.map((width, idx) => (
                <span key={idx} style={{ width: `${width}%` }} />
              ))}
            </span>
            <span className="sticky-note__fold" aria-hidden="true" />
          </button>
        ))}
      </nav>

      {/* Current Focus Sticky Notes (Teal / Blue, slightly offset) */}
      <aside aria-label="Current focus notes">
        {FOCUS_NOTES.map((note) => (
          <div
            key={note.id}
            id={note.id}
            className="sticky-note sticky-note--focus"
            tabIndex={0}
            style={{
              left: `${note.left}px`,
              top: `${note.top}px`,
              '--note-rot': note.rotate,
            }}
          >
            <span className="sticky-note__meta">{note.meta}</span>
            <span className="sticky-note__title">{note.label}</span>
            <span className="sticky-note__fold" aria-hidden="true" />
          </div>
        ))}
      </aside>
    </div>
  );
}

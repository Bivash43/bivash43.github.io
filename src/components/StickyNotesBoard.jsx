const NAV_NOTES = [
  {
    id: 'nav-note-experience',
    label: 'Experience',
    meta: '01 / NAV',
    left: 498,
    top: 66,
    rotate: '-2.2deg',
    lines: [76, 54],
  },
  {
    id: 'nav-note-projects',
    label: 'Projects',
    meta: '02 / NAV',
    left: 590,
    top: 58,
    rotate: '1.4deg',
    lines: [82, 60],
  },
  {
    id: 'nav-note-education',
    label: 'Education',
    meta: '03 / NAV',
    left: 682,
    top: 64,
    rotate: '-1.6deg',
    lines: [72, 48],
  },
  {
    id: 'nav-note-contact',
    label: 'Contact',
    meta: '04 / NAV',
    left: 774,
    top: 56,
    rotate: '2.5deg',
    lines: [68, 52],
  },
];

const FOCUS_NOTES = [
  {
    id: 'focus-note-mres',
    label: 'MRes AI Research',
    meta: 'FOCUS',
    left: 530,
    top: 158,
    rotate: '1.8deg',
  },
  {
    id: 'focus-note-agentic',
    label: 'Agentic AI Assistant',
    meta: 'BUILDING',
    left: 636,
    top: 164,
    rotate: '-1.9deg',
  },
  {
    id: 'focus-note-roles',
    label: 'Open to 2027 SWE/AI Roles',
    meta: 'STATUS',
    left: 744,
    top: 154,
    rotate: '2.2deg',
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

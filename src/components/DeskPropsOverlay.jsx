import { useState } from 'react';

const FOREGROUND_PROPS = [
  {
    id: 'desk-keyboard',
    className: 'desk-prop--keyboard',
    src: '/keyboard-cutout.png?v=1',
    alt: 'AULA compact mechanical keyboard',
    label: 'Mechanical keyboard',
    viewBox: '0 0 657 243',
    hitPoints: '48,32 548,18 625,16 646,192 632,218 24,232 10,206 38,44',
  },
  {
    id: 'desk-mouse',
    className: 'desk-prop--mouse',
    src: '/mouse-cutout.png?v=1',
    alt: 'White wireless mouse',
    label: 'Wireless mouse',
    viewBox: '0 0 221 181',
    hitPoints: '12,18 92,14 148,54 206,138 202,166 138,168 78,128 32,68',
  },
  {
    id: 'desk-sticky-note',
    className: 'desk-prop--note',
    src: '/desk-note-cutout.png?v=1',
    alt: 'Yellow sticky note pad on desk',
    label: 'Desk sticky note pad',
    viewBox: '0 0 212 138',
    hitPoints: '58,22 198,10 201,17 173,110 12,128 10,114',
  },
  {
    id: 'desk-ring',
    className: 'desk-prop--ring',
    src: '/ring-cutout.png?v=1',
    alt: 'Silver and gold ring on desk',
    label: 'Ring',
    viewBox: '0 0 84 74',
    hitPoints: '10,48 22,22 64,10 74,24 62,56 24,64',
  },
];

export function DeskPropsOverlay() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <>
      {FOREGROUND_PROPS.map((prop) => {
        const isHovered = hoveredId === prop.id;
        return (
          <div
            key={prop.id}
            id={prop.id}
            className={`desk-prop-layer ${prop.className} ${
              isHovered ? 'desk-prop-layer--hovered' : ''
            }`}
          >
            <img
              src={prop.src}
              alt={prop.alt}
              className="desk-prop-img"
              draggable="false"
            />
            <svg
              className="prop-hit-svg"
              viewBox={prop.viewBox}
              aria-hidden="false"
              role="img"
              aria-label={prop.label}
            >
              <polygon
                className="prop-hit-shape"
                points={prop.hitPoints}
                tabIndex={0}
                role="button"
                aria-label={prop.label}
                onPointerEnter={() => setHoveredId(prop.id)}
                onPointerLeave={() =>
                  setHoveredId((curr) => (curr === prop.id ? null : curr))
                }
                onFocus={() => setHoveredId(prop.id)}
                onBlur={() =>
                  setHoveredId((curr) => (curr === prop.id ? null : curr))
                }
              />
            </svg>
          </div>
        );
      })}
    </>
  );
}

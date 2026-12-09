// 75% compact mechanical keyboard colorway inspired by the desk photo (white, lavender-purple, deep plum)
const KEY_ROWS = [
  // Row 0: Function row + right rotary knob (handled separately)
  [
    { w: 1, c: 'plum' },
    { w: 0.35, gap: true },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 0.25, gap: true },
    { w: 1, c: 'purple' },
    { w: 1, c: 'purple' },
    { w: 1, c: 'purple' },
    { w: 1, c: 'purple' },
    { w: 0.25, gap: true },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
  ],
  // Row 1: Number row
  [
    { w: 1, c: 'purple' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 2, c: 'purple' },
    { w: 0.25, gap: true },
    { w: 1, c: 'purple' },
  ],
  // Row 2: QWERTY
  [
    { w: 1.5, c: 'purple' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1.5, c: 'purple' },
    { w: 0.25, gap: true },
    { w: 1, c: 'purple' },
  ],
  // Row 3: Home row
  [
    { w: 1.75, c: 'purple' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 2.25, c: 'plum' },
    { w: 0.25, gap: true },
    { w: 1, c: 'purple' },
  ],
  // Row 4: Shift row + Up arrow
  [
    { w: 2.25, c: 'purple' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1, c: 'white' },
    { w: 1.75, c: 'purple' },
    { w: 0.25, gap: true },
    { w: 1, c: 'plum' },
    { w: 1, c: 'purple' },
  ],
  // Row 5: Bottom row + plum spacebar + arrow cluster
  [
    { w: 1.25, c: 'purple' },
    { w: 1.25, c: 'purple' },
    { w: 1.25, c: 'purple' },
    { w: 6.25, c: 'plum' },
    { w: 1, c: 'purple' },
    { w: 1, c: 'purple' },
    { w: 0.25, gap: true },
    { w: 1, c: 'purple' },
    { w: 1, c: 'purple' },
    { w: 1, c: 'purple' },
    { w: 1, c: 'purple' },
  ],
];

const KEY_PALETTE = {
  white: {
    base: '#ccc7bd',
    top: '#f3f1eb',
    stroke: '#2b2833',
  },
  purple: {
    base: '#68608e',
    top: '#958dc0',
    stroke: '#231f33',
  },
  plum: {
    base: '#4e1d2f',
    top: '#7d334e',
    stroke: '#240d17',
  },
};

export function MechanicalKeyboard() {
  const unitW = 24.4;
  const keyGap = 2.6;
  const rowH = 14.2;
  const rowStep = 16.6;

  return (
    <div
      className="keyboard-layer"
      id="mechanical-keyboard"
      aria-label="Compact white and purple mechanical keyboard"
    >
      <svg className="keyboard-svg" viewBox="0 0 454 134" role="img">
        <defs>
          <linearGradient id="kbCaseTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eeeae2" />
            <stop offset="68%" stopColor="#dfdad0" />
            <stop offset="100%" stopColor="#cbc5b9" />
          </linearGradient>

          <linearGradient id="kbCaseLip" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#bdb6a9" />
            <stop offset="50%" stopColor="#d8d3c8" />
            <stop offset="100%" stopColor="#b0a99d" />
          </linearGradient>

          <linearGradient id="kbPlateGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#352646" />
            <stop offset="50%" stopColor="#4c3158" />
            <stop offset="100%" stopColor="#2c223c" />
          </linearGradient>

          <linearGradient id="kbFrontGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#f5d0fe" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.2" />
          </linearGradient>

          <filter id="kbShadowBlur" x="-10%" y="-20%" width="120%" height="150%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* Grounded desk shadow */}
        <path
          d="M 16 20 L 438 20 L 450 128 L 4 128 Z"
          fill="#04060a"
          opacity="0.72"
          filter="url(#kbShadowBlur)"
        />

        {/* Subtle warm RGB underglow reflection on desk mat along front edge */}
        <rect
          x="18"
          y="122"
          width="418"
          height="5"
          rx="2.5"
          fill="url(#kbFrontGlow)"
          filter="url(#kbShadowBlur)"
        />

        {/* Front 3D bevel lip of creamy-white keyboard housing */}
        <path
          d="M 8 113 L 446 113 L 444 124 C 443 126.5, 440 128, 437 128 L 17 128 C 14 128, 11 126.5, 10 124 Z"
          fill="url(#kbCaseLip)"
          stroke="#0c0e13"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Main top angled keyboard case */}
        <path
          d="M 24 8 L 430 8 C 434 8, 437 10.5, 438 14 L 446 113 C 446.5 117, 443.5 120, 439 120 L 15 120 C 10.5 120, 7.5 117, 8 113 L 16 14 C 17 10.5, 20 8, 24 8 Z"
          fill="url(#kbCaseTop)"
          stroke="#0c0e13"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Subtle top rim highlight */}
        <line
          x1="24"
          y1="10.5"
          x2="430"
          y2="10.5"
          stroke="rgba(255, 255, 255, 0.72)"
          strokeWidth="1.2"
        />

        {/* Recessed switch plate with subtle warm ambient key backlight */}
        <path
          d="M 27 14 L 427 14 L 434 112 L 20 112 Z"
          fill="url(#kbPlateGlow)"
          stroke="#191622"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Render all 6 rows of sculpted keycaps */}
        <g>
          {KEY_ROWS.map((row, rowIdx) => {
            // Subtle perspective inset narrows top rows slightly relative to bottom
            const rowInset = (5 - rowIdx) * 1.15;
            const y = 16.5 + rowIdx * rowStep;
            let cursorX = 24.5 + rowInset;
            const scaleX = (405 - rowInset * 2) / 397;

            return row.map((key, keyIdx) => {
              const rawW = key.w * unitW * scaleX;
              const x = cursorX;
              cursorX += rawW;

              if (key.gap) return null;

              const w = Math.max(10, rawW - keyGap);
              const palette = KEY_PALETTE[key.c];

              return (
                <g key={`${rowIdx}-${keyIdx}`}>
                  {/* Keycap lower skirt */}
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height={rowH}
                    rx="2.6"
                    fill={palette.base}
                    stroke={palette.stroke}
                    strokeWidth="0.9"
                  />
                  {/* Sculpted concave top face */}
                  <rect
                    x={x + 1.4}
                    y={y + 0.8}
                    width={Math.max(6, w - 2.8)}
                    height={rowH - 3.2}
                    rx="1.8"
                    fill={palette.top}
                  />
                  {/* Subtle top-edge warm specular catchlight */}
                  <line
                    x1={x + 2.6}
                    y1={y + 1.7}
                    x2={x + w - 2.6}
                    y2={y + 1.7}
                    stroke="rgba(255, 255, 255, 0.34)"
                    strokeWidth="0.7"
                  />
                </g>
              );
            });
          })}
        </g>

        {/* Signature dark-rimmed metallic rotary volume knob in top-right corner */}
        <g transform="translate(415, 23)">
          <circle cx="0" cy="2" r="10.5" fill="#0d0f14" opacity="0.55" />
          <circle
            cx="0"
            cy="0"
            r="9.8"
            fill="#232833"
            stroke="#0b0d12"
            strokeWidth="1.6"
          />
          <circle
            cx="0"
            cy="-0.8"
            r="6.6"
            fill="#434b5c"
            stroke="#141820"
            strokeWidth="1"
          />
          <circle cx="-1.5" cy="-2.2" r="2.2" fill="rgba(255,255,255,0.28)" />
        </g>

        {/* Minimalist brand badge on front right lip */}
        <text
          x="398"
          y="124.5"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="6.5"
          fontWeight="600"
          letterSpacing="1.6"
          fill="#6d665c"
        >
          AULA
        </text>
      </svg>
    </div>
  );
}

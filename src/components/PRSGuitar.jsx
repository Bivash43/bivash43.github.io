const FRET_Y = [170, 200, 232, 266, 302, 340, 380, 422];
const BIRD_FRETS = [216, 284, 360];

export function PRSGuitar() {
  return (
    <div
      className="guitar-layer"
      id="prs-electric-guitar"
      aria-label="PRS-style electric guitar leaning on the right side"
    >
      <svg className="guitar-svg" viewBox="0 0 304 456" role="img">
        <defs>
          <linearGradient id="gigBagGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b1d24" />
            <stop offset="55%" stopColor="#111319" />
            <stop offset="100%" stopColor="#090a0e" />
          </linearGradient>

          <linearGradient id="headstockGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2c2420" />
            <stop offset="35%" stopColor="#1a1719" />
            <stop offset="100%" stopColor="#100f12" />
          </linearGradient>

          <linearGradient id="fretboardGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2d221d" />
            <stop offset="48%" stopColor="#211815" />
            <stop offset="100%" stopColor="#15100e" />
          </linearGradient>

          <linearGradient id="tunerChrome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="48%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          <linearGradient id="guitarBodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#332622" />
            <stop offset="50%" stopColor="#1d1615" />
            <stop offset="100%" stopColor="#0e0b0c" />
          </linearGradient>
          <filter id="guitarShadowBlur" x="-25%" y="-15%" width="150%" height="130%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* Soft ambient shadow cast on the wall and floor behind the gig bag */}
        <path
          d="M 92 44 C 138 22, 224 22, 276 42 L 308 164 L 308 456 L 20 456 C 36 312, 62 138, 92 44 Z"
          fill="#050609"
          opacity="0.55"
          filter="url(#guitarShadowBlur)"
        />

        {/* Padded dark soft guitar gig bag leaning behind the PRS guitar */}
        <path
          d="M 118 44 C 154 24, 224 22, 272 40 C 292 48, 300 84, 304 166 L 304 456 L 46 456 C 56 322, 82 146, 118 44 Z"
          fill="url(#gigBagGrad)"
          stroke="#090b10"
          strokeWidth="2.2"
        />
        {/* Soft padded zipper & piping contour on gig bag */}
        <path
          d="M 126 52 C 98 152, 74 306, 62 452"
          fill="none"
          stroke="rgba(255, 224, 182, 0.1)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M 136 58 C 110 154, 88 304, 76 452"
          fill="none"
          stroke="rgba(148, 163, 184, 0.06)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Guitar assembly tilted slightly just like the photo */}
        <g transform="translate(216, 0) rotate(2.4)">
          {/* Subtle upper horn & body silhouette entering at bottom right */}
          <path
            d="M -66 456 C -70 422, -48 398, -28 408 C -16 414, -18 432, -22 456 Z"
            fill="url(#guitarBodyGrad)"
            stroke="#080a0e"
            strokeWidth="2.2"
          />
          <path
            d="M 30 456 C 32 426, 56 412, 74 424 L 78 456 Z"
            fill="url(#guitarBodyGrad)"
            stroke="#080a0e"
            strokeWidth="2.2"
          />

          {/* Left 3 chrome tuning pegs */}
          {[56, 86, 116].map((y, idx) => (
            <g key={`tuner-l-${idx}`} transform={`translate(${-34 + idx * 1.5}, ${y})`}>
              <rect x="0" y="-2.5" width="12" height="5" fill="#7c8798" stroke="#0c0e13" strokeWidth="1" />
              <ellipse
                cx="-6"
                cy="0"
                rx="8.5"
                ry="6"
                fill="url(#tunerChrome)"
                stroke="#0c0e13"
                strokeWidth="1.5"
              />
            </g>
          ))}

          {/* Right 3 chrome tuning pegs */}
          {[46, 76, 106].map((y, idx) => (
            <g key={`tuner-r-${idx}`} transform={`translate(${35 - idx * 1.2}, ${y})`}>
              <rect x="-12" y="-2.5" width="12" height="5" fill="#7c8798" stroke="#0c0e13" strokeWidth="1" />
              <ellipse
                cx="6"
                cy="0"
                rx="8.5"
                ry="6"
                fill="url(#tunerChrome)"
                stroke="#0c0e13"
                strokeWidth="1.5"
              />
            </g>
          ))}

          {/* Iconic sculpted asymmetrical PRS headstock */}
          <path
            d="M -22 146 L -28 118 L -28 42 C -28 32, -22 25, -15 26 C -8 27, -2 34, 8 31 C 19 28, 28 16, 35 19 C 40 21, 38 35, 36 48 L 31 118 L 22 146 Z"
            fill="url(#headstockGrad)"
            stroke="#07090d"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Subtle warm rim bevel along PRS headstock left edge */}
          <path
            d="M -25 114 L -25 43 C -25 36, -21 30, -16 30"
            fill="none"
            stroke="rgba(255, 224, 182, 0.28)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Tuning posts on headstock face */}
          {[
            [-15, 56],
            [-14, 86],
            [-13, 114],
            [18, 46],
            [17, 76],
            [15, 106],
          ].map(([px, py], idx) => (
            <circle
              key={`post-${idx}`}
              cx={px}
              cy={py}
              r="3.8"
              fill="url(#tunerChrome)"
              stroke="#0a0c10"
              strokeWidth="1.2"
            />
          ))}

          {/* Stylized PRS script signature & CE truss rod cover */}
          <path
            d="M -6 56 C 0 46, 12 46, 10 56 C 8 64, -4 65, 2 74 C 7 80, 14 75, 10 84"
            fill="none"
            stroke="rgba(226, 232, 240, 0.56)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M -7 124 L 7 124 L 9 144 L -9 144 Z"
            fill="#14171e"
            stroke="rgba(203, 213, 225, 0.25)"
            strokeWidth="0.9"
          />
          <text
            x="0"
            y="138"
            textAnchor="middle"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="7"
            fontWeight="600"
            fill="rgba(226, 232, 240, 0.65)"
          >
            CE
          </text>

          {/* Guitar nut */}
          <rect
            x="-22"
            y="144"
            width="44"
            height="6.5"
            rx="1.5"
            fill="#d9d4c7"
            stroke="#0b0d12"
            strokeWidth="1.4"
          />

          {/* Natural maple neck side binding + dark rosewood fretboard */}
          <polygon
            points="-22,150 22,150 32,456 -32,456"
            fill="#9b8162"
            stroke="#080a0f"
            strokeWidth="2.2"
          />
          <polygon
            points="-19.5,150 19.5,150 29,456 -29,456"
            fill="url(#fretboardGrad)"
          />

          {/* Gleaming nickel-silver frets */}
          {FRET_Y.map((fy, idx) => {
            const halfW = 19.5 + ((fy - 150) / 306) * 9.5;
            return (
              <line
                key={`fret-${idx}`}
                x1={-halfW}
                y1={fy}
                x2={halfW}
                y2={fy}
                stroke="#94a3b8"
                strokeWidth="2"
                opacity="0.72"
              />
            );
          })}

          {/* Signature PRS Pearloid Bird Inlays */}
          {BIRD_FRETS.map((by, idx) => (
            <path
              key={`bird-${idx}`}
              d={`M ${-8 - idx} ${by + 2} C ${-3} ${by - 5}, ${-1} ${by - 2}, 0 ${by + 1} C ${1} ${by - 2}, ${3} ${by - 5}, ${8 + idx} ${by + 2} C ${4} ${by + 1}, ${2} ${by + 5}, 0 ${by + 7} C ${-2} ${by + 5}, ${-4} ${by + 1}, ${-8 - idx} ${by + 2} Z`}
              fill="#dfe7f0"
              opacity="0.76"
            />
          ))}

          {/* 6 fine metallic strings catching warm light */}
          {[-15, -9, -3, 3, 9, 15].map((sx, idx) => {
            const bottomX = sx * 1.46;
            const postCoords = [
              [-13, 114],
              [-14, 86],
              [-15, 56],
              [18, 46],
              [17, 76],
              [15, 106],
            ][idx];
            return (
              <g key={`string-${idx}`}>
                <line
                  x1={postCoords[0]}
                  y1={postCoords[1]}
                  x2={sx}
                  y2={147}
                  stroke="rgba(226, 232, 240, 0.55)"
                  strokeWidth={idx < 3 ? 1.05 : 0.75}
                />
                <line
                  x1={sx}
                  y1={147}
                  x2={bottomX}
                  y2={456}
                  stroke="rgba(226, 234, 244, 0.62)"
                  strokeWidth={idx < 3 ? 1.15 : 0.8}
                />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

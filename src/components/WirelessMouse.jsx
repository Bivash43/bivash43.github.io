export function WirelessMouse() {
  return (
    <div
      className="mouse-layer"
      id="wireless-mouse"
      aria-label="White wireless ergonomic mouse"
    >
      <svg className="mouse-svg" viewBox="0 0 118 102" role="img">
        <defs>
          <linearGradient id="mouseShellGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5f4f0" />
            <stop offset="52%" stopColor="#e2e0da" />
            <stop offset="100%" stopColor="#bfbcae" />
          </linearGradient>

          <linearGradient id="mouseSideGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8c5bc" />
            <stop offset="100%" stopColor="#949087" />
          </linearGradient>

          <filter id="mouseShadowBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>

        <g transform="translate(56, 52) rotate(-20)">
          {/* Soft grounded shadow on dark mat */}
          <ellipse
            cx="4"
            cy="12"
            rx="27"
            ry="41"
            fill="#040508"
            opacity="0.72"
            filter="url(#mouseShadowBlur)"
          />

          {/* Lower contoured mouse skirt */}
          <path
            d="M -25 -6 C -26 -29, -15 -42, 0 -42 C 15 -42, 26 -29, 25 -6 C 25 22, 21 43, 0 43 C -21 43, -25 22, -25 -6 Z"
            fill="url(#mouseSideGrad)"
            stroke="#0b0d12"
            strokeWidth="2.1"
          />

          {/* Sculpted top matte-white shell */}
          <path
            d="M -22 -10 C -22 -31, -13 -42, 0 -42 C 13 -42, 22 -31, 22 -10 C 22 15, 19 36, 0 36 C -19 36, -22 15, -22 -10 Z"
            fill="url(#mouseShellGrad)"
            stroke="#0e1118"
            strokeWidth="1.6"
          />

          {/* Left / Right button split seam */}
          <path
            d="M 0 -41 L 0 -13"
            stroke="#9a978e"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M -21 -12 C -12 -9, 12 -9, 21 -12"
            fill="none"
            stroke="#a8a59c"
            strokeWidth="1.1"
            opacity="0.75"
          />

          {/* Recessed dark scroll wheel */}
          <rect
            x="-3.6"
            y="-31"
            width="7.2"
            height="14.5"
            rx="3.4"
            fill="#282d38"
            stroke="#0d1016"
            strokeWidth="1.2"
          />
          <line
            x1="0"
            y1="-28.5"
            x2="0"
            y2="-19"
            stroke="#6b7488"
            strokeWidth="1.3"
            strokeDasharray="1.8 1.8"
          />

          {/* Subtle glossy top rim highlight */}
          <path
            d="M -14 -26 C -15 -10, -14 10, -7 23"
            fill="none"
            stroke="rgba(255, 255, 255, 0.72)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

export function CoffeeMug() {
  return (
    <div
      className="mug-layer"
      id="coffee-mug"
      aria-label="White coffee mug with red lid and rising steam"
    >
      <svg className="mug-svg" viewBox="0 0 122 196" role="img">
        <defs>
          <linearGradient id="mugBodyGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f3f1ec" />
            <stop offset="32%" stopColor="#e7e4dc" />
            <stop offset="76%" stopColor="#cbc5b9" />
            <stop offset="100%" stopColor="#a7a195" />
          </linearGradient>

          <linearGradient id="mugSteelGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="35%" stopColor="#94a3b8" />
            <stop offset="70%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>

          <linearGradient id="mugLidGrad" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#b8343f" />
            <stop offset="48%" stopColor="#94242f" />
            <stop offset="100%" stopColor="#65161e" />
          </linearGradient>

          <linearGradient id="mugLidTopGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c93e49" />
            <stop offset="100%" stopColor="#88202a" />
          </linearGradient>

          <filter id="steamBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.1" />
          </filter>

          <filter id="mugShadowBlur" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {/* Subtle Looping Rising Steam Wisps */}
        <g filter="url(#steamBlur)" aria-hidden="true">
          <path
            className="steam-wisp steam-wisp--1"
            d="M 52 72 C 44 58, 59 46, 50 32 C 43 22, 54 12, 48 4"
            stroke="rgba(241, 245, 249, 0.72)"
            strokeWidth="3.2"
          />
          <path
            className="steam-wisp steam-wisp--2"
            d="M 64 70 C 72 56, 58 44, 67 28 C 73 18, 62 10, 66 2"
            stroke="rgba(255, 237, 213, 0.65)"
            strokeWidth="2.8"
          />
          <path
            className="steam-wisp steam-wisp--3"
            d="M 58 74 C 54 62, 65 52, 57 38 C 52 30, 61 20, 56 12"
            stroke="rgba(226, 232, 240, 0.58)"
            strokeWidth="2.2"
          />
        </g>

        {/* Grounded desk shadow */}
        <ellipse
          cx="62"
          cy="183"
          rx="36"
          ry="9.5"
          fill="#040508"
          opacity="0.72"
          filter="url(#mugShadowBlur)"
        />

        {/* Tapered white mug body */}
        <path
          d="M 24 98 L 31 176 C 32 184, 90 184, 91 176 L 98 98 Z"
          fill="url(#mugBodyGrad)"
          stroke="#0c0e13"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Brushed stainless steel rim band */}
        <path
          d="M 23 90 L 24 101 C 46 107, 76 107, 98 101 L 99 90 C 76 96, 46 96, 23 90 Z"
          fill="url(#mugSteelGrad)"
          stroke="#0c0e13"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Red press-fit lid collar */}
        <path
          d="M 21 79 L 22.5 91 C 45 97.5, 77 97.5, 99.5 91 L 101 79 Z"
          fill="url(#mugLidGrad)"
          stroke="#0c0e13"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Red lid top ellipse with recessed sipper rim */}
        <ellipse
          cx="61"
          cy="79"
          rx="40"
          ry="11"
          fill="url(#mugLidTopGrad)"
          stroke="#0c0e13"
          strokeWidth="2"
        />
        <ellipse
          cx="61"
          cy="79.5"
          rx="33"
          ry="7.5"
          fill="#781b25"
          stroke="rgba(255, 210, 215, 0.25)"
          strokeWidth="1"
        />
        {/* Sipping opening notch */}
        <ellipse cx="61" cy="75.5" rx="6.5" ry="2.2" fill="#2b0a0e" />

        {/* Subtle warm left highlight on white mug body */}
        <path
          d="M 32 108 L 37 171"
          stroke="rgba(255, 255, 255, 0.56)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Playful minimalist coffee-bean mascot emblem (faithful tribute to IMG_3005.jpeg) */}
        <g transform="translate(61, 141)" opacity="0.88">
          {/* Coffee bean body */}
          <ellipse
            cx="0"
            cy="0"
            rx="10"
            ry="13.5"
            fill="#5d3826"
            stroke="#2a1911"
            strokeWidth="1.6"
          />
          {/* Bean center crease */}
          <path
            d="M -1 -11 C 2 -4, -2 4, 1 11"
            fill="none"
            stroke="#2a1911"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Cute stick arms & legs */}
          <path
            d="M -10 -1 L -16 -5 M 10 -1 L 16 -5 M -4 13 L -7 21 L -11 21 M 4 13 L 7 21 L 11 21"
            fill="none"
            stroke="#2a1911"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}

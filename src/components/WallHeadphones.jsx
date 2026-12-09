export function WallHeadphones() {
  return (
    <div
      className="headphones-layer"
      id="wall-headphones"
      aria-label="Over-ear headphones hanging on the wall"
    >
      <svg className="headphones-svg" viewBox="0 0 236 222" role="img">
        <defs>
          <linearGradient id="hpBandGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#313643" />
            <stop offset="35%" stopColor="#1b1f27" />
            <stop offset="100%" stopColor="#11141a" />
          </linearGradient>

          <linearGradient id="hpCupGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2c313d" />
            <stop offset="45%" stopColor="#191c24" />
            <stop offset="100%" stopColor="#0f1117" />
          </linearGradient>

          <linearGradient id="hpCushionGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#101218" />
            <stop offset="50%" stopColor="#232833" />
            <stop offset="100%" stopColor="#0d0f14" />
          </linearGradient>

          <linearGradient id="hpMetalGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3a404f" />
            <stop offset="50%" stopColor="#656f84" />
            <stop offset="100%" stopColor="#262b36" />
          </linearGradient>

          <filter id="hpShadowBlur" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="5.5" />
          </filter>
        </defs>

        {/* White adhesive wall hook */}
        <g>
          <ellipse cx="121" cy="24" rx="11" ry="13" fill="#080a0f" opacity="0.4" />
          <rect
            x="109"
            y="8"
            width="18"
            height="24"
            rx="6"
            fill="#d9dde4"
            stroke="#0e1117"
            strokeWidth="1.8"
          />
          <path
            d="M 118 22 C 118 32, 123 32, 123 25"
            fill="none"
            stroke="#b6bcc8"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>

        {/* Soft diffused cast shadow on the wall (sways subtly with headphones) */}
        <g className="headphones-shadow-group" filter="url(#hpShadowBlur)" opacity="0.52">
          <path
            d="M 52 146 C 42 74, 68 24, 118 24 C 168 24, 194 74, 184 146"
            fill="none"
            stroke="#05070b"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <ellipse cx="64" cy="166" rx="34" ry="37" transform="rotate(-14 64 166)" fill="#05070b" />
          <ellipse cx="172" cy="166" rx="34" ry="37" transform="rotate(14 172 166)" fill="#05070b" />
        </g>

        {/* Swinging headphone assembly pivoted at the wall hook */}
        <g className="headphones-sway-group">
          {/* Inner headband padding */}
          <path
            d="M 54 114 C 52 54, 78 27, 118 27 C 158 27, 184 54, 182 114"
            fill="none"
            stroke="#13161d"
            strokeWidth="17"
            strokeLinecap="round"
          />
          {/* Outer arched headband shell */}
          <path
            d="M 48 118 C 44 50, 74 20, 118 20 C 162 20, 192 50, 188 118"
            fill="none"
            stroke="url(#hpBandGrad)"
            strokeWidth="15"
            strokeLinecap="round"
          />
          {/* Clean dark ink contour on headband */}
          <path
            d="M 48 118 C 44 50, 74 20, 118 20 C 162 20, 192 50, 188 118"
            fill="none"
            stroke="#090b10"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Warm overhead lamp specular highlight along top arc */}
          <path
            className="headphones-rim-pulse"
            d="M 74 36 C 92 24, 144 24, 162 36"
            fill="none"
            stroke="rgba(255, 224, 180, 0.42)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Left metallic extension slider & yoke */}
          <rect
            x="44"
            y="114"
            width="10"
            height="19"
            rx="3"
            fill="url(#hpMetalGrad)"
            stroke="#0a0c11"
            strokeWidth="1.8"
          />
          <path
            d="M 49 132 C 47 146, 52 156, 62 162"
            fill="none"
            stroke="#1d212b"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 49 132 C 47 146, 52 156, 62 162"
            fill="none"
            stroke="#090b10"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Right metallic extension slider & yoke */}
          <rect
            x="182"
            y="114"
            width="10"
            height="19"
            rx="3"
            fill="url(#hpMetalGrad)"
            stroke="#0a0c11"
            strokeWidth="1.8"
          />
          <path
            d="M 187 132 C 189 146, 184 156, 174 162"
            fill="none"
            stroke="#1d212b"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 187 132 C 189 146, 184 156, 174 162"
            fill="none"
            stroke="#090b10"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Left earcup & leatherette cushion */}
          <g transform="translate(64, 166) rotate(-14)">
            {/* Plush inner ear pad */}
            <ellipse
              cx="12"
              cy="2"
              rx="22"
              ry="34"
              fill="url(#hpCushionGrad)"
              stroke="#090b10"
              strokeWidth="2"
            />
            {/* Main matte-black outer cup */}
            <ellipse
              cx="-4"
              cy="0"
              rx="28"
              ry="34"
              fill="url(#hpCupGrad)"
              stroke="#080a0f"
              strokeWidth="2.3"
            />
            {/* Recessed ring & subtle brand accent */}
            <ellipse
              cx="-5"
              cy="0"
              rx="20"
              ry="25"
              fill="none"
              stroke="rgba(194, 210, 232, 0.12)"
              strokeWidth="1.4"
            />
            <path
              className="headphones-rim-pulse"
              d="M -22 -16 C -16 -27, -2 -30, 8 -24"
              fill="none"
              stroke="rgba(255, 224, 180, 0.32)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Subtle minimal audio icon glyph (nod to Soundcore cup emblem) */}
            <path
              d="M -8 -5 C -3 -5, -3 0, -7 1 C -3 2, -3 6, -8 6"
              fill="none"
              stroke="rgba(164, 178, 198, 0.28)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>

          {/* Right earcup & leatherette cushion */}
          <g transform="translate(172, 166) rotate(14)">
            {/* Plush inner ear pad */}
            <ellipse
              cx="-12"
              cy="2"
              rx="22"
              ry="34"
              fill="url(#hpCushionGrad)"
              stroke="#090b10"
              strokeWidth="2"
            />
            {/* Main matte-black outer cup */}
            <ellipse
              cx="4"
              cy="0"
              rx="28"
              ry="34"
              fill="url(#hpCupGrad)"
              stroke="#080a0f"
              strokeWidth="2.3"
            />
            {/* Recessed ring */}
            <ellipse
              cx="5"
              cy="0"
              rx="20"
              ry="25"
              fill="none"
              stroke="rgba(194, 210, 232, 0.12)"
              strokeWidth="1.4"
            />
            <path
              className="headphones-rim-pulse"
              d="M -8 -24 C 2 -30, 16 -27, 22 -16"
              fill="none"
              stroke="rgba(255, 224, 180, 0.28)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M 8 -5 C 3 -5, 3 0, 7 1 C 3 2, 3 6, 8 6"
              fill="none"
              stroke="rgba(164, 178, 198, 0.28)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

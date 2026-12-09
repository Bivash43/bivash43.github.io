export function RoomBackdrop() {
  return (
    <svg
      className="room-backdrop-svg"
      viewBox="0 0 1600 900"
      aria-hidden="true"
    >
      <defs>
        {/* Wall base gradient — warm muted dark plaster */}
        <linearGradient id="wallBaseGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#262a34" />
          <stop offset="58%" stopColor="#1e222b" />
          <stop offset="100%" stopColor="#161920" />
        </linearGradient>

        {/* Warm overhead desk lamp light wash across wall */}
        <radialGradient id="warmLampWash" cx="0.46" cy="0.24" r="0.62">
          <stop offset="0%" stopColor="#f8ca8c" stopOpacity="0.16" />
          <stop offset="42%" stopColor="#e8ae6d" stopOpacity="0.075" />
          <stop offset="100%" stopColor="#1c2028" stopOpacity="0" />
        </radialGradient>

        {/* Subtle warm right-side bounce on wall near sticky notes */}
        <radialGradient id="stickyWallGlow" cx="0.66" cy="0.22" r="0.34">
          <stop offset="0%" stopColor="#ffd89e" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#1d2028" stopOpacity="0" />
        </radialGradient>

        {/* Monitor backlight glow spilled onto wall */}
        <radialGradient id="monitorWallSpill" cx="0.525" cy="0.53" r="0.3">
          <stop offset="0%" stopColor="#5eead4" stopOpacity="0.13" />
          <stop offset="46%" stopColor="#38bdf8" stopOpacity="0.065" />
          <stop offset="100%" stopColor="#161920" stopOpacity="0" />
        </radialGradient>

        {/* Laptop backlight spill on left wall */}
        <radialGradient id="laptopWallSpill" cx="0.2" cy="0.54" r="0.22">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#161920" stopOpacity="0" />
        </radialGradient>

        {/* Desk tabletop gradient */}
        <linearGradient id="deskSurfaceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1d24" />
          <stop offset="22%" stopColor="#14171d" />
          <stop offset="100%" stopColor="#0f1117" />
        </linearGradient>

        {/* Oversized dark desk mat gradient */}
        <linearGradient id="deskMatGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#161921" />
          <stop offset="45%" stopColor="#12141b" />
          <stop offset="100%" stopColor="#0e1016" />
        </linearGradient>

        {/* Subtle screen light reflection pooling on desk mat */}
        <radialGradient id="matScreenBounce" cx="0.52" cy="0.3" r="0.45">
          <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.075" />
          <stop offset="48%" stopColor="#60a5fa" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#101218" stopOpacity="0" />
        </radialGradient>

        {/* Warm wood front desk edge */}
        <linearGradient id="deskWoodEdge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5b4534" />
          <stop offset="32%" stopColor="#3e2d21" />
          <stop offset="100%" stopColor="#221811" />
        </linearGradient>

        {/* Ribbed glass gradient */}
        <linearGradient id="glassBodyGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b8c7d9" stopOpacity="0.24" />
          <stop offset="28%" stopColor="#dce7f4" stopOpacity="0.08" />
          <stop offset="68%" stopColor="#94a3b8" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.22" />
        </linearGradient>

        {/* Subtle paper/plaster grain texture */}
        <filter id="wallGrain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="2"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            type="saturate"
            values="0"
            in="noise"
            result="monoNoise"
          />
          <feComponentTransfer in="monoNoise" result="softNoise">
            <feFuncA type="linear" slope="0.032" />
          </feComponentTransfer>
        </filter>
      </defs>

      {/* Extended seamless wall backdrop (overflows past 1600x900 for any viewport ratio) */}
      <rect x="-800" y="-450" width="3200" height="1072" fill="url(#wallBaseGrad)" />
      <rect x="-400" y="-200" width="2400" height="822" fill="url(#warmLampWash)" />
      <rect x="0" y="0" width="1600" height="622" fill="url(#stickyWallGlow)" />
      <rect x="0" y="0" width="1600" height="622" fill="url(#monitorWallSpill)" />
      <rect x="0" y="0" width="1600" height="622" fill="url(#laptopWallSpill)" />

      {/* Subtle plaster grain across wall */}
      <rect
        x="-800"
        y="-450"
        width="3200"
        height="1072"
        filter="url(#wallGrain)"
        opacity="0.9"
      />

      {/* Soft horizon wall-to-desk shadow crease */}
      <line
        x1="-800"
        y1="622"
        x2="2400"
        y2="622"
        stroke="#0a0c10"
        strokeWidth="3"
      />

      {/* Extended seamless desk surface */}
      <rect x="-800" y="622" width="3200" height="680" fill="url(#deskSurfaceGrad)" />

      {/* Warm desk top subtle edge catchlight along back wall */}
      <line
        x1="-800"
        y1="624"
        x2="2400"
        y2="624"
        stroke="rgba(255, 224, 182, 0.06)"
        strokeWidth="1.5"
      />

      {/* Oversized dark desk mat (perspective trapezoid matching IMG_3005.jpeg) */}
      <path
        d="M 122 642 L 1284 642 L 1384 854 L 68 854 Z"
        fill="url(#deskMatGrad)"
        stroke="#080a0e"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Soft screen reflection bouncing on desk mat */}
      <path
        d="M 122 642 L 1284 642 L 1384 854 L 68 854 Z"
        fill="url(#matScreenBounce)"
      />
      {/* Fine stitched edge along the desk mat */}
      <path
        d="M 130 649 L 1276 649 L 1372 847 L 80 847 Z"
        fill="none"
        stroke="rgba(203, 213, 225, 0.09)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        strokeLinejoin="round"
      />

      {/* Front wooden desk trim lip (extends wide for clean framing) */}
      <rect
        x="-800"
        y="856"
        width="3200"
        height="16"
        fill="url(#deskWoodEdge)"
      />
      <line
        x1="-800"
        y1="856"
        x2="2400"
        y2="856"
        stroke="rgba(255, 218, 175, 0.14)"
        strokeWidth="1.2"
      />
      <rect x="-800" y="872" width="3200" height="430" fill="#090b0f" />

      {/* Subtle desk cables behind laptop & monitor (faithful organic studio detail) */}
      <g fill="none" strokeLinecap="round">
        {/* White USB-C cable looping from laptop right port toward monitor */}
        <path
          d="M 556 622 C 588 618, 616 642, 636 668 C 652 690, 688 676, 704 650 C 722 622, 742 620, 766 630"
          stroke="#0a0c11"
          strokeWidth="6"
          opacity="0.5"
        />
        <path
          d="M 556 620 C 588 616, 616 640, 636 666 C 652 688, 688 674, 704 648 C 722 620, 742 618, 766 628"
          stroke="#cfd5de"
          strokeWidth="2.8"
          opacity="0.72"
        />
        {/* Coiled dark keyboard aviator cable tucked right of monitor stand */}
        <path
          d="M 946 624 C 964 642, 986 650, 1004 662 C 1020 674, 1028 690, 1018 702"
          stroke="#2c313d"
          strokeWidth="6.5"
          strokeDasharray="2 4.5"
          opacity="0.88"
        />
        <path
          d="M 946 624 C 964 642, 986 650, 1004 662 C 1020 674, 1028 690, 1018 702"
          stroke="#596275"
          strokeWidth="2"
          strokeDasharray="1.5 5"
          opacity="0.5"
        />
      </g>

      {/* Far-left stylized desk-corner plant leaves peeking naturally behind the glass */}
      <g opacity="0.86">
        <path
          d="M -6 742 C 10 688, 28 632, 48 564 C 46 630, 32 698, 16 752 Z"
          fill="#22332a"
          stroke="#0b110e"
          strokeWidth="1.8"
        />
        <path
          d="M 10 748 C 32 706, 54 668, 76 624 C 66 672, 44 716, 26 756 Z"
          fill="#2b4236"
          stroke="#0b110e"
          strokeWidth="1.8"
        />
        <path
          d="M 2 738 C 16 690, 30 644, 43 594"
          fill="none"
          stroke="rgba(167, 224, 192, 0.18)"
          strokeWidth="1.1"
        />
        <path
          d="M 18 746 C 36 710, 52 678, 68 644"
          fill="none"
          stroke="rgba(167, 224, 192, 0.16)"
          strokeWidth="1.1"
        />
      </g>

      {/* Far-left ribbed smoked glass tumbler (faithful accent from IMG_3005.jpeg) */}
      <g transform="translate(18, 706)">
        {/* Cast shadow */}
        <ellipse cx="52" cy="112" rx="46" ry="11" fill="#06080c" opacity="0.68" />
        {/* Glass body */}
        <path
          d="M 10 14 L 18 104 C 19 112, 85 112, 86 104 L 94 14 Z"
          fill="url(#glassBodyGrad)"
          stroke="#0d1118"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Heavy glass base */}
        <path
          d="M 18 90 C 20 98, 84 98, 86 90 L 86 104 C 85 112, 19 112, 18 104 Z"
          fill="rgba(190, 210, 232, 0.14)"
        />
        {/* Subtle vertical fluting ribs */}
        <g stroke="rgba(226, 238, 250, 0.14)" strokeWidth="1.2">
          <line x1="25" y1="22" x2="29" y2="96" />
          <line x1="39" y1="23" x2="41" y2="98" />
          <line x1="53" y1="24" x2="53" y2="99" />
          <line x1="67" y1="23" x2="65" y2="98" />
          <line x1="80" y1="22" x2="76" y2="96" />
        </g>
        {/* Top glass rim ellipse */}
        <ellipse
          cx="52"
          cy="14"
          rx="42"
          ry="9"
          fill="rgba(218, 232, 246, 0.08)"
          stroke="rgba(226, 238, 250, 0.34)"
          strokeWidth="1.5"
        />
        {/* Subtle glass stirrer resting inside */}
        <line
          x1="54"
          y1="72"
          x2="86"
          y2="14"
          stroke="rgba(226, 236, 245, 0.42)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

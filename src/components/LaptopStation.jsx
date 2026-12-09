export function LaptopStation() {
  return (
    <section
      className="laptop-station"
      id="laptop-station"
      aria-label="Developer laptop displaying system status"
    >
      {/* Illustrated Angled Laptop Base, Keyboard Deck, Trackpad & Cast Shadow */}
      <svg
        className="laptop-base-svg"
        viewBox="0 0 576 438"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="laptopDeckGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#282d38" />
            <stop offset="52%" stopColor="#1b1f28" />
            <stop offset="100%" stopColor="#12151c" />
          </linearGradient>

          <linearGradient id="laptopFrontLip" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#12151c" />
            <stop offset="55%" stopColor="#232833" />
            <stop offset="100%" stopColor="#161922" />
          </linearGradient>

          <linearGradient id="laptopKeyTray" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#12151c" />
            <stop offset="100%" stopColor="#191d27" />
          </linearGradient>

          <linearGradient id="laptopKeySilicone" x1="0" y1="0" x2="1" y2="0.8">
            <stop offset="0%" stopColor="#8f9aa8" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#cbd5e1" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#64748b" stopOpacity="0.28" />
          </linearGradient>

          <filter id="laptopShadowBlur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* Grounded desk shadow beneath angled laptop */}
        <polygon
          points="36,314 434,252 558,342 126,426"
          fill="#05060a"
          opacity="0.72"
          filter="url(#laptopShadowBlur)"
        />

        {/* Lower front thickness lip of laptop chassis */}
        <polygon
          points="32,299 120,411 548,330 546,341 122,423 30,309"
          fill="url(#laptopFrontLip)"
          stroke="#080a0f"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Top angled deck surface */}
        <polygon
          points="32,297 431,238 548,330 120,411"
          fill="url(#laptopDeckGrad)"
          stroke="#090b10"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Subtle warm catchlight along front-left bevel */}
        <line
          x1="122"
          y1="409"
          x2="544"
          y2="329"
          stroke="rgba(255, 226, 186, 0.16)"
          strokeWidth="1.2"
        />

        {/* Hinge barrel connecting lid and deck */}
        <path
          d="M 42 293 L 424 236"
          stroke="#0c0e14"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M 48 291 L 418 236"
          stroke="#2c3240"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Recessed chiclet keyboard well (with subtle translucent matte keyboard cover sheen like IMG_3005.jpeg) */}
        <polygon
          points="70,301 414,249 485,305 129,370"
          fill="url(#laptopKeyTray)"
          stroke="#0d1017"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Subtle keyboard cover / keycap perspective grid */}
        <polygon
          points="74,302 411,252 480,304 132,367"
          fill="url(#laptopKeySilicone)"
          stroke="rgba(226, 236, 248, 0.14)"
          strokeWidth="1"
        />

        {/* Horizontal key rows in perspective */}
        <g stroke="rgba(12, 15, 22, 0.55)" strokeWidth="1.2">
          <line x1="85" y1="313" x2="424" y2="261" />
          <line x1="96" y1="325" x2="437" y2="271" />
          <line x1="108" y1="338" x2="452" y2="282" />
          <line x1="120" y1="351" x2="466" y2="293" />
        </g>

        {/* Vertical key dividers in perspective */}
        <g stroke="rgba(12, 15, 22, 0.44)" strokeWidth="1">
          <line x1="104" y1="298" x2="162" y2="361" />
          <line x1="138" y1="292" x2="196" y2="354" />
          <line x1="171" y1="287" x2="229" y2="348" />
          <line x1="205" y1="282" x2="262" y2="342" />
          <line x1="238" y1="277" x2="296" y2="335" />
          <line x1="272" y1="272" x2="329" y2="329" />
          <line x1="305" y1="267" x2="362" y2="323" />
          <line x1="338" y1="262" x2="395" y2="316" />
          <line x1="371" y1="257" x2="428" y2="310" />
          <line x1="400" y1="253" x2="457" y2="305" />
        </g>

        {/* Wide recessed dark trackpad */}
        <polygon
          points="244,352 384,327 422,356 276,384"
          fill="#131720"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Subtle palm-rest hardware badges (authentic nod to IMG_3005.jpeg) */}
        <g opacity="0.72">
          <polygon
            points="135,382 154,378 164,387 144,391"
            fill="#d97742"
            stroke="#0e1117"
            strokeWidth="0.9"
          />
          <polygon
            points="161,376 181,372 191,381 171,385"
            fill="#56b376"
            stroke="#0e1117"
            strokeWidth="0.9"
          />
        </g>
      </svg>

      {/* Angled Laptop Lid + Live Dark-Mode IDE Panel (system_status.json) */}
      <div className="laptop-lid-wrapper">
        <div className="laptop-lid">
          <span className="laptop-webcam" aria-hidden="true" />

          <div className="laptop-screen">
            <div className="ide-topbar ide-topbar--compact">
              <div className="ide-window-dots" aria-hidden="true">
                <span className="ide-dot ide-dot--close" />
                <span className="ide-dot ide-dot--min" />
                <span className="ide-dot ide-dot--max" />
              </div>
              <div className="ide-tabs">
                <span className="ide-tab ide-tab--active">
                  <span className="ide-tab__icon ide-tab__icon--json">{'{}'}</span>
                  system_status.json
                </span>
              </div>
              <span className="ide-topbar__path">~/desk</span>
            </div>

            <div className="laptop-json-body">
              <div className="json-card">
                <pre className="json-code">
                  <span className="json-brace">{'{'}</span>
                  {'\n  '}
                  <span className="json-key">&quot;status&quot;</span>:{' '}
                  <span className="json-live-dot" aria-hidden="true" />
                  <span className="json-str">&quot;online • building&quot;</span>,
                  {'\n  '}
                  <span className="json-key">&quot;program&quot;</span>:{' '}
                  <span className="json-str">&quot;MRes AI Research&quot;</span>,
                  {'\n  '}
                  <span className="json-key">&quot;active_build&quot;</span>:{' '}
                  <span className="json-str">&quot;Agentic AI Assistant&quot;</span>,
                  {'\n  '}
                  <span className="json-key">&quot;stack&quot;</span>:{' '}
                  <span className="json-amber">[&quot;Python&quot;, &quot;LLM Agents&quot;, &quot;Systems&quot;]</span>,
                  {'\n  '}
                  <span className="json-key">&quot;target_roles&quot;</span>:{' '}
                  <span className="json-str">&quot;2027 SWE / AI&quot;</span>
                  {'\n'}
                  <span className="json-brace">{'}'}</span>
                </pre>
              </div>
            </div>

            <footer className="ide-statusbar ide-statusbar--compact">
              <span className="ide-statusbar__primary">
                <span className="ide-statusbar__branch-dot" aria-hidden="true" />
                main* &bull; Python &bull; London, UK
              </span>
              <span className="ide-statusbar__right">JSON</span>
            </footer>
          </div>

          <span className="laptop-chin-mark" aria-hidden="true">
            VICTUS
          </span>
        </div>
      </div>
    </section>
  );
}

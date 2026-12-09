import { useState } from 'react';

export function CoffeeMugOverlay() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`coffee-mug-layer ${
        isHovered ? 'coffee-mug-layer--hovered' : ''
      }`}
      id="coffee-mug"
    >
      {/* Subtle looping rising steam anchored right above the moved red mug lid */}
      <div className="coffee-steam-overlay" id="coffee-mug-steam" aria-hidden="true">
        <svg className="coffee-steam-svg" viewBox="0 0 80 100">
          <defs>
            <filter id="steamSoftBlur" x="-45%" y="-45%" width="190%" height="190%">
              <feGaussianBlur stdDeviation="2.6" />
            </filter>
            <linearGradient id="steamFadeGrad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="rgba(255, 248, 240, 0.04)" />
              <stop offset="28%" stopColor="rgba(248, 245, 240, 0.65)" />
              <stop offset="70%" stopColor="rgba(241, 245, 249, 0.34)" />
              <stop offset="100%" stopColor="rgba(241, 245, 249, 0)" />
            </linearGradient>
          </defs>

          <g filter="url(#steamSoftBlur)">
            <path
              className="steam-wisp steam-wisp--1"
              d="M 34 94 C 25 76, 42 62, 31 44 C 23 30, 36 18, 29 6"
              stroke="url(#steamFadeGrad)"
              strokeWidth="4.2"
            />
            <path
              className="steam-wisp steam-wisp--2"
              d="M 46 92 C 55 74, 39 58, 49 40 C 56 26, 43 16, 48 4"
              stroke="url(#steamFadeGrad)"
              strokeWidth="3.6"
            />
            <path
              className="steam-wisp steam-wisp--3"
              d="M 40 96 C 35 80, 48 66, 39 50 C 33 38, 44 26, 38 14"
              stroke="url(#steamFadeGrad)"
              strokeWidth="3"
            />
          </g>
        </svg>
      </div>

      {/* Soft grounded desk contact shadow beneath repositioned mug */}
      <div className="coffee-mug-shadow" aria-hidden="true" />

      {/* Real photographed mug cutout, 8% smaller and positioned slightly forward */}
      <img
        src="/mug-cutout.png?v=1"
        alt="White travel coffee mug with red lid and coffee-bean mascot"
        className="coffee-mug-img"
        draggable="false"
      />

      {/* Tight silhouette hit area matching red lid & tapered mug body */}
      <svg
        className="prop-hit-svg"
        viewBox="0 0 151 205"
        aria-hidden="false"
        role="img"
        aria-label="Coffee mug"
      >
        <path
          className="prop-hit-shape"
          d="M 14 40
             C 18 14, 132 16, 139 44
             L 137 64
             L 120 174
             C 112 194, 38 194, 22 168
             L 13 54 Z"
          tabIndex={0}
          role="button"
          aria-label="Coffee mug"
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
        />
      </svg>
    </div>
  );
}

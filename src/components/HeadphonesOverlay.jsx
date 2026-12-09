import { useState } from 'react';

export function HeadphonesOverlay() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`wall-headphones-layer ${
        isHovered ? 'wall-headphones-layer--hovered' : ''
      }`}
      id="wall-headphones"
    >
      {/* Rebuilt 4x supersampled real headphones cutout with complete smooth earcups */}
      <img
        src="/headphones-cutout.png?v=2"
        alt="Over-ear studio headphones hanging on the wall"
        className="wall-headphones-img"
        draggable="false"
      />

      {/* Exact silhouette hit area so only hovering the headphones triggers glow */}
      <svg
        className="prop-hit-svg"
        viewBox="0 0 263 304"
        aria-hidden="false"
        role="img"
        aria-label="Studio headphones"
      >
        <path
          className="prop-hit-shape"
          d="M 131 14
             C 66 14, 34 62, 34 128
             L 40 162
             C 18 176, 12 204, 18 238
             C 24 274, 52 292, 86 290
             C 116 288, 132 264, 126 226
             C 120 192, 98 172, 72 166
             L 66 130
             C 66 76, 94 46, 131 46
             C 168 46, 198 76, 198 130
             L 192 168
             C 164 174, 144 196, 140 232
             C 136 268, 158 292, 192 292
             C 226 292, 248 272, 250 236
             C 252 202, 240 176, 220 164
             L 226 128
             C 226 62, 194 14, 131 14 Z"
          tabIndex={0}
          role="button"
          aria-label="Studio headphones"
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
        />
      </svg>
    </div>
  );
}

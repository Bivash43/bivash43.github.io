import { useState } from 'react';

export function GuitarOverlay() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`guitar-prop-layer ${
        isHovered ? 'guitar-prop-layer--hovered' : ''
      }`}
      id="prs-guitar-hotspot"
    >
      {/* Supersampled, desk-occluded real PRS guitar rim-light glow layer */}
      <img
        src="/guitar-glow.png?v=2"
        alt=""
        aria-hidden="true"
        className="guitar-glow-img"
        draggable="false"
      />

      {/* Tight silhouette hit area matching headstock, tuners, straight neck, and lower body */}
      <svg
        className="prop-hit-svg"
        viewBox="0 0 364 1008"
        aria-hidden="false"
        role="img"
        aria-label="PRS Electric Guitar"
      >
        <polygon
          className="prop-hit-shape"
          points="102,32 198,48 268,188 248,252 278,865 362,908 364,1008 202,1008 196,705 180,252 108,205 64,175 64,74"
          tabIndex={0}
          role="button"
          aria-label="PRS Electric Guitar"
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
        />
      </svg>
    </div>
  );
}

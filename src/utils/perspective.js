/**
 * Computes a CSS `matrix3d(...)` projective transform mapping a flat rectangle
 * of size (width x height) at origin (0, 0) onto an arbitrary destination quad
 * [topLeft, topRight, bottomRight, bottomLeft] in stage coordinates.
 */
function solveLinearSystem(matrix, vector) {
  const n = vector.length;
  const a = matrix.map((row, idx) => [...row, vector[idx]]);

  for (let col = 0; col < n; col += 1) {
    let pivotRow = col;
    for (let row = col + 1; row < n; row += 1) {
      if (Math.abs(a[row][col]) > Math.abs(a[pivotRow][col])) {
        pivotRow = row;
      }
    }

    if (pivotRow !== col) {
      const temp = a[col];
      a[col] = a[pivotRow];
      a[pivotRow] = temp;
    }

    const pivot = a[col][col];
    for (let j = col; j <= n; j += 1) {
      a[col][j] /= pivot;
    }

    for (let row = 0; row < n; row += 1) {
      if (row === col) continue;
      const factor = a[row][col];
      for (let j = col; j <= n; j += 1) {
        a[row][j] -= factor * a[col][j];
      }
    }
  }

  return a.map((row) => row[n]);
}

export function computeQuadMatrix3d(width, height, quad) {
  const src = [
    [0, 0],
    [width, 0],
    [width, height],
    [0, height],
  ];

  const matrix = [];
  const rhs = [];

  for (let i = 0; i < 4; i += 1) {
    const [sx, sy] = src[i];
    const [dx, dy] = quad[i];

    matrix.push([sx, sy, 1, 0, 0, 0, -dx * sx, -dx * sy]);
    rhs.push(dx);

    matrix.push([0, 0, 0, sx, sy, 1, -dy * sx, -dy * sy]);
    rhs.push(dy);
  }

  const [h0, h1, h2, h3, h4, h5, h6, h7] = solveLinearSystem(matrix, rhs);

  // CSS matrix3d uses column-major order for the 4x4 projective matrix
  const values = [
    h0, h3, 0, h6,
    h1, h4, 0, h7,
    0, 0, 1, 0,
    h2, h5, 0, 1,
  ].map((v) => Number(v.toFixed(8)));

  return `matrix3d(${values.join(', ')})`;
}

/**
 * Computes a centered, flat destination quad inside the currently visible
 * portion of the 1024x768 stage so a hovered screen smoothly expands to fill
 * the middle of the user's viewport without clipping on any aspect ratio.
 */
export function computeCenteredScreenQuad(
  virtualWidth,
  virtualHeight,
  viewportMetrics,
  maxWidthRatio = 0.78,
  maxHeightRatio = 0.8
) {
  const { visibleWidth, visibleHeight, centerX, centerY } = viewportMetrics;
  const aspect = virtualWidth / virtualHeight;

  let targetW = visibleWidth * maxWidthRatio;
  let targetH = targetW / aspect;

  const maxH = visibleHeight * maxHeightRatio;
  if (targetH > maxH) {
    targetH = maxH;
    targetW = targetH * aspect;
  }

  const left = centerX - targetW / 2;
  const top = centerY - targetH / 2;

  return [
    [left, top],
    [left + targetW, top],
    [left + targetW, top + targetH],
    [left, top + targetH],
  ];
}

/**
 * Computes a subtly popped version of a perspective desk quad around its
 * centroid so touching a screen gives an immediate, tactile interactable cue
 * without hijacking the viewport.
 */
export function computePoppedQuad(quad, scaleFactor = 1.036, liftY = -3) {
  const cx = quad.reduce((sum, pt) => sum + pt[0], 0) / 4;
  const cy = quad.reduce((sum, pt) => sum + pt[1], 0) / 4;

  return quad.map(([x, y]) => [
    cx + (x - cx) * scaleFactor,
    cy + (y - cy) * scaleFactor + liftY,
  ]);
}

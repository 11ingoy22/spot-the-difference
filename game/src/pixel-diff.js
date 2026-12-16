/**
 * Pixel-exact difference analyzer & hit-mask generator.
 *
 * Eliminates manual hitbox coordinate mismatches completely:
 * At level load, renders the base Original plate once and isolates each difference's
 * actual visible pixel changes on the 840x560 canvas. From the real changed pixels,
 * it builds:
 *   1. An O(1) dilated pixel hit-mask so clicking ANY visible part of a difference
 *      (even long, curved, rotated, or tiny shapes) always registers accurately.
 *   2. Exact visual centroid (cx, cy) and tight marker radii (rx, ry) so the golden
 *      ring wraps the true visual difference with surgical precision.
 */

export const PLATE_W = 840;
export const PLATE_H = 560;
const GRID_STEP = 2; // 420 x 280 hit grid (2px resolution)
const GRID_W = PLATE_W / GRID_STEP;
const GRID_H = PLATE_H / GRID_STEP;

export function buildScenePlatesAndHitMasks(scene) {
  const origCanvas = document.createElement('canvas');
  origCanvas.width = PLATE_W;
  origCanvas.height = PLATE_H;
  const origCtx = origCanvas.getContext('2d', { willReadFrequently: true });

  const twinCanvas = document.createElement('canvas');
  twinCanvas.width = PLATE_W;
  twinCanvas.height = PLATE_H;
  const twinCtx = twinCanvas.getContext('2d', { willReadFrequently: true });

  const probeCanvas = document.createElement('canvas');
  probeCanvas.width = PLATE_W;
  probeCanvas.height = PLATE_H;
  const probeCtx = probeCanvas.getContext('2d', { willReadFrequently: true });

  // 1. Render base Original plate (no differences enabled)
  const emptySet = new Set();
  scene.render(origCtx, emptySet);
  const origData = origCtx.getImageData(0, 0, PLATE_W, PLATE_H).data;

  // 2. Render full Twin plate (all active differences enabled)
  const allIds = new Set(scene.differences.map((d) => d.id));
  scene.render(twinCtx, allIds);

  // Per-difference pixel masks & computed visual bounds
  // Grid stores bitmask of matching diff indices (up to 16 diffs per scene using Uint16Array)
  const hitGrid = new Uint16Array(GRID_W * GRID_H);
  const resolvedDiffs = [];

  scene.differences.forEach((diff, idx) => {
    const singleSet = new Set([diff.id]);
    probeCtx.clearRect(0, 0, PLATE_W, PLATE_H);
    scene.render(probeCtx, singleSet);
    const probeData = probeCtx.getImageData(0, 0, PLATE_W, PLATE_H).data;

    // Optional search ROI if hint anchor provided, otherwise full canvas
    let minX = PLATE_W;
    let minY = PLATE_H;
    let maxX = 0;
    let maxY = 0;
    let sumX = 0;
    let sumY = 0;
    let weightSum = 0;

    const changedCells = [];

    for (let gy = 0; gy < GRID_H; gy++) {
      const py = gy * GRID_STEP;
      for (let gx = 0; gx < GRID_W; gx++) {
        const px = gx * GRID_STEP;
        // Sample 2x2 block max color delta
        let maxDelta = 0;
        for (let oy = 0; oy < GRID_STEP; oy++) {
          const rowBase = ((py + oy) * PLATE_W + px) * 4;
          for (let ox = 0; ox < GRID_STEP; ox++) {
            const o = rowBase + ox * 4;
            const dr = Math.abs(origData[o] - probeData[o]);
            const dg = Math.abs(origData[o + 1] - probeData[o + 1]);
            const db = Math.abs(origData[o + 2] - probeData[o + 2]);
            const delta = dr + dg + db;
            if (delta > maxDelta) maxDelta = delta;
          }
        }

        if (maxDelta >= 22) {
          changedCells.push([gx, gy]);
          if (px < minX) minX = px;
          if (py < minY) minY = py;
          if (px + GRID_STEP > maxX) maxX = px + GRID_STEP;
          if (py + GRID_STEP > maxY) maxY = py + GRID_STEP;
          const w = Math.min(255, maxDelta);
          sumX += (px + 1) * w;
          sumY += (py + 1) * w;
          weightSum += w;
        }
      }
    }

    const bit = 1 << idx;
    // Dilate changed cells by 5 grid units (10px comfortable click halo around exact pixel contour)
    const dilateR = 5;
    for (const [cx, cy] of changedCells) {
      const y0 = Math.max(0, cy - dilateR);
      const y1 = Math.min(GRID_H - 1, cy + dilateR);
      const x0 = Math.max(0, cx - dilateR);
      const x1 = Math.min(GRID_W - 1, cx + dilateR);
      for (let y = y0; y <= y1; y++) {
        const dy = y - cy;
        const rowOffset = y * GRID_W;
        for (let x = x0; x <= x1; x++) {
          const dx = x - cx;
          if (dx * dx + dy * dy <= dilateR * dilateR) {
            hitGrid[rowOffset + x] |= bit;
          }
        }
      }
    }

    let cx = diff.x ?? PLATE_W / 2;
    let cy = diff.y ?? PLATE_H / 2;
    let rx = 20;
    let ry = 20;

    if (weightSum > 0) {
      // Use bounding-box center blended with weighted centroid for balanced ring framing
      const boxCx = (minX + maxX) / 2;
      const boxCy = (minY + maxY) / 2;
      const massCx = sumX / weightSum;
      const massCy = sumY / weightSum;
      cx = boxCx * 0.6 + massCx * 0.4;
      cy = boxCy * 0.6 + massCy * 0.4;

      const halfW = (maxX - minX) / 2;
      const halfH = (maxY - minY) / 2;
      rx = Math.max(15, Math.min(48, halfW + 9));
      ry = Math.max(15, Math.min(48, halfH + 9));

      // Keep ring nearly circular unless the difference is distinctly elongated
      const ratio = Math.max(rx, ry) / Math.min(rx, ry);
      if (ratio < 1.38) {
        const avg = Math.max(rx, ry);
        rx = avg;
        ry = avg;
      }
    } else if (diff.r) {
      rx = diff.r;
      ry = diff.r;
    }

    resolvedDiffs.push({
      ...diff,
      index: idx,
      bit,
      cx,
      cy,
      rx,
      ry,
      r: Math.max(rx, ry),
      minX: weightSum > 0 ? minX : cx - rx,
      minY: weightSum > 0 ? minY : cy - ry,
      maxX: weightSum > 0 ? maxX : cx + rx,
      maxY: weightSum > 0 ? maxY : cy + ry,
    });
  });

  return {
    origCanvas,
    twinCanvas,
    hitGrid,
    resolvedDiffs,
  };
}

/**
 * Tests a click at logical canvas coordinates (x, y) against all unfound differences.
 * First checks the exact dilated pixel hit-mask, then checks tight centroid fallback
 * for micro-details (< 8px) so tiny details remain fair to click.
 */
export function hitTestDifferences(x, y, resolvedDiffs, foundIds, hitGrid) {
  const gx = Math.max(0, Math.min(GRID_W - 1, Math.floor(x / GRID_STEP)));
  const gy = Math.max(0, Math.min(GRID_H - 1, Math.floor(y / GRID_STEP)));
  const mask = hitGrid[gy * GRID_W + gx];

  const candidates = [];
  for (const d of resolvedDiffs) {
    if (foundIds.has(d.id)) continue;
    if ((mask & d.bit) !== 0) {
      candidates.push(d);
    }
  }

  if (candidates.length === 1) return candidates[0];
  if (candidates.length > 1) {
    // Pick candidate whose visual center is closest to the click
    return candidates.reduce((best, cur) =>
      Math.hypot(x - cur.cx, y - cur.cy) < Math.hypot(x - best.cx, y - best.cy) ? cur : best
    );
  }

  // Fallback for ultra-fine micro-differences (e.g., 3px rivet or star): 14px forgiveness around true centroid
  let fallback = null;
  let bestDist = Infinity;
  for (const d of resolvedDiffs) {
    if (foundIds.has(d.id)) continue;
    const dist = Math.hypot(x - d.cx, y - d.cy);
    const minForgiveness = Math.min(16, Math.max(13, Math.min(d.rx, d.ry) * 0.85));
    if (dist <= minForgiveness && dist < bestDist) {
      fallback = d;
      bestDist = dist;
    }
  }
  return fallback;
}

export function isClickInsideFoundDifference(x, y, resolvedDiffs, foundIds, hitGrid) {
  const gx = Math.max(0, Math.min(GRID_W - 1, Math.floor(x / GRID_STEP)));
  const gy = Math.max(0, Math.min(GRID_H - 1, Math.floor(y / GRID_STEP)));
  const mask = hitGrid[gy * GRID_W + gx];

  for (const d of resolvedDiffs) {
    if (!foundIds.has(d.id)) continue;
    if ((mask & d.bit) !== 0) return true;
    const nx = (x - d.cx) / (d.rx + 4);
    const ny = (y - d.cy) / (d.ry + 4);
    if (nx * nx + ny * ny <= 1) return true;
  }
  return false;
}

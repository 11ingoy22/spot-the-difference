/**
 * High-density realistic procedural illustration & shading toolkit.
 * Deterministic PRNG, value noise, textured masonry, brick walls, foliage clusters,
 * architectural windows, shingled roofs, realistic reflections, books, gears, and lighting.
 */

export function createRng(seed = 123456789) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash2d(ix, iy, seed = 42) {
  let h = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function noise2d(x, y, seed = 42) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2d(ix, iy, seed);
  const b = hash2d(ix + 1, iy, seed);
  const c = hash2d(ix, iy + 1, seed);
  const d = hash2d(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

export function fbm2d(x, y, octaves = 4, seed = 42) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * noise2d(x * freq, y * freq, seed + i * 31);
    freq *= 2.03;
    amp *= 0.5;
  }
  return val;
}

export function fillLinearRect(ctx, x, y, w, h, stops, vertical = true) {
  const grad = vertical
    ? ctx.createLinearGradient(x, y, x, y + h)
    : ctx.createLinearGradient(x, y, x + w, y);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
}

export function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function drawRadialGlow(ctx, x, y, innerR, outerR, innerColor, outerColor = 'rgba(255,220,140,0)') {
  const grad = ctx.createRadialGradient(x, y, innerR, x, y, outerR);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, outerR, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSoftShadow(ctx, cx, cy, rx, ry, alpha = 0.3) {
  ctx.save();
  const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, Math.max(rx, ry));
  grad.addColorStop(0, `rgba(8, 6, 5, ${alpha})`);
  grad.addColorStop(1, 'rgba(8, 6, 5, 0)');
  ctx.fillStyle = grad;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry));
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(rx, ry), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

/**
 * Draws realistic weathered brick masonry inside a rectangle.
 */
export function drawBrickWall(ctx, x, y, w, h, opts = {}) {
  const {
    brickW = 26,
    brickH = 11,
    mortar = '#2c2522',
    palette = ['#7d3f32', '#6c352a', '#8b4939', '#5e2e24', '#753c30'],
    seed = 101,
    weathered = 0.25,
  } = opts;

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.fillStyle = mortar;
  ctx.fillRect(x, y, w, h);

  const rows = Math.ceil(h / brickH) + 1;
  const cols = Math.ceil(w / brickW) + 2;
  for (let r = 0; r < rows; r++) {
    const by = y + r * brickH;
    const offset = (r % 2) * (brickW * 0.5);
    for (let c = -1; c < cols; c++) {
      const bx = x + c * brickW + offset;
      const hVal = hash2d(c, r, seed);
      ctx.fillStyle = palette[Math.floor(hVal * palette.length)];
      ctx.fillRect(bx + 1, by + 1, brickW - 1.6, brickH - 1.6);

      // Subtle top highlight & bottom shade on each brick
      ctx.fillStyle = 'rgba(255,245,230,0.08)';
      ctx.fillRect(bx + 1, by + 1, brickW - 1.6, 1.5);
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      ctx.fillRect(bx + 1, by + brickH - 2.2, brickW - 1.6, 1.5);

      if (hVal < weathered * 0.35) {
        ctx.fillStyle = 'rgba(30,22,18,0.28)';
        ctx.fillRect(bx + 3, by + 3, brickW * 0.5, brickH * 0.45);
      }
    }
  }
  ctx.restore();
}

/**
 * Draws realistic cobblestone / slate paving in perspective rows.
 */
export function drawCobblestones(ctx, x, y, w, h, opts = {}) {
  const {
    rows = 11,
    baseColor = '#252834',
    stonePalette = ['#393e4f', '#2f3444', '#464d61', '#333847', '#4e556b'],
    wetHighlight = true,
    seed = 303,
  } = opts;

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.fillStyle = baseColor;
  ctx.fillRect(x, y, w, h);

  let curY = y;
  for (let r = 0; r < rows; r++) {
    const t = r / rows;
    const rowH = (h / rows) * (0.55 + t * 0.92);
    const stoneW = 16 + t * 24;
    const cols = Math.ceil(w / stoneW) + 2;
    const shift = (r % 2) * stoneW * 0.5;

    for (let c = -1; c < cols; c++) {
      const hVal = hash2d(c, r, seed);
      const sx = x + c * stoneW + shift + (hVal - 0.5) * 3;
      const sw = stoneW - 2.2;
      const sh = rowH - 1.8;
      ctx.fillStyle = stonePalette[Math.floor(hVal * stonePalette.length)];
      drawRoundedRect(ctx, sx, curY + 0.8, sw, sh, 3 + t * 3);
      ctx.fill();

      if (wetHighlight && hVal > 0.35) {
        ctx.fillStyle = `rgba(195, 220, 255, ${0.06 + (hVal - 0.35) * 0.14})`;
        ctx.fillRect(sx + 2, curY + 1.4, sw - 4, 1.6);
      }
    }
    curY += rowH;
    if (curY > y + h) break;
  }
  ctx.restore();
}

/**
 * Draws wood planks with knots, grain lines, and bevel seams.
 */
export function drawWoodSurface(ctx, x, y, w, h, opts = {}) {
  const {
    planks = 6,
    vertical = false,
    baseColors = ['#6b482e', '#755034', '#614029', '#7d5638'],
    seed = 505,
  } = opts;

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  if (!vertical) {
    const ph = h / planks;
    for (let i = 0; i < planks; i++) {
      const py = y + i * ph;
      const hv = hash2d(i, 1, seed);
      ctx.fillStyle = baseColors[Math.floor(hv * baseColors.length)];
      ctx.fillRect(x, py, w, ph + 0.5);
      ctx.fillStyle = 'rgba(255,235,205,0.06)';
      ctx.fillRect(x, py, w, 1.5);
      ctx.fillStyle = 'rgba(15,8,4,0.34)';
      ctx.fillRect(x, py + ph - 1.4, w, 1.4);

      // Fine wood grain curves
      ctx.strokeStyle = 'rgba(28, 15, 7, 0.16)';
      ctx.lineWidth = 1;
      for (let g = 0; g < 4; g++) {
        const gy = py + ((g + 0.6) / 4.5) * ph;
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.bezierCurveTo(
          x + w * 0.3,
          gy + (hash2d(i, g, seed) - 0.5) * 7,
          x + w * 0.7,
          gy + (hash2d(g, i, seed) - 0.5) * 7,
          x + w,
          gy
        );
        ctx.stroke();
      }
    }
  } else {
    const pw = w / planks;
    for (let i = 0; i < planks; i++) {
      const px = x + i * pw;
      const hv = hash2d(i, 2, seed);
      ctx.fillStyle = baseColors[Math.floor(hv * baseColors.length)];
      ctx.fillRect(px, y, pw + 0.5, h);
      ctx.fillStyle = 'rgba(15,8,4,0.32)';
      ctx.fillRect(px + pw - 1.3, y, 1.3, h);
    }
  }
  ctx.restore();
}

/**
 * Draws realistic layered cloud banks using soft overlapping puffs.
 */
export function drawCloudBank(ctx, cx, cy, scale, lightColor, shadowColor, seed = 77) {
  const rng = createRng(seed);
  ctx.save();
  for (let pass = 0; pass < 2; pass++) {
    ctx.fillStyle = pass === 0 ? shadowColor : lightColor;
    const dyOffset = pass === 0 ? 5 * scale : 0;
    for (let i = 0; i < 14; i++) {
      const ox = (i - 6.5) * 14 * scale + (rng() - 0.5) * 10 * scale;
      const dist = Math.abs(i - 6.5) / 7;
      const r = (1 - dist * 0.68) * (16 + rng() * 14) * scale;
      const oy = (rng() - 0.5) * 8 * scale + dist * 8 * scale + dyOffset;
      ctx.beginPath();
      ctx.arc(cx + ox, cy + oy, Math.max(4, r), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/**
 * Draws dense lush foliage cluster (trees, bushes, ivy) with shadow depth & lit leaf tips.
 */
export function drawFoliageCluster(ctx, cx, cy, rx, ry, palette, count = 48, seed = 88) {
  const rng = createRng(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const angle = rng() * Math.PI * 2;
    const rad = Math.sqrt(rng());
    const lx = cx + Math.cos(angle) * rx * rad;
    const ly = cy + Math.sin(angle) * ry * rad - t * 4;
    const colorIdx = Math.min(palette.length - 1, Math.floor(t * palette.length));
    ctx.fillStyle = palette[colorIdx];
    const leafR = (5 + rng() * 8) * (1.15 - t * 0.35);
    ctx.beginPath();
    ctx.ellipse(lx, ly, leafR, leafR * 0.72, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draws a multi-pane architectural window with frame, sill, interior glow/curtains, and optional shutters.
 */
export function drawArchitecturalWindow(ctx, x, y, w, h, opts = {}) {
  const {
    frameColor = '#3c2e25',
    glassTop = '#28384d',
    glassBot = '#1a2433',
    lit = false,
    litColor = '#ffcf7d',
    cols = 2,
    rows = 3,
    arched = false,
    shutters = null, // null | { color, leftOpen: true, rightOpen: true }
    flowerBox = null, // null | { potColor, flowerColor }
  } = opts;

  ctx.save();
  // Drop shadow
  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.fillRect(x + 2, y + 3, w, h + 3);

  // Outer casing
  ctx.fillStyle = frameColor;
  if (arched) {
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + w / 2);
    ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillRect(x, y, w, h);
  }

  // Glass area
  const pad = 3.5;
  const gx = x + pad;
  const gy = y + pad;
  const gw = w - pad * 2;
  const gh = h - pad * 2;

  ctx.save();
  if (arched) {
    ctx.beginPath();
    ctx.moveTo(gx, gy + gh);
    ctx.lineTo(gx, gy + gw / 2);
    ctx.arc(gx + gw / 2, gy + gw / 2, gw / 2, Math.PI, 0);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.closePath();
    ctx.clip();
  } else {
    ctx.beginPath();
    ctx.rect(gx, gy, gw, gh);
    ctx.clip();
  }

  if (lit) {
    fillLinearRect(ctx, gx, gy, gw, gh, [
      [0, litColor],
      [1, '#d9823b'],
    ]);
    // Curtain silhouette inside lit window
    ctx.fillStyle = 'rgba(90, 45, 22, 0.28)';
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + gw * 0.35, gy + gh * 0.5, gx + gw * 0.12, gy + gh);
    ctx.lineTo(gx, gy + gh);
    ctx.closePath();
    ctx.fill();
  } else {
    fillLinearRect(ctx, gx, gy, gw, gh, [
      [0, glassTop],
      [1, glassBot],
    ]);
    // Diagonal sky reflection streak
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.moveTo(gx + gw * 0.1, gy);
    ctx.lineTo(gx + gw * 0.45, gy);
    ctx.lineTo(gx, gy + gh * 0.65);
    ctx.lineTo(gx, gy + gh * 0.25);
    ctx.closePath();
    ctx.fill();
  }

  // Mullion grid
  ctx.strokeStyle = frameColor;
  ctx.lineWidth = 2;
  for (let c = 1; c < cols; c++) {
    const mx = gx + (gw * c) / cols;
    ctx.beginPath();
    ctx.moveTo(mx, gy);
    ctx.lineTo(mx, gy + gh);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    const my = gy + (gh * r) / rows;
    ctx.beginPath();
    ctx.moveTo(gx, my);
    ctx.lineTo(gx + gw, my);
    ctx.stroke();
  }
  ctx.restore();

  // Shutters
  if (shutters) {
    const sw = w * 0.46;
    const drawShutterLeaf = (sx, sy, leafW, leafH) => {
      ctx.fillStyle = shutters.color;
      ctx.fillRect(sx, sy, leafW, leafH);
      ctx.strokeStyle = 'rgba(0,0,0,0.32)';
      ctx.lineWidth = 1;
      ctx.strokeRect(sx + 0.5, sy + 0.5, leafW - 1, leafH - 1);
      for (let ly = sy + 4; ly < sy + leafH - 3; ly += 4) {
        ctx.beginPath();
        ctx.moveTo(sx + 2, ly);
        ctx.lineTo(sx + leafW - 2, ly);
        ctx.stroke();
      }
    };
    if (shutters.leftOpen !== false) {
      drawShutterLeaf(x - sw - 1, y + (arched ? w * 0.35 : 0), sw, h - (arched ? w * 0.35 : 0));
    } else {
      drawShutterLeaf(x + 2, y + (arched ? w * 0.35 : 2), w / 2 - 2, h - (arched ? w * 0.35 : 4));
    }
    if (shutters.rightOpen !== false) {
      drawShutterLeaf(x + w + 1, y + (arched ? w * 0.35 : 0), sw, h - (arched ? w * 0.35 : 0));
    } else {
      drawShutterLeaf(x + w / 2, y + (arched ? w * 0.35 : 2), w / 2 - 2, h - (arched ? w * 0.35 : 4));
    }
  }

  // Stone sill
  ctx.fillStyle = '#c8bca6';
  ctx.fillRect(x - 3, y + h - 1, w + 6, 4.5);

  // Flower box
  if (flowerBox) {
    ctx.fillStyle = flowerBox.potColor || '#7d442b';
    ctx.fillRect(x - 1, y + h - 5, w + 2, 7);
    const rng = createRng(Math.round(x * 13 + y * 7));
    for (let i = 0; i < 9; i++) {
      const fx = x + 2 + (i / 8) * (w - 4);
      const fy = y + h - 6 - rng() * 3;
      ctx.fillStyle = i % 2 === 0 ? '#3f6e3a' : '#528749';
      ctx.beginPath();
      ctx.arc(fx, fy + 2, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = flowerBox.flowerColor || '#e35b6d';
      ctx.beginPath();
      ctx.arc(fx + (rng() - 0.5) * 2, fy - 0.5, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawBrassGear(ctx, cx, cy, outerR, innerR, teeth, fill, stroke, rotation = 0, spokes = 4) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.beginPath();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.52;
    const a3 = a0 + step * 0.74;
    ctx.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    ctx.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  if (innerR > 10 && spokes > 0) {
    // Cut-out interior ring + spokes
    ctx.fillStyle = 'rgba(20, 14, 10, 0.52)';
    ctx.beginPath();
    ctx.arc(0, 0, innerR * 0.72, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = fill;
    ctx.lineWidth = Math.max(2, innerR * 0.16);
    for (let s = 0; s < spokes; s++) {
      const sa = (s * Math.PI) / (spokes / 2);
      ctx.beginPath();
      ctx.moveTo(Math.cos(sa) * innerR * 0.72, Math.sin(sa) * innerR * 0.72);
      ctx.lineTo(-Math.cos(sa) * innerR * 0.72, -Math.sin(sa) * innerR * 0.72);
      ctx.stroke();
    }
  }

  ctx.beginPath();
  ctx.arc(0, 0, Math.max(2.5, innerR * 0.25), 0, Math.PI * 2);
  ctx.fillStyle = stroke;
  ctx.fill();
  ctx.restore();
}

export function drawStar(ctx, cx, cy, spikes, outerR, innerR, color) {
  ctx.save();
  ctx.beginPath();
  let rot = -Math.PI / 2;
  const step = Math.PI / spikes;
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

export function drawBottle(ctx, x, y, w, h, glassTint, liquidColor, liquidRatio = 0.65, labelColor = null) {
  ctx.save();
  const neckW = w * 0.38;
  const neckH = h * 0.22;
  // Cork
  ctx.fillStyle = '#8b5e34';
  drawRoundedRect(ctx, x + (w - neckW * 0.8) / 2, y - 4, neckW * 0.8, 6, 1.5);
  ctx.fill();
  // Glass body
  ctx.fillStyle = glassTint;
  drawRoundedRect(ctx, x + (w - neckW) / 2, y, neckW, neckH + 3, 2);
  ctx.fill();
  drawRoundedRect(ctx, x, y + neckH, w, h - neckH, Math.min(6, w * 0.25));
  ctx.fill();
  // Liquid
  if (liquidRatio > 0) {
    const bodyH = h - neckH;
    const liqH = bodyH * liquidRatio;
    ctx.fillStyle = liquidColor;
    drawRoundedRect(ctx, x + 2, y + h - liqH - 1.5, w - 4, liqH, Math.min(4, w * 0.18));
    ctx.fill();
  }
  // Label
  if (labelColor) {
    const ly = y + neckH + (h - neckH) * 0.28;
    const lh = (h - neckH) * 0.34;
    ctx.fillStyle = labelColor;
    ctx.fillRect(x + 3, ly, w - 6, lh);
    ctx.fillStyle = 'rgba(36, 24, 14, 0.45)';
    ctx.fillRect(x + 5, ly + lh * 0.3, w - 10, 1.4);
    ctx.fillRect(x + 5, ly + lh * 0.62, Math.max(4, w - 13), 1.4);
  }
  // Specular rim
  ctx.strokeStyle = 'rgba(255, 250, 240, 0.48)';
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, x, y + neckH, w, h - neckH, Math.min(6, w * 0.25));
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.26)';
  ctx.fillRect(x + 3, y + neckH + 4, Math.max(1.5, w * 0.1), (h - neckH) * 0.55);
  ctx.restore();
}

/**
 * Adds subtle painterly canvas micro-grain and gentle vignette across the entire 840x560 plate.
 */
export function applyAtmosphericFinish(ctx, w, h, vignetteAlpha = 0.24) {
  ctx.save();
  // Subtle film/canvas grain dots
  const rng = createRng(90210);
  for (let i = 0; i < 650; i++) {
    const px = rng() * w;
    const py = rng() * h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,248,232,0.035)' : 'rgba(12,8,6,0.04)';
    ctx.fillRect(px, py, 1.5, 1.5);
  }

  // Edge depth vignette
  const vig = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.36, w / 2, h / 2, Math.max(w, h) * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, `rgba(8, 6, 5, ${vignetteAlpha})`);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

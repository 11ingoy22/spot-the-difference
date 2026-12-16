/**
 * Painterly drawing primitives shared by all Twin Atelier scene plates.
 * Every helper is deterministic and offline with zero external assets.
 */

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
  const radius = Math.min(r, w / 2, h / 2);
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

export function drawWoodPlanks(ctx, x, y, w, h, baseColor, grainColor, plankCount = 5) {
  ctx.save();
  ctx.fillStyle = baseColor;
  ctx.fillRect(x, y, w, h);
  const plankH = h / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const py = y + i * plankH;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, py, w, plankH);
    ctx.strokeStyle = grainColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
    // Subtle wood grain waves
    ctx.strokeStyle = 'rgba(0,0,0,0.07)';
    ctx.beginPath();
    ctx.moveTo(x, py + plankH * 0.45);
    ctx.bezierCurveTo(
      x + w * 0.3,
      py + plankH * 0.28,
      x + w * 0.65,
      py + plankH * 0.62,
      x + w,
      py + plankH * 0.42
    );
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPaperTexture(ctx, width, height, alpha = 0.04) {
  ctx.save();
  ctx.fillStyle = `rgba(255, 246, 224, ${alpha})`;
  for (let i = 0; i < 180; i++) {
    const px = ((i * 97.3) % 1) * width;
    const py = ((i * 53.7) % 1) * height;
    const sz = 1 + (i % 3);
    ctx.fillRect(px, py, sz, sz);
  }
  ctx.strokeStyle = `rgba(24, 16, 10, ${alpha * 1.4})`;
  ctx.lineWidth = 1;
  ctx.strokeRect(4.5, 4.5, width - 9, height - 9);
  ctx.restore();
}

export function drawSoftShadow(ctx, cx, cy, rx, ry, alpha = 0.25) {
  ctx.save();
  ctx.fillStyle = `rgba(14, 9, 6, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBotanicalLeaf(ctx, x, y, length, width, angle, color, veinColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(length * 0.32, -width, length * 0.78, -width * 0.72, length, 0);
  ctx.bezierCurveTo(length * 0.78, width * 0.72, length * 0.32, width, 0, 0);
  ctx.fill();
  ctx.strokeStyle = veinColor;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.lineTo(length * 0.88, 0);
  ctx.stroke();
  ctx.restore();
}

export function drawBrassGear(ctx, cx, cy, outerR, innerR, teeth, fill, stroke, rotation = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.beginPath();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.25;
    const a2 = a0 + step * 0.5;
    const a3 = a0 + step * 0.75;
    ctx.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    ctx.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, innerR * 0.45, 0, Math.PI * 2);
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

export function drawBottle(ctx, x, y, w, h, glassTint, liquidColor, liquidRatio = 0.6, labelColor = null) {
  ctx.save();
  // Neck
  const neckW = w * 0.42;
  const neckH = h * 0.22;
  ctx.fillStyle = '#8b5e34';
  drawRoundedRect(ctx, x + (w - neckW * 0.78) / 2, y - 5, neckW * 0.78, 7, 2);
  ctx.fill();

  ctx.fillStyle = glassTint;
  drawRoundedRect(ctx, x + (w - neckW) / 2, y, neckW, neckH + 4, 3);
  ctx.fill();
  drawRoundedRect(ctx, x, y + neckH, w, h - neckH, 6);
  ctx.fill();

  // Liquid
  if (liquidRatio > 0) {
    const bodyH = h - neckH;
    const liqH = bodyH * liquidRatio;
    ctx.fillStyle = liquidColor;
    drawRoundedRect(ctx, x + 2.5, y + h - liqH - 2, w - 5, liqH, 4);
    ctx.fill();
  }

  // Label
  if (labelColor) {
    ctx.fillStyle = labelColor;
    ctx.fillRect(x + 4, y + neckH + (h - neckH) * 0.28, w - 8, (h - neckH) * 0.34);
    ctx.fillStyle = 'rgba(40,28,18,0.45)';
    ctx.fillRect(x + 7, y + neckH + (h - neckH) * 0.38, w - 14, 2);
    ctx.fillRect(x + 7, y + neckH + (h - neckH) * 0.49, w - 18, 2);
  }

  // Glass outline + highlight
  ctx.strokeStyle = 'rgba(255, 250, 240, 0.55)';
  ctx.lineWidth = 1.2;
  drawRoundedRect(ctx, x, y + neckH, w, h - neckH, 6);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillRect(x + 4, y + neckH + 5, 3, (h - neckH) * 0.55);
  ctx.restore();
}

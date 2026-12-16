/**
 * High-DPI Dual-Panel Compositor (840x560 logical resolution).
 * Uses pre-baked offscreen plates for zero-lag 60fps rendering of hundreds of realistic details,
 * surgical pixel-fitted ellipse/circle markers, synchronized reticles, and a zoomable 1.8x–4.0x optical loupe.
 */
import { PLATE_H, PLATE_W } from './pixel-diff.js';

export const CANVAS_W = PLATE_W;
export const CANVAS_H = PLATE_H;

export class DualPanelRenderer {
  constructor(leftCanvas, rightCanvas) {
    this.leftCanvas = leftCanvas;
    this.rightCanvas = rightCanvas;
    this.leftCtx = leftCanvas.getContext('2d');
    this.rightCtx = rightCanvas.getContext('2d');
  }

  renderFrame(state, nowMs) {
    this.drawPanel(this.leftCtx, state.origCanvas, 'left', state, nowMs);
    this.drawPanel(this.rightCtx, state.twinCanvas, 'right', state, nowMs);
  }

  drawPanel(ctx, plateBuffer, panelSide, state, nowMs) {
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.drawImage(plateBuffer, 0, 0);

    // Subtle synchronized atmospheric dust motes (identical on both panels so never a false cue)
    ctx.save();
    for (const m of state.dustMotes) {
      const alpha = 0.11 + Math.sin(nowMs * 0.002 + m.phase) * 0.06;
      ctx.fillStyle = `rgba(255, 244, 214, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 1. Found difference markers (fitted to exact pixel centroid & bounding radii!)
    for (const diff of state.resolvedDiffs) {
      const isFound = state.foundIds.has(diff.id);
      if (!isFound && !state.revealMissed) continue;
      if (isFound) {
        const startMs = state.foundAnimations.get(diff.id) ?? 0;
        const progress = Math.min(1, Math.max(0.05, (nowMs - startMs) / 340));
        this.drawFoundMarker(ctx, diff, progress, nowMs, false);
      } else {
        this.drawFoundMarker(ctx, diff, 1, nowMs, true);
      }
    }

    // 2. Active Hint compass ring (centered on true pixel centroid!)
    if (state.activeHint && nowMs < state.activeHint.expiresMs && !state.foundIds.has(state.activeHint.id)) {
      this.drawHintRipple(ctx, state.activeHint, nowMs);
    }

    // 3. Wrong-click X ripples
    for (const mark of state.missMarks) {
      const age = (nowMs - mark.startMs) / 680;
      if (age < 1) this.drawMissMark(ctx, mark.x, mark.y, age);
    }

    // 4. Sparkle particles
    for (const p of state.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 5. Floating callouts
    for (const c of state.callouts) {
      const age = (nowMs - c.startMs) / 950;
      if (age >= 1) continue;
      ctx.save();
      ctx.globalAlpha = 1 - age * age;
      ctx.font = '700 17px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(10, 12, 18, 0.9)';
      ctx.strokeText(c.text, c.x, c.y - age * 32);
      ctx.fillStyle = c.color;
      ctx.fillText(c.text, c.x, c.y - age * 32);
      ctx.restore();
    }

    // 6. Synchronized cursor reticle or adjustable 1.8x–4.0x Optical Loupe
    if (state.cursor.visible && !state.paused && !state.finished) {
      const isPrimary = state.cursor.activePanel === panelSide;
      if (state.loupeEnabled) {
        this.drawMagnifierLoupe(ctx, plateBuffer, state.cursor.x, state.cursor.y, state.loupeZoom, isPrimary);
      } else {
        this.drawReticle(ctx, state.cursor.x, state.cursor.y, isPrimary);
      }
    }
  }

  drawFoundMarker(ctx, diff, progress, nowMs, isMissedReveal = false) {
    const pulse = 1 + Math.sin(nowMs * 0.0045) * 0.022;
    const rx = diff.rx * pulse;
    const ry = diff.ry * pulse;
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + Math.PI * 2 * progress;

    ctx.save();
    // Contrast shadow ring
    ctx.strokeStyle = 'rgba(10, 12, 18, 0.72)';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(diff.cx, diff.cy, rx, ry, 0, startAngle, endAngle);
    ctx.stroke();

    // Primary ring (gold-emerald for found, coral-amber dashed for missed reveal)
    if (isMissedReveal) {
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = '#ff7675';
      ctx.lineWidth = 3.2;
    } else {
      ctx.strokeStyle = '#ffd970';
      ctx.lineWidth = 3.6;
    }
    ctx.beginPath();
    ctx.ellipse(diff.cx, diff.cy, rx, ry, 0, startAngle, endAngle);
    ctx.stroke();
    ctx.setLineDash([]);

    if (!isMissedReveal && progress > 0.65) {
      ctx.strokeStyle = 'rgba(85, 239, 196, 0.9)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(diff.cx, diff.cy, Math.max(6, rx - 4), Math.max(6, ry - 4), 0, startAngle, endAngle);
      ctx.stroke();
    }

    // Crisp corner badge
    if (progress >= 0.98) {
      const bx = diff.cx + rx * 0.72;
      const by = diff.cy - ry * 0.72;
      ctx.fillStyle = isMissedReveal ? '#e17055' : '#10ac84';
      ctx.beginPath();
      ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0d1117';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (isMissedReveal) {
        ctx.moveTo(bx, by - 3.5);
        ctx.lineTo(bx, by + 1);
        ctx.moveTo(bx, by + 3.8);
        ctx.lineTo(bx, by + 4.2);
      } else {
        ctx.moveTo(bx - 3.5, by + 0.2);
        ctx.lineTo(bx - 0.8, by + 3);
        ctx.lineTo(bx + 4, by - 2.8);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  drawHintRipple(ctx, hint, nowMs) {
    const t = ((nowMs - hint.startMs) % 1250) / 1250;
    const baseR = hint.radius;

    ctx.save();
    const grad = ctx.createRadialGradient(hint.x, hint.y, 3, hint.x, hint.y, baseR * 1.35);
    grad.addColorStop(0, 'rgba(255, 230, 128, 0.36)');
    grad.addColorStop(0.65, 'rgba(255, 196, 72, 0.16)');
    grad.addColorStop(1, 'rgba(255, 196, 72, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(hint.x, hint.y, baseR * 1.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `rgba(255, 235, 150, ${0.95 * (1 - t)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(hint.x, hint.y, baseR * (0.42 + t * 0.92), 0, Math.PI * 2);
    ctx.stroke();

    ctx.translate(hint.x, hint.y);
    ctx.rotate(nowMs * 0.0015);
    ctx.strokeStyle = 'rgba(10, 12, 18, 0.7)';
    ctx.lineWidth = 5;
    ctx.setLineDash([9, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, baseR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ffe680';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0, baseR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (baseR - 6), Math.sin(a) * (baseR - 6));
      ctx.lineTo(Math.cos(a) * (baseR + 7), Math.sin(a) * (baseR + 7));
      ctx.stroke();
    }
    ctx.restore();
  }

  drawMissMark(ctx, x, y, age) {
    const alpha = 1 - age;
    const size = 9 + age * 4;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = 'rgba(10, 10, 14, 0.85)';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - size, y - size);
    ctx.lineTo(x + size, y + size);
    ctx.moveTo(x + size, y - size);
    ctx.lineTo(x - size, y + size);
    ctx.stroke();

    ctx.strokeStyle = '#ff5e57';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(x - size, y - size);
    ctx.lineTo(x + size, y + size);
    ctx.moveTo(x + size, y - size);
    ctx.lineTo(x - size, y + size);
    ctx.stroke();
    ctx.restore();
  }

  drawReticle(ctx, x, y, isPrimary) {
    ctx.save();
    const r = isPrimary ? 15 : 12;
    ctx.strokeStyle = 'rgba(8, 10, 16, 0.65)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = isPrimary ? '#ffe28a' : '#7bed9f';
    ctx.lineWidth = isPrimary ? 2 : 1.6;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - r - 5, y);
    ctx.lineTo(x - r + 4, y);
    ctx.moveTo(x + r - 4, y);
    ctx.lineTo(x + r + 5, y);
    ctx.moveTo(x, y - r - 5);
    ctx.lineTo(x, y - r + 4);
    ctx.moveTo(x, y + r - 4);
    ctx.lineTo(x, y + r + 5);
    ctx.stroke();

    ctx.fillStyle = isPrimary ? '#ffe28a' : '#7bed9f';
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawMagnifierLoupe(ctx, plateBuffer, x, y, zoom, isPrimary) {
    const loupeR = 76;
    const srcW = (loupeR * 2) / zoom;
    const srcH = (loupeR * 2) / zoom;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(x, y, loupeR, 0, Math.PI * 2);
    ctx.fillStyle = '#0d111a';
    ctx.fill();
    ctx.shadowBlur = 0;

    // Clipped optical zoomed view
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, loupeR - 2.5, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      plateBuffer,
      x - srcW / 2,
      y - srcH / 2,
      srcW,
      srcH,
      x - loupeR,
      y - loupeR,
      loupeR * 2,
      loupeR * 2
    );

    // Subtle precision reticle inside lens
    ctx.strokeStyle = 'rgba(255, 232, 152, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x - 14, y);
    ctx.lineTo(x - 4, y);
    ctx.moveTo(x + 4, y);
    ctx.lineTo(x + 14, y);
    ctx.moveTo(x, y - 14);
    ctx.lineTo(x, y - 4);
    ctx.moveTo(x, y + 4);
    ctx.lineTo(x, y + 14);
    ctx.stroke();

    // Optical glass sheen
    const glint = ctx.createLinearGradient(x - loupeR, y - loupeR, x + loupeR, y + loupeR);
    glint.addColorStop(0, 'rgba(255,255,255,0.2)');
    glint.addColorStop(0.32, 'rgba(255,255,255,0)');
    glint.addColorStop(1, 'rgba(10,20,35,0.18)');
    ctx.fillStyle = glint;
    ctx.fillRect(x - loupeR, y - loupeR, loupeR * 2, loupeR * 2);
    ctx.restore();

    // Metallic bezel
    ctx.strokeStyle = '#121620';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(x, y, loupeR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = isPrimary ? '#f5cd79' : '#63cdda';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(x, y, loupeR, 0, Math.PI * 2);
    ctx.stroke();

    // Zoom factor pill badge on bottom of lens rim
    const pillY = y + loupeR - 2;
    ctx.fillStyle = '#111622';
    ctx.strokeStyle = isPrimary ? '#f5cd79' : '#63cdda';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x - 22, pillY - 9, 44, 18, 9);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8f3e6';
    ctx.font = '700 11px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${zoom.toFixed(1)}×`, x, pillY + 4);
    ctx.restore();
  }
}

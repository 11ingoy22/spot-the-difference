/**
 * Dual-panel canvas renderer for Twin Atelier.
 * Draws both plates in sync, animated found markers, hint compass rings,
 * particles, floating callouts, synchronized reticles, and a 2.2x magnifying loupe.
 */

export const CANVAS_W = 600;
export const CANVAS_H = 440;

export class DualPanelRenderer {
  constructor(leftCanvas, rightCanvas) {
    this.leftCanvas = leftCanvas;
    this.rightCanvas = rightCanvas;
    this.leftCtx = leftCanvas.getContext('2d');
    this.rightCtx = rightCanvas.getContext('2d');

    // Offscreen buffers for crisp loupe magnification without double-drawing overlays
    this.leftPlate = document.createElement('canvas');
    this.leftPlate.width = CANVAS_W;
    this.leftPlate.height = CANVAS_H;
    this.leftPlateCtx = this.leftPlate.getContext('2d');

    this.rightPlate = document.createElement('canvas');
    this.rightPlate.width = CANVAS_W;
    this.rightPlate.height = CANVAS_H;
    this.rightPlateCtx = this.rightPlate.getContext('2d');
  }

  renderFrame(state, nowMs) {
    const timeSec = nowMs / 1000;
    const activeDiffs = new Set(state.scene.differences.map((d) => d.id));

    // Render base plates to offscreen buffers
    this.leftPlateCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    this.rightPlateCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    state.scene.render(this.leftPlateCtx, 'original', timeSec, activeDiffs);
    state.scene.render(this.rightPlateCtx, 'twin', timeSec, activeDiffs);

    // Blit plates + overlays onto visible canvases
    this.drawPanel(this.leftCtx, this.leftPlate, 'left', state, nowMs);
    this.drawPanel(this.rightCtx, this.rightPlate, 'right', state, nowMs);
  }

  drawPanel(ctx, plateBuffer, panelSide, state, nowMs) {
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.drawImage(plateBuffer, 0, 0);

    // 1. Found difference markers (synchronized on BOTH panels)
    for (const diff of state.scene.differences) {
      if (!state.foundIds.has(diff.id)) continue;
      const startMs = state.foundAnimations.get(diff.id) ?? 0;
      const progress = Math.min(1, Math.max(0.05, (nowMs - startMs) / 360));
      this.drawFoundMarker(ctx, diff.x, diff.y, diff.r, progress, nowMs);
    }

    // 2. Active Hint compass ripple
    if (state.activeHint && nowMs < state.activeHint.expiresMs && !state.foundIds.has(state.activeHint.id)) {
      this.drawHintRipple(ctx, state.activeHint, nowMs);
    }

    // 3. Wrong-click X marks
    for (const mark of state.missMarks) {
      const age = (nowMs - mark.startMs) / 700;
      if (age >= 1) continue;
      this.drawMissMark(ctx, mark.x, mark.y, age);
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

    // 5. Floating score / penalty callouts
    for (const c of state.callouts) {
      const age = (nowMs - c.startMs) / 950;
      if (age >= 1) continue;
      ctx.save();
      ctx.globalAlpha = 1 - age * age;
      ctx.font = '700 15px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(20, 14, 10, 0.85)';
      ctx.strokeText(c.text, c.x, c.y - age * 28);
      ctx.fillStyle = c.color;
      ctx.fillText(c.text, c.x, c.y - age * 28);
      ctx.restore();
    }

    // 6. Synchronized cursor reticle & optional 2.2x magnifying loupe
    if (state.cursor.visible && !state.paused && !state.finished) {
      const isPrimary = state.cursor.activePanel === panelSide;
      if (state.loupeEnabled) {
        this.drawMagnifierLoupe(ctx, plateBuffer, state.cursor.x, state.cursor.y, isPrimary);
      } else {
        this.drawReticle(ctx, state.cursor.x, state.cursor.y, isPrimary);
      }
    }
  }

  drawFoundMarker(ctx, x, y, r, progress, nowMs) {
    const radius = Math.max(20, r * 0.92);
    const pulse = 1 + Math.sin(nowMs * 0.005) * 0.025;
    const endAngle = -Math.PI / 2 + Math.PI * 2 * progress;

    ctx.save();
    // Soft emerald-gold halo
    ctx.strokeStyle = 'rgba(20, 16, 12, 0.55)';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, y, radius * pulse, -Math.PI / 2, endAngle);
    ctx.stroke();

    // Main gold brush stroke
    ctx.strokeStyle = '#ffd978';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, radius * pulse, -Math.PI / 2, endAngle);
    ctx.stroke();

    // Inner bright highlight ring
    if (progress > 0.7) {
      ctx.strokeStyle = 'rgba(116, 232, 174, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(x, y, (radius - 4.5) * pulse, -Math.PI / 2, endAngle);
      ctx.stroke();
    }

    // Little checkmark badge at top-right of ring
    if (progress >= 0.98) {
      const bx = x + radius * 0.74;
      const by = y - radius * 0.74;
      ctx.fillStyle = '#43b883';
      ctx.beginPath();
      ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#18130e';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx - 3.5, by);
      ctx.lineTo(bx - 1, by + 2.8);
      ctx.lineTo(bx + 4, by - 3);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawHintRipple(ctx, hint, nowMs) {
    const t = ((nowMs - hint.startMs) % 1300) / 1300;
    const baseR = hint.radius;

    ctx.save();
    // Luminous golden search aura
    const grad = ctx.createRadialGradient(hint.x, hint.y, 4, hint.x, hint.y, baseR * 1.35);
    grad.addColorStop(0, 'rgba(255, 226, 130, 0.34)');
    grad.addColorStop(0.65, 'rgba(255, 206, 92, 0.16)');
    grad.addColorStop(1, 'rgba(255, 206, 92, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(hint.x, hint.y, baseR * 1.35, 0, Math.PI * 2);
    ctx.fill();

    // Expanding sonar pulse
    ctx.strokeStyle = `rgba(255, 232, 150, ${0.92 * (1 - t)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(hint.x, hint.y, baseR * (0.45 + t * 0.9), 0, Math.PI * 2);
    ctx.stroke();

    // Rotating dashed brass compass ring with cardinal ticks
    ctx.translate(hint.x, hint.y);
    ctx.rotate(nowMs * 0.0014);
    ctx.strokeStyle = 'rgba(20, 14, 10, 0.65)';
    ctx.lineWidth = 5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, baseR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ffe694';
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
    ctx.strokeStyle = '#1d1212';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - size, y - size);
    ctx.lineTo(x + size, y + size);
    ctx.moveTo(x + size, y - size);
    ctx.lineTo(x - size, y + size);
    ctx.stroke();

    ctx.strokeStyle = '#ff6666';
    ctx.lineWidth = 2.6;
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
    const r = isPrimary ? 14 : 11;
    ctx.strokeStyle = isPrimary ? 'rgba(255, 228, 150, 0.92)' : 'rgba(158, 216, 192, 0.72)';
    ctx.lineWidth = isPrimary ? 2 : 1.5;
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

    ctx.fillStyle = isPrimary ? '#ffe29a' : '#9ed8c0';
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawMagnifierLoupe(ctx, plateBuffer, x, y, isPrimary) {
    const loupeR = 54;
    const zoom = 2.2;
    const srcW = (loupeR * 2) / zoom;
    const srcH = (loupeR * 2) / zoom;

    ctx.save();
    // Drop shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(x, y, loupeR, 0, Math.PI * 2);
    ctx.fillStyle = '#18130e';
    ctx.fill();
    ctx.shadowBlur = 0;

    // Clipped magnified view
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, loupeR - 2, 0, Math.PI * 2);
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
    // Subtle lens glint
    const glint = ctx.createLinearGradient(x - loupeR, y - loupeR, x + loupeR, y + loupeR);
    glint.addColorStop(0, 'rgba(255,255,255,0.22)');
    glint.addColorStop(0.35, 'rgba(255,255,255,0)');
    ctx.fillStyle = glint;
    ctx.fillRect(x - loupeR, y - loupeR, loupeR * 2, loupeR * 2);
    ctx.restore();

    // Brass rim
    ctx.strokeStyle = isPrimary ? '#f0c975' : '#8ed1b8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, loupeR, 0, Math.PI * 2);
    ctx.stroke();

    // Center dot
    ctx.strokeStyle = 'rgba(255, 232, 160, 0.8)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

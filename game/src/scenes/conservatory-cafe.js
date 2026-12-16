import {
  drawBotanicalLeaf,
  drawPaperTexture,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  fillLinearRect,
} from '../art-primitives.js';

export const conservatoryCafeScene = {
  id: 'conservatory-cafe',
  roman: 'V',
  title: 'The Grand Conservatory Cafe',
  difficulty: 'Master',
  timeLimit: 135,
  differences: [
    { id: 'stained-glass', label: 'Stained-glass centerpiece diamond hue', x: 300, y: 58, r: 28 },
    { id: 'left-pendant', label: 'Left brass pendant lamp rim stripe', x: 162, y: 126, r: 26 },
    { id: 'wall-mirror', label: 'Gold mirror crest emblem', x: 86, y: 186, r: 26 },
    { id: 'menu-steam', label: 'Coffee cup steam curls on menu board', x: 512, y: 164, r: 26 },
    { id: 'cake-cherry', label: 'Ruby berry atop tiered patisserie cake', x: 312, y: 212, r: 24 },
    { id: 'table-napkin', label: 'Bistro table folded napkin color', x: 168, y: 314, r: 26 },
    { id: 'umbrella-crook', label: 'Crimson umbrella in brass stand', x: 528, y: 314, r: 26 },
    { id: 'olive-pot', label: 'Gold crest on potted olive planter', x: 66, y: 326, r: 26 },
    { id: 'floor-coin', label: 'Gilded coin on checkered marble floor', x: 374, y: 394, r: 26 },
  ],
  render(ctx, variant, time, activeDiffs) {
    const W = 600;
    const H = 440;
    const hasDiff = (id) => variant === 'twin' && activeDiffs.has(id);

    // Warm ivory Art-Nouveau cafe wall
    fillLinearRect(ctx, 0, 0, W, 310, [
      [0, '#e5d4b7'],
      [0.6, '#d8c29e'],
      [1, '#c3a87e'],
    ]);

    // Stained-glass transom arch (top center)
    ctx.save();
    ctx.fillStyle = '#3e4c46';
    drawRoundedRect(ctx, 198, 22, 204, 72, 34);
    ctx.fill();
    ctx.fillStyle = '#8cc2b0';
    drawRoundedRect(ctx, 206, 30, 188, 56, 26);
    ctx.fill();
    // Stained glass panels
    ctx.fillStyle = '#f2c76b';
    ctx.fillRect(222, 30, 34, 56);
    ctx.fillRect(344, 30, 34, 56);
    // DIFFERENCE 1: Centerpiece diamond color
    ctx.fillStyle = hasDiff('stained-glass') ? '#4998d4' : '#d64c4c';
    ctx.beginPath();
    ctx.moveTo(300, 34);
    ctx.lineTo(324, 58);
    ctx.lineTo(300, 82);
    ctx.lineTo(276, 58);
    ctx.closePath();
    ctx.fill();
    // Leading lines
    ctx.strokeStyle = '#2c3531';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(256, 30);
    ctx.lineTo(256, 86);
    ctx.moveTo(344, 30);
    ctx.lineTo(344, 86);
    ctx.stroke();
    ctx.restore();

    // Brass pendant lamps
    const drawPendant = (x, special) => {
      ctx.save();
      ctx.strokeStyle = '#5c4324';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 108);
      ctx.stroke();
      drawRadialGlow(ctx, x, 134, 4, 48, 'rgba(255, 226, 150, 0.34)', 'rgba(255, 226, 150, 0)');
      ctx.fillStyle = '#d4a348';
      ctx.beginPath();
      ctx.moveTo(x - 24, 128);
      ctx.quadraticCurveTo(x, 96, x + 24, 128);
      ctx.closePath();
      ctx.fill();
      // DIFFERENCE 2: Left pendant emerald rim band
      if (special && hasDiff('left-pendant')) {
        ctx.fillStyle = '#389678';
        ctx.fillRect(x - 23, 124, 46, 5);
      }
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.arc(x, 130, 6, 0, Math.PI);
      ctx.fill();
      ctx.restore();
    };
    drawPendant(162, true);
    drawPendant(438, false);

    // Ornate gold wall mirror (left wall)
    ctx.save();
    ctx.fillStyle = '#c89a45';
    ctx.beginPath();
    ctx.ellipse(86, 188, 36, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    fillLinearRect(ctx, 56, 142, 60, 92, [
      [0, '#d8e6e8'],
      [1, '#b6cdd2'],
    ]);
    // Re-clip ellipse glass cleanly
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(86, 188, 30, 45, 0, 0, Math.PI * 2);
    ctx.clip();
    fillLinearRect(ctx, 54, 140, 64, 96, [
      [0, '#e3eef0'],
      [1, '#b0c9cf'],
    ]);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(64, 160);
    ctx.lineTo(94, 190);
    ctx.moveTo(74, 150);
    ctx.lineTo(104, 180);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#c89a45';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(86, 188, 32, 47, 0, 0, Math.PI * 2);
    ctx.stroke();
    // DIFFERENCE 3: Mirror top crest gem
    if (!hasDiff('wall-mirror')) {
      ctx.fillStyle = '#3ea378';
      ctx.beginPath();
      ctx.arc(86, 140, 5.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#d64c4c';
      ctx.beginPath();
      ctx.arc(86, 140, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Cafe menu board (right wall)
    ctx.save();
    ctx.fillStyle = '#5c3c24';
    drawRoundedRect(ctx, 470, 124, 86, 114, 6);
    ctx.fill();
    ctx.fillStyle = '#222b29';
    ctx.fillRect(477, 131, 72, 100);
    ctx.fillStyle = '#f2e8d2';
    ctx.fillRect(486, 142, 54, 3);
    ctx.fillRect(486, 198, 46, 2.5);
    ctx.fillRect(486, 210, 50, 2.5);
    ctx.fillRect(486, 220, 36, 2.5);
    // Chalk coffee cup icon
    ctx.strokeStyle = '#f2e8d2';
    ctx.lineWidth = 2;
    ctx.strokeRect(500, 170, 22, 16);
    ctx.beginPath();
    ctx.arc(522, 178, 5, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    // DIFFERENCE 4: Steam curls above chalk coffee cup
    if (!hasDiff('menu-steam')) {
      ctx.strokeStyle = '#f4cf6a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(506, 166);
      ctx.quadraticCurveTo(502, 159, 507, 152);
      ctx.moveTo(516, 166);
      ctx.quadraticCurveTo(512, 159, 517, 152);
      ctx.stroke();
    }
    ctx.restore();

    // Checkered marble floor
    ctx.save();
    const tileW = 46;
    const tileH = 26;
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 14; col++) {
        ctx.fillStyle = (row + col) % 2 === 0 ? '#ebe2d0' : '#3a3531';
        ctx.fillRect(col * tileW - 10, 310 + row * tileH, tileW, tileH);
      }
    }
    // DIFFERENCE 9: Dropped gilded coin on marble floor
    if (!hasDiff('floor-coin')) {
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath();
      ctx.ellipse(374, 394, 8, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#9c6f1d';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();

    // Pastry display counter (center background)
    ctx.save();
    ctx.fillStyle = '#6b472d';
    drawRoundedRect(ctx, 212, 242, 198, 76, 5);
    ctx.fill();
    ctx.fillStyle = '#e8dfd0';
    ctx.fillRect(208, 236, 206, 10);
    // Glass vitrine
    ctx.fillStyle = 'rgba(218, 242, 244, 0.28)';
    ctx.strokeStyle = '#b48a46';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, 224, 174, 174, 62, 6);
    ctx.fill();
    ctx.stroke();
    // Croissants left
    ctx.fillStyle = '#d98d3d';
    ctx.beginPath();
    ctx.ellipse(258, 224, 16, 8, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(276, 226, 14, 7, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // Tiered cake center
    ctx.fillStyle = '#f7e9d2';
    ctx.fillRect(298, 214, 28, 18);
    ctx.fillStyle = '#e890a4';
    ctx.fillRect(298, 214, 28, 5);
    ctx.fillStyle = '#f7e9d2';
    ctx.fillRect(303, 202, 18, 12);
    // DIFFERENCE 5: Cherry topping vs green pistachio macaron
    ctx.fillStyle = hasDiff('cake-cherry') ? '#74c468' : '#d63344';
    ctx.beginPath();
    ctx.arc(312, 198, 4.5, 0, Math.PI * 2);
    ctx.fill();
    // Tart right
    ctx.fillStyle = '#c87e3c';
    ctx.fillRect(344, 220, 32, 12);
    ctx.fillStyle = '#4d5fa8';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(349 + i * 7, 218, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Potted olive tree (left foreground)
    ctx.save();
    drawSoftShadow(ctx, 66, 368, 30, 9, 0.28);
    ctx.fillStyle = '#b85e3c';
    ctx.beginPath();
    ctx.moveTo(42, 310);
    ctx.lineTo(90, 310);
    ctx.lineTo(82, 366);
    ctx.lineTo(50, 366);
    ctx.closePath();
    ctx.fill();
    // DIFFERENCE 8: Gold diamond emblem on planter
    if (!hasDiff('olive-pot')) {
      ctx.fillStyle = '#f0c975';
      ctx.beginPath();
      ctx.moveTo(66, 322);
      ctx.lineTo(75, 333);
      ctx.lineTo(66, 344);
      ctx.lineTo(57, 333);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = '#5c4128';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(66, 310);
    ctx.lineTo(66, 250);
    ctx.stroke();
    drawBotanicalLeaf(ctx, 66, 260, 34, 10, -2.5, '#597d56', '#8db084');
    drawBotanicalLeaf(ctx, 66, 256, 36, 10, -0.6, '#4d704a', '#81a478');
    drawBotanicalLeaf(ctx, 66, 248, 32, 9, -1.6, '#658a60', '#98bc8e');
    ctx.restore();

    // Foreground bistro table (left-center)
    ctx.save();
    drawSoftShadow(ctx, 194, 404, 52, 12, 0.3);
    ctx.fillStyle = '#2d2824';
    ctx.fillRect(190, 326, 8, 76);
    ctx.beginPath();
    ctx.ellipse(194, 402, 30, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Marble tabletop
    ctx.fillStyle = '#f5efe4';
    ctx.beginPath();
    ctx.ellipse(194, 318, 66, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c89a45';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // DIFFERENCE 6: Folded linen napkin color (burgundy vs sage)
    ctx.fillStyle = hasDiff('table-napkin') ? '#569c84' : '#b83c48';
    ctx.beginPath();
    ctx.moveTo(150, 316);
    ctx.lineTo(182, 308);
    ctx.lineTo(186, 324);
    ctx.lineTo(156, 328);
    ctx.closePath();
    ctx.fill();

    // Espresso cup & saucer
    ctx.fillStyle = '#e5dccb';
    ctx.beginPath();
    ctx.ellipse(222, 318, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    drawRoundedRect(ctx, 211, 301, 22, 16, 4);
    ctx.fill();
    ctx.fillStyle = '#5c3820';
    ctx.beginPath();
    ctx.ellipse(222, 303, 9, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Gentle synced steam
    const sShift = Math.sin(time * 2.1) * 2;
    ctx.strokeStyle = 'rgba(255, 250, 240, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(222, 297);
    ctx.quadraticCurveTo(222 + sShift, 289, 222 - sShift, 282);
    ctx.stroke();
    ctx.restore();

    // Brass umbrella stand (right foreground)
    ctx.save();
    drawSoftShadow(ctx, 526, 386, 26, 8, 0.3);
    // Umbrellas inside
    ctx.strokeStyle = '#2d4d6b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(516, 344);
    ctx.lineTo(506, 294);
    ctx.stroke();
    ctx.strokeStyle = '#6b4728';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(500, 294, 6, Math.PI, 0);
    ctx.stroke();

    // DIFFERENCE 7: Second umbrella color & presence
    if (!hasDiff('umbrella-crook')) {
      ctx.strokeStyle = '#c83e48';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(532, 344);
      ctx.lineTo(542, 292);
      ctx.stroke();
      ctx.strokeStyle = '#d4a64c';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(548, 292, 6, Math.PI, 0);
      ctx.stroke();
    }

    // Brass cylinder
    ctx.fillStyle = '#c89742';
    drawRoundedRect(ctx, 506, 334, 40, 52, 6);
    ctx.fill();
    ctx.fillStyle = '#e5bd67';
    ctx.fillRect(512, 338, 6, 44);
    ctx.strokeStyle = '#855f1e';
    ctx.lineWidth = 2;
    ctx.strokeRect(506, 344, 40, 4);
    ctx.restore();

    drawPaperTexture(ctx, W, H, 0.035);
  },
};

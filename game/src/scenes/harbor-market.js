import {
  drawPaperTexture,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  drawStar,
  fillLinearRect,
} from '../art-primitives.js';

export const harborMarketScene = {
  id: 'harbor-market',
  roman: 'III',
  title: 'The Harbor Lantern Market',
  difficulty: 'Challenging',
  timeLimit: 115,
  differences: [
    { id: 'lighthouse-stripe', label: 'Lighthouse crimson band', x: 512, y: 158, r: 28 },
    { id: 'boat-pennant', label: 'Sailboat mast pennant color', x: 356, y: 132, r: 26 },
    { id: 'awning-stripe', label: 'Market awning teal stripe', x: 148, y: 126, r: 30 },
    { id: 'center-lantern', label: 'Hanging paper lantern diamond motif', x: 256, y: 92, r: 28 },
    { id: 'crate-lime', label: 'Green lime hidden in orange crate', x: 118, y: 318, r: 26 },
    { id: 'menu-star', label: 'Chalkboard star emblem', x: 222, y: 326, r: 26 },
    { id: 'dock-seagull', label: 'Seagull perched on harbor bollard', x: 468, y: 314, r: 28 },
  ],
  render(ctx, variant, time, activeDiffs) {
    const W = 600;
    const H = 440;
    const hasDiff = (id) => variant === 'twin' && activeDiffs.has(id);

    // Twilight coastal sky
    fillLinearRect(ctx, 0, 0, W, 240, [
      [0, '#1c2544'],
      [0.45, '#4c3e68'],
      [0.78, '#b86259'],
      [1, '#f0a668'],
    ]);

    // Soft sunset glow on horizon
    drawRadialGlow(ctx, 410, 232, 10, 140, 'rgba(255, 206, 134, 0.55)', 'rgba(255, 206, 134, 0)');

    // Sea water
    fillLinearRect(ctx, 0, 232, W, 118, [
      [0, '#2a3c5c'],
      [0.5, '#1e304c'],
      [1, '#142238'],
    ]);

    // Shimmering water reflections (synced)
    ctx.save();
    for (let i = 0; i < 11; i++) {
      const rx = 310 + Math.sin(time * 1.4 + i) * 6 + (i % 3) * 28;
      const ry = 244 + i * 8;
      ctx.fillStyle = 'rgba(255, 198, 128, 0.25)';
      ctx.fillRect(rx, ry, 42 - i * 2, 2.5);
    }
    ctx.restore();

    // Distant headland & lighthouse (right)
    ctx.fillStyle = '#242b3c';
    ctx.beginPath();
    ctx.moveTo(450, 236);
    ctx.quadraticCurveTo(510, 202, 600, 214);
    ctx.lineTo(600, 240);
    ctx.lineTo(450, 240);
    ctx.closePath();
    ctx.fill();

    // Lighthouse tower
    ctx.save();
    ctx.fillStyle = '#efe7d6';
    ctx.beginPath();
    ctx.moveTo(498, 224);
    ctx.lineTo(504, 134);
    ctx.lineTo(520, 134);
    ctx.lineTo(526, 224);
    ctx.closePath();
    ctx.fill();
    // DIFFERENCE 1: Lighthouse middle stripe
    ctx.fillStyle = hasDiff('lighthouse-stripe') ? '#3a7ca5' : '#c9433b';
    ctx.fillRect(502, 154, 20, 16);
    ctx.fillRect(500, 188, 24, 14);
    // Lantern dome
    ctx.fillStyle = '#333b4a';
    ctx.fillRect(501, 122, 22, 12);
    ctx.fillStyle = '#ffe994';
    ctx.fillRect(505, 124, 14, 8);
    ctx.fillStyle = '#c9433b';
    ctx.beginPath();
    ctx.arc(512, 122, 11, Math.PI, 0);
    ctx.fill();
    // Rotating/glowing beam
    drawRadialGlow(ctx, 512, 128, 4, 42, 'rgba(255, 240, 168, 0.55)', 'rgba(255, 240, 168, 0)');
    ctx.restore();

    // Moored wooden sailboat (center-right)
    ctx.save();
    const bob = Math.sin(time * 1.8) * 2;
    ctx.translate(0, bob);
    // Hull
    ctx.fillStyle = '#6f3e28';
    ctx.beginPath();
    ctx.moveTo(312, 242);
    ctx.lineTo(418, 242);
    ctx.lineTo(404, 264);
    ctx.lineTo(326, 264);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8dcc3';
    ctx.fillRect(317, 245, 96, 4);
    // Mast & sail
    ctx.strokeStyle = '#47291b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(356, 242);
    ctx.lineTo(356, 124);
    ctx.stroke();
    ctx.fillStyle = '#f2e8d2';
    ctx.beginPath();
    ctx.moveTo(359, 138);
    ctx.quadraticCurveTo(398, 186, 404, 232);
    ctx.lineTo(359, 232);
    ctx.closePath();
    ctx.fill();
    // DIFFERENCE 2: Mast pennant color & shape
    ctx.fillStyle = hasDiff('boat-pennant') ? '#49c59c' : '#e35648';
    ctx.beginPath();
    ctx.moveTo(356, 126);
    ctx.lineTo(382, 132);
    ctx.lineTo(356, 139);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Wooden harbor pier foreground
    fillLinearRect(ctx, 0, 326, W, 114, [
      [0, '#594230'],
      [1, '#3b2b1e'],
    ]);
    ctx.strokeStyle = 'rgba(20, 12, 8, 0.45)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x < W; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 326);
      ctx.lineTo(x - 16, 440);
      ctx.stroke();
    }

    // Market stall structure (left)
    ctx.fillStyle = '#4a3120';
    ctx.fillRect(28, 136, 12, 224);
    ctx.fillRect(256, 136, 12, 224);
    ctx.fillStyle = '#6c4930';
    ctx.fillRect(28, 256, 240, 104);
    ctx.fillStyle = '#855c3d';
    ctx.fillRect(22, 250, 252, 12);

    // Striped stall awning
    const stripes = 7;
    const awningX = 18;
    const awningW = 262;
    const stripeW = awningW / stripes;
    for (let i = 0; i < stripes; i++) {
      let color = i % 2 === 0 ? '#c94c3d' : '#f4e8ce';
      // DIFFERENCE 3: Middle awning stripe switches to teal
      if (i === 3 && hasDiff('awning-stripe')) {
        color = '#3b8c88';
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(awningX + i * stripeW, 102);
      ctx.lineTo(awningX + (i + 1) * stripeW, 102);
      ctx.lineTo(awningX + (i + 1) * stripeW, 146);
      ctx.arc(awningX + (i + 0.5) * stripeW, 146, stripeW / 2, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
    }

    // String of glowing paper lanterns across top
    ctx.strokeStyle = '#2a2224';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(30, 62);
    ctx.quadraticCurveTo(220, 106, 420, 56);
    ctx.stroke();

    const lanterns = [
      { x: 96, y: 78, color: '#f2784b' },
      { x: 176, y: 90, color: '#f4ba4e' },
      { x: 256, y: 92, color: '#e65a4c', special: true },
      { x: 336, y: 80, color: '#f4ba4e' },
    ];
    for (const l of lanterns) {
      drawRadialGlow(ctx, l.x, l.y + 8, 4, 34, 'rgba(255, 200, 110, 0.35)', 'rgba(255, 200, 110, 0)');
      ctx.fillStyle = l.color;
      ctx.beginPath();
      ctx.ellipse(l.x, l.y + 8, 13, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#33241c';
      ctx.fillRect(l.x - 6, l.y - 9, 12, 4);
      ctx.fillRect(l.x - 5, l.y + 22, 10, 3);
      // Tassel
      ctx.strokeStyle = '#f2c96b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(l.x, l.y + 25);
      ctx.lineTo(l.x, l.y + 34);
      ctx.stroke();

      // DIFFERENCE 4: Special diamond motif on 3rd lantern
      if (l.special && !hasDiff('center-lantern')) {
        ctx.fillStyle = '#fff3c4';
        ctx.beginPath();
        ctx.moveTo(l.x, l.y + 1);
        ctx.lineTo(l.x + 6, l.y + 8);
        ctx.lineTo(l.x, l.y + 15);
        ctx.lineTo(l.x - 6, l.y + 8);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Citrus fruit crates on stall counter
    ctx.save();
    drawSoftShadow(ctx, 114, 356, 56, 12, 0.3);
    ctx.fillStyle = '#996d42';
    drawRoundedRect(ctx, 64, 304, 100, 52, 4);
    ctx.fill();
    ctx.strokeStyle = '#694728';
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 304, 100, 52);
    ctx.beginPath();
    ctx.moveTo(64, 330);
    ctx.lineTo(164, 330);
    ctx.stroke();

    const fruits = [
      [82, 304], [98, 302], [116, 304], [134, 302], [148, 305],
      [90, 316], [106, 316], [122, 316], [138, 316],
    ];
    fruits.forEach(([fx, fy], idx) => {
      // DIFFERENCE 5: One citrus fruit is a bright green lime
      const isLime = idx === 7 && hasDiff('crate-lime');
      ctx.fillStyle = isLime ? '#62c44d' : '#f0862b';
      ctx.beginPath();
      ctx.arc(fx, fy, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.arc(fx - 2.5, fy - 2.5, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // Chalkboard menu easel (center-left)
    ctx.save();
    drawSoftShadow(ctx, 222, 376, 36, 9, 0.3);
    ctx.fillStyle = '#5c3c24';
    drawRoundedRect(ctx, 188, 286, 68, 86, 5);
    ctx.fill();
    ctx.fillStyle = '#222b2d';
    ctx.fillRect(194, 292, 56, 74);
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(204, 304, 36, 3);
    ctx.fillRect(208, 314, 28, 2.5);
    ctx.fillRect(202, 348, 40, 2.5);
    // DIFFERENCE 6: Chalkboard center star
    if (!hasDiff('menu-star')) {
      drawStar(ctx, 222, 331, 5, 9, 4, '#f4cf6a');
    } else {
      ctx.strokeStyle = '#89d4c8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(222, 331, 7, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Dock wooden bollard & coiled rope (right foreground)
    ctx.save();
    drawSoftShadow(ctx, 468, 384, 36, 10, 0.3);
    ctx.fillStyle = '#473426';
    drawRoundedRect(ctx, 452, 326, 32, 58, 5);
    ctx.fill();
    ctx.fillStyle = '#634a37';
    drawRoundedRect(ctx, 446, 322, 44, 10, 4);
    ctx.fill();
    // Rope coils
    ctx.strokeStyle = '#c8a978';
    ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(451, 344 + i * 7);
      ctx.lineTo(485, 344 + i * 7);
      ctx.stroke();
    }

    // DIFFERENCE 7: Seagull standing atop the bollard
    if (!hasDiff('dock-seagull')) {
      ctx.fillStyle = '#f5f2eb';
      ctx.beginPath();
      ctx.ellipse(468, 312, 13, 8, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8d99a8';
      ctx.beginPath();
      ctx.ellipse(471, 312, 9, 4.5, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f5f2eb';
      ctx.beginPath();
      ctx.arc(458, 303, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f0a63a';
      ctx.beginPath();
      ctx.moveTo(452, 303);
      ctx.lineTo(444, 305);
      ctx.lineTo(452, 306);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1e2024';
      ctx.beginPath();
      ctx.arc(456, 302, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    drawPaperTexture(ctx, W, H, 0.035);
  },
};

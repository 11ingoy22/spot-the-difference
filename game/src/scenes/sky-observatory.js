import {
  drawBottle,
  drawPaperTexture,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  drawStar,
  fillLinearRect,
} from '../art-primitives.js';

export const skyObservatoryScene = {
  id: 'sky-observatory',
  roman: 'IV',
  title: 'The Alchemist Sky Observatory',
  difficulty: 'Hard',
  timeLimit: 125,
  differences: [
    { id: 'ringed-planet', label: 'Twin moon beside the ringed planet', x: 312, y: 78, r: 26 },
    { id: 'telescope-ring', label: 'Brass finder lens cap on telescope', x: 248, y: 174, r: 26 },
    { id: 'astrolabe-pointer', label: 'Hanging astrolabe pointer angle', x: 468, y: 108, r: 26 },
    { id: 'shelf-grimoire', label: 'Crimson grimoire tilted on bookcase', x: 96, y: 174, r: 26 },
    { id: 'orrery-planet', label: 'Turquoise sphere on brass orrery', x: 386, y: 318, r: 26 },
    { id: 'alembic-glow', label: 'Violet elixir inside crystal flask', x: 518, y: 310, r: 26 },
    { id: 'globe-meridian', label: 'Golden star atop celestial globe', x: 112, y: 316, r: 26 },
    { id: 'rug-diamond', label: 'Center diamond weave on star rug', x: 268, y: 396, r: 30 },
  ],
  render(ctx, variant, time, activeDiffs) {
    const W = 600;
    const H = 440;
    const hasDiff = (id) => variant === 'twin' && activeDiffs.has(id);

    // Observatory curved interior wall
    fillLinearRect(ctx, 0, 0, W, 336, [
      [0, '#131728'],
      [0.55, '#1d2238'],
      [1, '#29273a'],
    ]);

    // Open dome sky slit (center)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(192, 232);
    ctx.lineTo(192, 108);
    ctx.arc(300, 108, 108, Math.PI, 0);
    ctx.lineTo(408, 232);
    ctx.closePath();
    ctx.clip();

    fillLinearRect(ctx, 192, 0, 216, 232, [
      [0, '#070a18'],
      [0.6, '#121d42'],
      [1, '#26386b'],
    ]);
    // Nebula glow
    drawRadialGlow(ctx, 276, 98, 6, 86, 'rgba(130, 110, 220, 0.34)', 'rgba(130, 110, 220, 0)');
    // Stars
    const starPts = [
      [226, 54], [250, 118], [344, 62], [372, 114], [220, 152], [362, 158], [292, 42],
    ];
    for (const [sx, sy] of starPts) {
      drawStar(ctx, sx, sy, 4, 3.8, 1.4, '#f7ecc7');
    }

    // Ringed planet
    ctx.save();
    ctx.translate(292, 84);
    ctx.fillStyle = '#e5b278';
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f2d99b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 7, -0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // DIFFERENCE 1: Small glowing moon orbiting beside ringed planet
    if (!hasDiff('ringed-planet')) {
      ctx.fillStyle = '#9fe3ff';
      ctx.beginPath();
      ctx.arc(325, 68, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Dome brass ribs
    ctx.strokeStyle = '#9c7c42';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(192, 232);
    ctx.lineTo(192, 108);
    ctx.arc(300, 108, 108, Math.PI, 0);
    ctx.lineTo(408, 232);
    ctx.closePath();
    ctx.stroke();

    // Tall wooden bookcase (left)
    ctx.fillStyle = '#472f22';
    drawRoundedRect(ctx, 24, 92, 134, 198, 5);
    ctx.fill();
    ctx.fillStyle = '#2d1c14';
    ctx.fillRect(32, 102, 118, 52);
    ctx.fillRect(32, 162, 118, 52);
    ctx.fillRect(32, 222, 118, 56);

    // Books on shelves
    const drawBook = (x, y, w, h, color, tilt = 0) => {
      ctx.save();
      ctx.translate(x + w / 2, y + h);
      ctx.rotate(tilt);
      ctx.fillStyle = color;
      ctx.fillRect(-w / 2, -h, w, h);
      ctx.fillStyle = 'rgba(255, 228, 150, 0.55)';
      ctx.fillRect(-w / 2 + 2, -h + 6, w - 4, 2.5);
      ctx.restore();
    };
    drawBook(38, 112, 14, 42, '#8c3b3b');
    drawBook(54, 118, 12, 36, '#3b648c');
    drawBook(68, 108, 16, 46, '#487a58');
    drawBook(86, 116, 14, 38, '#a67b36');
    drawBook(104, 110, 15, 44, '#6d4780');
    drawBook(122, 118, 16, 36, '#3d5a73');

    // Middle shelf books + DIFFERENCE 4: Tilted crimson book vs upright gold book
    drawBook(40, 170, 15, 44, '#3d6963');
    drawBook(58, 174, 14, 40, '#784438');
    drawBook(74, 168, 14, 46, '#4e588c');
    if (!hasDiff('shelf-grimoire')) {
      drawBook(96, 172, 15, 42, '#c84242', 0.24);
    } else {
      drawBook(94, 170, 15, 44, '#d9aa42', 0);
    }
    drawBook(122, 176, 16, 38, '#5a3d6b');

    // Hanging brass astrolabe (top-right)
    ctx.save();
    ctx.strokeStyle = '#c89b44';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(468, 0);
    ctx.lineTo(468, 66);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(468, 108, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(468, 108, 22, 0, Math.PI * 2);
    ctx.stroke();
    // DIFFERENCE 3: Astrolabe pointer orientation
    ctx.save();
    ctx.translate(468, 108);
    ctx.rotate(hasDiff('astrolabe-pointer') ? -0.75 : 0.65);
    ctx.strokeStyle = '#f5d27a';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-34, 0);
    ctx.lineTo(34, 0);
    ctx.stroke();
    ctx.fillStyle = '#e0584b';
    ctx.beginPath();
    ctx.arc(28, 0, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();

    // Wooden parquet floor
    fillLinearRect(ctx, 0, 328, W, 112, [
      [0, '#4a3425'],
      [1, '#2b1e16'],
    ]);

    // Woven star rug (bottom center)
    ctx.save();
    ctx.fillStyle = '#6c2d38';
    ctx.beginPath();
    ctx.ellipse(268, 396, 134, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d4a64c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(268, 396, 120, 27, 0, 0, Math.PI * 2);
    ctx.stroke();
    // DIFFERENCE 8: Center rug motif (gold diamond vs teal star)
    if (!hasDiff('rug-diamond')) {
      ctx.fillStyle = '#f0c975';
      ctx.beginPath();
      ctx.moveTo(268, 380);
      ctx.lineTo(294, 396);
      ctx.lineTo(268, 412);
      ctx.lineTo(242, 396);
      ctx.closePath();
      ctx.fill();
    } else {
      drawStar(ctx, 268, 396, 6, 16, 7, '#64d4c6');
    }
    ctx.restore();

    // Large brass telescope on tripod (center)
    ctx.save();
    // Tripod legs
    ctx.strokeStyle = '#5c3c24';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(270, 236);
    ctx.lineTo(222, 348);
    ctx.moveTo(270, 236);
    ctx.lineTo(270, 354);
    ctx.moveTo(270, 236);
    ctx.lineTo(318, 348);
    ctx.stroke();

    // Telescope barrel aimed at sky
    ctx.save();
    ctx.translate(272, 212);
    ctx.rotate(-0.62);
    ctx.fillStyle = '#cfa048';
    drawRoundedRect(ctx, -64, -14, 146, 28, 7);
    ctx.fill();
    ctx.fillStyle = '#f0cb75';
    ctx.fillRect(-64, -8, 146, 6);
    ctx.fillStyle = '#75521d';
    ctx.fillRect(68, -16, 14, 32);
    ctx.fillRect(-74, -10, 14, 20);
    // Finder scope + DIFFERENCE 2: Glowing cyan ring on finder scope
    ctx.fillStyle = '#9c742c';
    ctx.fillRect(-20, -24, 52, 8);
    if (!hasDiff('telescope-ring')) {
      ctx.fillStyle = '#78e2ff';
      ctx.fillRect(26, -25, 8, 10);
    } else {
      ctx.fillStyle = '#e05348';
      ctx.fillRect(26, -25, 8, 10);
    }
    ctx.restore();
    ctx.restore();

    // Celestial globe on stand (left foreground)
    ctx.save();
    drawSoftShadow(ctx, 112, 378, 36, 10, 0.3);
    ctx.fillStyle = '#634329';
    drawRoundedRect(ctx, 88, 368, 48, 10, 4);
    ctx.fill();
    ctx.fillRect(108, 344, 8, 26);
    ctx.fillStyle = '#2d5778';
    ctx.beginPath();
    ctx.arc(112, 316, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d4a64c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(112, 316, 33, -1.2, 2.2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(240, 212, 134, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(112, 316, 28, 10, 0.25, 0, Math.PI * 2);
    ctx.stroke();
    // DIFFERENCE 7: Brass finial star atop globe
    if (!hasDiff('globe-meridian')) {
      drawStar(ctx, 112, 280, 5, 7, 3, '#f4cf6a');
    }
    ctx.restore();

    // Alchemy & Orrery side table (right foreground)
    ctx.save();
    ctx.fillStyle = '#5c3c24';
    drawRoundedRect(ctx, 342, 334, 224, 14, 4);
    ctx.fill();
    ctx.fillRect(356, 348, 10, 62);
    ctx.fillRect(542, 348, 10, 62);

    // Brass Orrery
    ctx.fillStyle = '#b48332';
    drawRoundedRect(ctx, 380, 326, 52, 8, 3);
    ctx.fill();
    ctx.strokeStyle = '#d4a64c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(406, 326);
    ctx.lineTo(406, 284);
    ctx.moveTo(378, 304);
    ctx.lineTo(436, 296);
    ctx.stroke();
    // Sun center
    ctx.fillStyle = '#ffd562';
    ctx.beginPath();
    ctx.arc(406, 282, 10, 0, Math.PI * 2);
    ctx.fill();
    // Orbiting planets (synced wobble)
    const wobble = Math.sin(time * 1.2) * 2;
    // DIFFERENCE 5: Left orrery sphere color (turquoise vs coral)
    ctx.fillStyle = hasDiff('orrery-planet') ? '#e86858' : '#4cc9b8';
    ctx.beginPath();
    ctx.arc(380, 304 + wobble, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8b9ee8';
    ctx.beginPath();
    ctx.arc(436, 296 - wobble, 6.5, 0, Math.PI * 2);
    ctx.fill();

    // Glowing crystal alembic flask (far right)
    drawRadialGlow(
      ctx,
      518,
      308,
      4,
      34,
      hasDiff('alembic-glow') ? 'rgba(196, 104, 255, 0.45)' : 'rgba(90, 232, 178, 0.45)',
      'rgba(90, 232, 178, 0)'
    );
    // DIFFERENCE 6: Elixir color & level
    drawBottle(
      ctx,
      502,
      276,
      32,
      58,
      'rgba(218, 240, 255, 0.45)',
      hasDiff('alembic-glow') ? '#b65ce6' : '#44c992',
      hasDiff('alembic-glow') ? 0.78 : 0.56,
      null
    );
    ctx.restore();

    drawPaperTexture(ctx, W, H, 0.035);
  },
};

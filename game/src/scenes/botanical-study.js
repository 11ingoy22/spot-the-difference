import {
  drawBotanicalLeaf,
  drawBottle,
  drawPaperTexture,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  drawWoodPlanks,
  fillLinearRect,
} from '../art-primitives.js';

export const botanicalStudyScene = {
  id: 'botanical-study',
  roman: 'I',
  title: 'The Sunlit Botanical Study',
  difficulty: 'Gentle',
  timeLimit: 90,
  differences: [
    { id: 'window-bird', label: 'Finch on the garden sill', x: 252, y: 178, r: 28 },
    { id: 'cat-collar', label: 'Sleeping cat collar ribbon', x: 158, y: 274, r: 28 },
    { id: 'cactus-bloom', label: 'Blossom atop the potted cactus', x: 472, y: 244, r: 26 },
    { id: 'journal-bookmark', label: 'Crimson bookmark & extra leaf sketch', x: 325, y: 364, r: 34 },
    { id: 'shelf-bottle', label: 'Emerald tonic label on top shelf', x: 484, y: 108, r: 26 },
  ],
  render(ctx, variant, time, activeDiffs) {
    const W = 600;
    const H = 440;
    const hasDiff = (id) => variant === 'twin' && activeDiffs.has(id);

    // Warm cream conservatory wall
    fillLinearRect(ctx, 0, 0, W, 312, [
      [0, '#e8dcc3'],
      [0.65, '#d9c7a4'],
      [1, '#c6ae84'],
    ]);

    // Subtle botanical wallpaper stripes
    ctx.save();
    ctx.fillStyle = 'rgba(130, 108, 72, 0.06)';
    for (let x = 0; x < W; x += 28) {
      ctx.fillRect(x, 0, 12, 312);
    }
    ctx.restore();

    // Wainscoting trim
    ctx.fillStyle = '#9c7c52';
    ctx.fillRect(0, 294, W, 10);
    ctx.fillStyle = '#7e613e';
    ctx.fillRect(0, 304, W, 8);

    // Arched conservatory window (left-center)
    ctx.save();
    const wx = 78;
    const wy = 42;
    const ww = 224;
    const wh = 224;
    ctx.beginPath();
    ctx.moveTo(wx, wy + wh);
    ctx.lineTo(wx, wy + 100);
    ctx.arc(wx + ww / 2, wy + 100, ww / 2, Math.PI, 0);
    ctx.lineTo(wx + ww, wy + wh);
    ctx.closePath();
    ctx.clip();

    // Sky & rolling hills outside
    fillLinearRect(ctx, wx, wy, ww, wh, [
      [0, '#8cc5d9'],
      [0.52, '#cde6dc'],
      [1, '#f4e3b8'],
    ]);
    drawRadialGlow(ctx, wx + 172, wy + 68, 8, 62, 'rgba(255, 248, 206, 0.95)', 'rgba(255, 248, 206, 0)');

    // Distant hills
    ctx.fillStyle = '#7ea682';
    ctx.beginPath();
    ctx.moveTo(wx, wy + 178);
    ctx.quadraticCurveTo(wx + 70, wy + 135, wx + 145, wy + 168);
    ctx.quadraticCurveTo(wx + 195, wy + 148, wx + ww, wy + 172);
    ctx.lineTo(wx + ww, wy + wh);
    ctx.lineTo(wx, wy + wh);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#537a58';
    ctx.beginPath();
    ctx.moveTo(wx, wy + 200);
    ctx.quadraticCurveTo(wx + 85, wy + 166, wx + 160, wy + 194);
    ctx.quadraticCurveTo(wx + 200, wy + 180, wx + ww, wy + 196);
    ctx.lineTo(wx + ww, wy + wh);
    ctx.lineTo(wx, wy + wh);
    ctx.closePath();
    ctx.fill();

    // Soft drifting cloud (synced by time)
    const cloudShift = Math.sin(time * 0.25) * 6;
    ctx.fillStyle = 'rgba(255, 252, 244, 0.85)';
    ctx.beginPath();
    ctx.arc(wx + 66 + cloudShift, wy + 78, 16, 0, Math.PI * 2);
    ctx.arc(wx + 84 + cloudShift, wy + 73, 20, 0, Math.PI * 2);
    ctx.arc(wx + 104 + cloudShift, wy + 79, 14, 0, Math.PI * 2);
    ctx.fill();

    // DIFFERENCE 1: Small songbird perched near right window mullion
    if (!hasDiff('window-bird')) {
      ctx.save();
      ctx.translate(252, 178);
      ctx.fillStyle = '#c85a3b';
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 7, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3d2c26';
      ctx.beginPath();
      ctx.arc(-8, -5, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2b84b';
      ctx.beginPath();
      ctx.moveTo(-13, -5);
      ctx.lineTo(-19, -3);
      ctx.lineTo(-13, -2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-9.5, -6, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3d2c26';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(8, 1);
      ctx.lineTo(17, -4);
      ctx.stroke();
      ctx.restore();
    }

    // Window mullions
    ctx.strokeStyle = '#6f5233';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(wx + ww / 2, wy);
    ctx.lineTo(wx + ww / 2, wy + wh);
    ctx.moveTo(wx, wy + 136);
    ctx.lineTo(wx + ww, wy + 136);
    ctx.stroke();
    ctx.restore();

    // Arch frame outline
    ctx.save();
    ctx.strokeStyle = '#61462b';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(wx, wy + wh);
    ctx.lineTo(wx, wy + 100);
    ctx.arc(wx + ww / 2, wy + 100, ww / 2, Math.PI, 0);
    ctx.lineTo(wx + ww, wy + wh);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Window sill
    ctx.fillStyle = '#8b6843';
    drawRoundedRect(ctx, wx - 16, wy + wh - 4, ww + 32, 16, 4);
    ctx.fill();
    ctx.fillStyle = '#a88157';
    ctx.fillRect(wx - 14, wy + wh - 4, ww + 28, 4);

    // Warm sunbeam falling across study
    ctx.save();
    const beam = ctx.createLinearGradient(180, 120, 380, 410);
    beam.addColorStop(0, 'rgba(255, 244, 200, 0.19)');
    beam.addColorStop(1, 'rgba(255, 244, 200, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(110, 120);
    ctx.lineTo(295, 120);
    ctx.lineTo(445, 440);
    ctx.lineTo(200, 440);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Hanging macrame plant top-left
    ctx.strokeStyle = '#b99f78';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(46, 0);
    ctx.lineTo(34, 78);
    ctx.moveTo(46, 0);
    ctx.lineTo(58, 78);
    ctx.stroke();
    ctx.fillStyle = '#c46a45';
    ctx.beginPath();
    ctx.moveTo(27, 74);
    ctx.lineTo(65, 74);
    ctx.lineTo(59, 102);
    ctx.lineTo(33, 102);
    ctx.closePath();
    ctx.fill();
    drawBotanicalLeaf(ctx, 44, 76, 36, 9, -2.3, '#4c7c4a', '#7eb06e');
    drawBotanicalLeaf(ctx, 48, 76, 38, 10, -0.7, '#3f6d40', '#70a362');
    drawBotanicalLeaf(ctx, 38, 80, 34, 8, 2.5, '#598b52', '#8dc07a');
    drawBotanicalLeaf(ctx, 56, 80, 34, 8, 0.65, '#477646', '#79ab6b');

    // Framed pressed-leaf print on right wall
    ctx.save();
    drawSoftShadow(ctx, 376, 174, 34, 42, 0.16);
    ctx.fillStyle = '#63472c';
    drawRoundedRect(ctx, 340, 94, 68, 86, 4);
    ctx.fill();
    ctx.fillStyle = '#f5ecd7';
    ctx.fillRect(347, 101, 54, 72);
    drawBotanicalLeaf(ctx, 374, 158, 36, 12, -Math.PI / 2, '#4a7b52', '#89b881');
    drawBotanicalLeaf(ctx, 374, 146, 22, 8, -2.2, '#5e9162', '#9ac791');
    drawBotanicalLeaf(ctx, 374, 146, 22, 8, -0.95, '#5e9162', '#9ac791');
    ctx.restore();

    // Wall specimen shelf (top-right)
    ctx.fillStyle = '#7c5a37';
    drawRoundedRect(ctx, 434, 134, 138, 12, 3);
    ctx.fill();
    ctx.fillStyle = '#5c4126';
    ctx.fillRect(448, 146, 10, 16);
    ctx.fillRect(544, 146, 10, 16);

    // Bottles on wall shelf
    drawBottle(ctx, 444, 92, 24, 42, 'rgba(210, 235, 225, 0.55)', '#d98a36', 0.65, '#f2e6c9');
    // DIFFERENCE 5: Middle bottle liquid & label color
    drawBottle(
      ctx,
      475,
      84,
      26,
      50,
      'rgba(210, 235, 225, 0.55)',
      hasDiff('shelf-bottle') ? '#c94f7c' : '#3ea378',
      0.72,
      hasDiff('shelf-bottle') ? '#d8e9ff' : '#f2e6c9'
    );
    drawBottle(ctx, 510, 98, 22, 36, 'rgba(210, 235, 225, 0.55)', '#5c8bc4', 0.55, '#f2e6c9');
    // Small brass compass on shelf
    ctx.fillStyle = '#d4a64c';
    ctx.beginPath();
    ctx.arc(548, 122, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8f1dd';
    ctx.beginPath();
    ctx.arc(548, 122, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b93f32';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(548, 116);
    ctx.lineTo(548, 128);
    ctx.stroke();

    // Wooden botanist desk
    drawWoodPlanks(ctx, 0, 312, W, 128, '#8a623c', 'rgba(54, 34, 18, 0.35)', 4);
    ctx.fillStyle = '#a4784d';
    ctx.fillRect(0, 312, W, 6);

    // Sleeping ginger cat on window sill / left desk corner
    ctx.save();
    drawSoftShadow(ctx, 146, 286, 44, 11, 0.25);
    // Tail
    ctx.strokeStyle = '#cf7a38';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(106, 276);
    ctx.quadraticCurveTo(86, 260, 108, 248);
    ctx.stroke();
    // Body
    ctx.fillStyle = '#db8540';
    ctx.beginPath();
    ctx.ellipse(138, 274, 36, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    // Stripes
    ctx.strokeStyle = '#a85a20';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(126, 258);
    ctx.quadraticCurveTo(132, 270, 124, 282);
    ctx.moveTo(140, 256);
    ctx.quadraticCurveTo(146, 268, 138, 282);
    ctx.stroke();
    // Head
    ctx.fillStyle = '#e4914c';
    ctx.beginPath();
    ctx.arc(170, 266, 17, 0, Math.PI * 2);
    ctx.fill();
    // Ears
    ctx.beginPath();
    ctx.moveTo(157, 255);
    ctx.lineTo(160, 241);
    ctx.lineTo(169, 251);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(172, 251);
    ctx.lineTo(181, 241);
    ctx.lineTo(184, 255);
    ctx.closePath();
    ctx.fill();
    // Closed sleepy eyes
    ctx.strokeStyle = '#472814';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(166, 266, 3, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(176, 266, 3, 0.2, Math.PI - 0.2);
    ctx.stroke();
    // DIFFERENCE 2: Cat collar ribbon color & bell
    ctx.strokeStyle = hasDiff('cat-collar') ? '#3a88c8' : '#c83b3b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(153, 276);
    ctx.quadraticCurveTo(164, 282, 174, 277);
    ctx.stroke();
    ctx.fillStyle = hasDiff('cat-collar') ? '#b6f0ff' : '#f4cf58';
    ctx.beginPath();
    ctx.arc(164, 282, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Brass microscope (left-foreground on desk)
    ctx.save();
    drawSoftShadow(ctx, 84, 386, 36, 9, 0.28);
    ctx.fillStyle = '#b98d3c';
    drawRoundedRect(ctx, 52, 374, 62, 12, 4);
    ctx.fill();
    ctx.strokeStyle = '#8b6423';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(96, 374);
    ctx.quadraticCurveTo(114, 344, 92, 316);
    ctx.stroke();
    // Microscope tube
    ctx.save();
    ctx.translate(82, 314);
    ctx.rotate(-0.42);
    ctx.fillStyle = '#ddb257';
    drawRoundedRect(ctx, -9, -36, 18, 54, 4);
    ctx.fill();
    ctx.fillStyle = '#4d3a1f';
    ctx.fillRect(-10, -40, 20, 7);
    ctx.fillRect(-7, 16, 14, 8);
    ctx.restore();
    // Stage plate
    ctx.fillStyle = '#3a2d22';
    ctx.fillRect(62, 348, 36, 5);
    ctx.restore();

    // Open botanical field journal (center desk)
    ctx.save();
    drawSoftShadow(ctx, 294, 372, 92, 34, 0.24);
    // Cover
    ctx.fillStyle = '#4a3222';
    drawRoundedRect(ctx, 200, 326, 188, 86, 6);
    ctx.fill();
    // Left page
    ctx.fillStyle = '#f6ecd3';
    drawRoundedRect(ctx, 207, 331, 85, 76, 3);
    ctx.fill();
    // Right page
    ctx.fillStyle = '#efe3c6';
    drawRoundedRect(ctx, 296, 331, 85, 76, 3);
    ctx.fill();
    // Spine crease
    ctx.fillStyle = 'rgba(72, 48, 28, 0.25)';
    ctx.fillRect(291, 331, 6, 76);

    // Handwritten lines on left page
    ctx.fillStyle = 'rgba(84, 60, 42, 0.45)';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(216, 342 + i * 10, 62 - (i % 2) * 14, 2.2);
    }

    // Botanical drawing on right page
    drawBotanicalLeaf(ctx, 332, 392, 34, 9, -1.65, '#4c7b4d', '#86b57e');
    drawBotanicalLeaf(ctx, 332, 378, 24, 7, -2.35, '#5b8f5a', '#95c48c');
    drawBotanicalLeaf(ctx, 332, 376, 24, 7, -0.85, '#5b8f5a', '#95c48c');
    // DIFFERENCE 4: Bookmark ribbon & extra flower on journal
    if (!hasDiff('journal-bookmark')) {
      ctx.fillStyle = '#c43b3b';
      ctx.beginPath();
      ctx.moveTo(304, 331);
      ctx.lineTo(313, 331);
      ctx.lineTo(313, 420);
      ctx.lineTo(308.5, 412);
      ctx.lineTo(304, 420);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#d49a2a';
      ctx.beginPath();
      ctx.arc(332, 353, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.arc(332, 353, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Terracotta potted cactus & fern (right side of desk)
    ctx.save();
    drawSoftShadow(ctx, 474, 344, 38, 10, 0.25);
    // Cactus body
    ctx.fillStyle = '#477d4b';
    drawRoundedRect(ctx, 456, 248, 32, 62, 15);
    ctx.fill();
    drawRoundedRect(ctx, 439, 266, 18, 28, 8);
    ctx.fill();
    drawRoundedRect(ctx, 486, 260, 17, 26, 8);
    ctx.fill();
    // Ribs
    ctx.strokeStyle = '#6ba368';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(466, 252);
    ctx.lineTo(466, 306);
    ctx.moveTo(478, 252);
    ctx.lineTo(478, 306);
    ctx.stroke();

    // DIFFERENCE 3: Pink cactus flower bloom on top
    if (!hasDiff('cactus-bloom')) {
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - 0.3;
        ctx.fillStyle = '#e86f8c';
        ctx.beginPath();
        ctx.ellipse(472 + Math.cos(a) * 6, 244 + Math.sin(a) * 5, 5.5, 3.5, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ffd966';
      ctx.beginPath();
      ctx.arc(472, 244, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Terracotta pot
    ctx.fillStyle = '#c4643f';
    ctx.beginPath();
    ctx.moveTo(446, 304);
    ctx.lineTo(498, 304);
    ctx.lineTo(490, 346);
    ctx.lineTo(454, 346);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d67851';
    drawRoundedRect(ctx, 442, 297, 60, 11, 3);
    ctx.fill();
    ctx.restore();

    // Porcelain teacup on saucer (bottom-right)
    ctx.save();
    drawSoftShadow(ctx, 536, 392, 34, 10, 0.25);
    ctx.fillStyle = '#e9e2d2';
    ctx.beginPath();
    ctx.ellipse(536, 388, 32, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c4a668';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#f5f0e4';
    ctx.beginPath();
    ctx.moveTo(514, 360);
    ctx.lineTo(558, 360);
    ctx.quadraticCurveTo(555, 387, 536, 387);
    ctx.quadraticCurveTo(517, 387, 514, 360);
    ctx.fill();
    ctx.strokeStyle = '#f5f0e4';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(559, 372, 8, -1.2, 1.3);
    ctx.stroke();
    ctx.fillStyle = '#9e5d2e';
    ctx.beginPath();
    ctx.ellipse(536, 361, 19, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawPaperTexture(ctx, W, H, 0.04);
  },
};

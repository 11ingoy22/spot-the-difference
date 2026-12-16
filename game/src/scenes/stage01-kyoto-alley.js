import {
  applyAtmosphericFinish,
  createRng,
  drawArchitecturalWindow,
  drawCobblestones,
  drawFoliageCluster,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  drawWoodSurface,
  fillLinearRect,
} from '../art-primitives.js';

export const stage01KyotoAlley = {
  id: 'kyoto-alley',
  number: 1,
  tier: 'Apprentice',
  title: 'Kyoto Rainy Izakaya Alley',
  subtitle: '京都雨夜木町小巷',
  timeLimit: 120,
  differences: [
    { id: 'lantern-crest', label: '纹章灯笼：右侧第三盏红灯笼上的家纹符号' },
    { id: 'noren-flap', label: '暖帘分片：居酒屋门口靛蓝暖帘第3片底边白纹' },
    { id: 'vending-can', label: '贩卖机饮品：二排第4罐饮料由绿茶变为金罐咖啡' },
    { id: 'puddle-neon', label: '积水倒影：石板路水洼里的琥珀灯影色调差异' },
    { id: 'balcony-bonsai', label: '二楼松柏：左侧木阳台陶盆旁多出一盏小石灯笼' },
    { id: 'bike-reflector', label: '单车尾灯：停靠自行车后轮挡泥板上的红色反光片' },
    { id: 'utility-bird', label: '电线麻雀：远处高压横杆绝缘瓷瓶上的避雨小鸟' },
  ],
  render(ctx, activeDiffs) {
    const W = 840;
    const H = 560;
    const diff = (id) => activeDiffs.has(id);

    // 1. Rainy night indigo-slate sky with distant mist
    fillLinearRect(ctx, 0, 0, W, 330, [
      [0, '#0b1020'],
      [0.45, '#152039'],
      [0.82, '#24314d'],
      [1, '#39394a'],
    ]);

    // Distant Kyoto pagoda & city silhouettes in fog
    ctx.fillStyle = '#182136';
    ctx.fillRect(310, 175, 220, 160);
    // Distant five-story pagoda tiers
    for (let t = 0; t < 5; t++) {
      const py = 148 + t * 17;
      const pw = 34 + t * 9;
      ctx.fillStyle = '#12192b';
      ctx.beginPath();
      ctx.moveTo(418 - pw / 2 - 6, py + 7);
      ctx.quadraticCurveTo(418, py - 2, 418 + pw / 2 + 6, py + 7);
      ctx.lineTo(418 + pw / 2, py + 15);
      ctx.lineTo(418 - pw / 2, py + 15);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillRect(416, 124, 4, 28);

    // Distant warm window lights in alley depth
    const rngBg = createRng(1101);
    for (let i = 0; i < 24; i++) {
      const wx = 322 + (i % 6) * 32 + rngBg() * 6;
      const wy = 195 + Math.floor(i / 6) * 28;
      ctx.fillStyle = rngBg() > 0.35 ? 'rgba(255, 196, 112, 0.45)' : 'rgba(110, 155, 210, 0.2)';
      ctx.fillRect(wx, wy, 11, 14);
    }

    // 2. Perspective wet cobblestone street (vanishing point around 420, 315)
    drawCobblestones(ctx, 0, 326, W, 234, {
      rows: 14,
      baseColor: '#191c26',
      stonePalette: ['#282e3d', '#222736', '#333b4f', '#2c3242', '#3c455c'],
      wetHighlight: true,
      seed: 912,
    });

    // Wet gutter curbs converging toward center alley
    ctx.fillStyle = '#1e222e';
    ctx.beginPath();
    ctx.moveTo(0, 455);
    ctx.lineTo(335, 330);
    ctx.lineTo(352, 330);
    ctx.lineTo(64, 560);
    ctx.lineTo(0, 560);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(W, 465);
    ctx.lineTo(505, 330);
    ctx.lineTo(488, 330);
    ctx.lineTo(765, 560);
    ctx.lineTo(W, 560);
    ctx.closePath();
    ctx.fill();

    // Iron storm drain grate on left curb
    ctx.save();
    ctx.fillStyle = '#151821';
    ctx.fillRect(142, 476, 56, 20);
    ctx.strokeStyle = '#3c4354';
    ctx.lineWidth = 2;
    ctx.strokeRect(142, 476, 56, 20);
    for (let gx = 148; gx < 194; gx += 6) {
      ctx.beginPath();
      ctx.moveTo(gx, 478);
      ctx.lineTo(gx - 2, 494);
      ctx.stroke();
    }
    ctx.restore();

    // Puddles reflecting warm izakaya & vending neon
    ctx.save();
    // Center puddle (DIFFERENCE 4: reflection hue & ripple highlight)
    ctx.beginPath();
    ctx.ellipse(416, 468, 92, 24, -0.04, 0, Math.PI * 2);
    ctx.clip();
    fillLinearRect(ctx, 320, 444, 196, 52, [
      [0, '#18243d'],
      [0.5, diff('puddle-neon') ? 'rgba(84, 214, 236, 0.55)' : 'rgba(245, 146, 66, 0.58)'],
      [1, '#151d30'],
    ]);
    ctx.strokeStyle = diff('puddle-neon') ? 'rgba(170, 245, 255, 0.65)' : 'rgba(255, 214, 140, 0.65)';
    ctx.lineWidth = 1.6;
    for (let r = 0; r < 5; r++) {
      ctx.beginPath();
      ctx.moveTo(356 + r * 14, 456 + r * 6);
      ctx.lineTo(436 + r * 8, 456 + r * 6);
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(180, 205, 240, 0.24)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(416, 468, 92, 24, -0.04, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Left Machiya two-story wooden townhouse
    drawWoodSurface(ctx, 0, 36, 332, 396, {
      planks: 18,
      vertical: true,
      baseColors: ['#2c1f19', '#34251d', '#251a15', '#3b2a21'],
      seed: 401,
    });

    // Tiled Kyoto kawara roof overhang (upper & lower eaves)
    const drawTiledEave = (x0, y0, x1, y1, tiles = 16) => {
      ctx.save();
      ctx.fillStyle = '#1b202b';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x1, y1 + 22);
      ctx.lineTo(x0, y0 + 28);
      ctx.closePath();
      ctx.fill();

      for (let i = 0; i < tiles; i++) {
        const t0 = i / tiles;
        const t1 = (i + 1) / tiles;
        const tx = x0 + (x1 - x0) * t0;
        const ty = y0 + (y1 - y0) * t0;
        const tw = (x1 - x0) / tiles;
        ctx.strokeStyle = '#394257';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx, ty + 24 * (1 - t0 * 0.2));
        ctx.stroke();
        ctx.fillStyle = '#4a556e';
        ctx.beginPath();
        ctx.arc(tx + tw * 0.5, ty + 23 * (1 - (t0 + t1) * 0.1), 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };
    drawTiledEave(0, 34, 350, 126, 17);
    drawTiledEave(0, 198, 346, 246, 16);

    // Upper floor lattice windows & wooden balcony rail
    drawArchitecturalWindow(ctx, 36, 92, 92, 86, {
      frameColor: '#1f1510',
      lit: true,
      litColor: '#f6c270',
      cols: 4,
      rows: 3,
    });
    drawArchitecturalWindow(ctx, 168, 118, 84, 72, {
      frameColor: '#1f1510',
      lit: true,
      litColor: '#e8a85a',
      cols: 4,
      rows: 3,
    });

    // Wooden balcony balustrade
    ctx.fillStyle = '#3f2b20';
    ctx.fillRect(24, 152, 244, 6);
    ctx.fillRect(24, 182, 244, 7);
    for (let bx = 30; bx <= 262; bx += 12) {
      ctx.fillRect(bx, 156, 4, 27);
    }

    // Potted pine bonsai on balcony ledge + DIFFERENCE 5: Mini stone toro lantern beside bonsai
    ctx.fillStyle = '#824632';
    ctx.fillRect(132, 169, 24, 14);
    drawFoliageCluster(ctx, 144, 158, 18, 12, ['#1e3d2b', '#2b573c', '#3d734f'], 24, 321);
    if (!diff('balcony-bonsai')) {
      // Mini stone lantern on balcony rail
      ctx.fillStyle = '#9aa0ad';
      ctx.fillRect(108, 176, 14, 6);
      ctx.fillRect(112, 167, 6, 9);
      ctx.fillStyle = '#ffd984';
      ctx.fillRect(113.5, 169, 3, 4);
      ctx.fillStyle = '#878d99';
      ctx.beginPath();
      ctx.moveTo(105, 167);
      ctx.lineTo(115, 160);
      ctx.lineTo(125, 167);
      ctx.closePath();
      ctx.fill();
    }

    // Ground floor left: Glowing Japanese retro drink vending machine
    ctx.save();
    drawSoftShadow(ctx, 76, 466, 56, 14, 0.45);
    ctx.fillStyle = '#cfd7e3';
    drawRoundedRect(ctx, 22, 266, 102, 194, 5);
    ctx.fill();
    ctx.fillStyle = '#b93832';
    ctx.fillRect(22, 266, 102, 24);
    ctx.fillStyle = '#fff5e4';
    ctx.fillRect(32, 274, 56, 7);

    // Vending display window with 3 shelves of tiny drink cans
    ctx.fillStyle = '#eef7ff';
    ctx.fillRect(30, 298, 86, 86);
    drawRadialGlow(ctx, 73, 340, 10, 88, 'rgba(185, 228, 255, 0.28)', 'rgba(185, 228, 255, 0)');
    const canColors = [
      ['#d63e38', '#d63e38', '#2e7bc4', '#3d9956', '#e68a2e', '#6f4ca8'],
      ['#2e7bc4', '#3bb0ba', '#d63e38', '#3d9956', '#f0c246', '#c94c78'],
      ['#784f33', '#784f33', '#e09f3e', '#2e7bc4', '#449e5d', '#d63e38'],
    ];
    for (let row = 0; row < 3; row++) {
      const sy = 304 + row * 27;
      ctx.fillStyle = '#8d99ab';
      ctx.fillRect(32, sy + 18, 82, 4);
      for (let col = 0; col < 6; col++) {
        const cx = 35 + col * 13.2;
        let cColor = canColors[row][col];
        // DIFFERENCE 3: Row 1, Col 3 can swaps green tea -> bright gold coffee can with black stripe
        if (row === 1 && col === 3 && diff('vending-can')) {
          cColor = '#ffbe2e';
        }
        ctx.fillStyle = cColor;
        drawRoundedRect(ctx, cx, sy + 3, 9.5, 14.5, 2);
        ctx.fill();
        ctx.fillStyle = row === 1 && col === 3 && diff('vending-can') ? '#1c1815' : 'rgba(255,255,255,0.65)';
        ctx.fillRect(cx + 1.5, sy + 7, 6.5, 3);
      }
    }
    // Coin slot & pickup flap
    ctx.fillStyle = '#252b36';
    ctx.fillRect(94, 394, 18, 26);
    ctx.fillStyle = '#4df0a6';
    ctx.fillRect(98, 398, 10, 5);
    ctx.fillStyle = '#202630';
    drawRoundedRect(ctx, 34, 428, 78, 22, 3);
    ctx.fill();
    ctx.restore();

    // Parked commuter bicycle beside vending machine
    ctx.save();
    drawSoftShadow(ctx, 212, 452, 62, 11, 0.4);
    ctx.strokeStyle = '#99a8bd';
    ctx.lineWidth = 3;
    // Wheels
    ctx.beginPath();
    ctx.arc(174, 424, 23, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(246, 420, 23, 0, Math.PI * 2);
    ctx.stroke();
    // Spokes
    ctx.strokeStyle = 'rgba(190, 208, 230, 0.35)';
    ctx.lineWidth = 1;
    for (let a = 0; a < 8; a++) {
      const ang = (a * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(174 - Math.cos(ang) * 21, 424 - Math.sin(ang) * 21);
      ctx.lineTo(174 + Math.cos(ang) * 21, 424 + Math.sin(ang) * 21);
      ctx.moveTo(246 - Math.cos(ang) * 21, 420 - Math.sin(ang) * 21);
      ctx.lineTo(246 + Math.cos(ang) * 21, 420 + Math.sin(ang) * 21);
      ctx.stroke();
    }
    // Frame
    ctx.strokeStyle = '#4b869e';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(174, 424);
    ctx.lineTo(204, 422);
    ctx.lineTo(226, 392);
    ctx.lineTo(188, 395);
    ctx.closePath();
    ctx.moveTo(226, 392);
    ctx.lineTo(246, 420);
    ctx.moveTo(223, 382);
    ctx.lineTo(232, 378);
    ctx.stroke();
    // Seat & wire basket
    ctx.fillStyle = '#3b261c';
    ctx.fillRect(181, 389, 15, 5);
    ctx.strokeStyle = '#c8d2e0';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(233, 380, 18, 16);
    // DIFFERENCE 6: Red rear fender reflector on back wheel
    if (!diff('bike-reflector')) {
      ctx.fillStyle = '#ff3d3d';
      ctx.beginPath();
      ctx.arc(151, 412, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffd2cf';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();

    // 4. Right Building: Traditional Wooden Izakaya with Shoji Doors, Noren Curtain & Chochin Lanterns
    drawWoodSurface(ctx, 508, 28, 332, 418, {
      planks: 16,
      vertical: true,
      baseColors: ['#33221a', '#3d291f', '#2b1c15', '#452f24'],
      seed: 702,
    });
    drawTiledEave(486, 128, W, 38, 17);
    drawTiledEave(492, 246, W, 198, 16);

    // Upper shoji windows on right building
    drawArchitecturalWindow(ctx, 566, 122, 86, 72, {
      frameColor: '#221610',
      lit: true,
      litColor: '#ffca7a',
      cols: 4,
      rows: 3,
    });
    drawArchitecturalWindow(ctx, 692, 92, 102, 88, {
      frameColor: '#221610',
      lit: false,
      glassTop: '#24344d',
      glassBot: '#182233',
      cols: 4,
      rows: 3,
    });

    // Glowing warm sliding shoji doorway of Izakaya
    ctx.save();
    fillLinearRect(ctx, 558, 278, 178, 168, [
      [0, '#ffd485'],
      [0.65, '#f2a44c'],
      [1, '#c9712c'],
    ]);
    drawRadialGlow(ctx, 646, 355, 16, 175, 'rgba(255, 188, 92, 0.34)', 'rgba(255, 188, 92, 0)');
    // Shoji wooden lattice bars
    ctx.strokeStyle = '#3b2417';
    ctx.lineWidth = 3;
    ctx.strokeRect(558, 278, 178, 168);
    for (let sx = 580; sx < 736; sx += 22) {
      ctx.beginPath();
      ctx.moveTo(sx, 278);
      ctx.lineTo(sx, 446);
      ctx.stroke();
    }
    for (let sy = 304; sy < 446; sy += 24) {
      ctx.beginPath();
      ctx.moveTo(558, sy);
      ctx.lineTo(736, sy);
      ctx.stroke();
    }
    ctx.restore();

    // Indigo Noren split curtain hanging over Izakaya entrance
    ctx.save();
    ctx.strokeStyle = '#5c3b24';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(550, 274);
    ctx.lineTo(744, 274);
    ctx.stroke();

    for (let f = 0; f < 4; f++) {
      const fx = 558 + f * 45;
      ctx.fillStyle = '#1f365c';
      ctx.fillRect(fx, 276, 41, 64);
      ctx.strokeStyle = '#13233d';
      ctx.lineWidth = 1;
      ctx.strokeRect(fx, 276, 41, 64);

      // Circular white crest on each noren panel
      ctx.strokeStyle = '#f4efe4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(fx + 20.5, 304, 10, 0, Math.PI * 2);
      ctx.stroke();

      // Bottom wave border + DIFFERENCE 2: 3rd flap (f === 2) missing double white wave bar
      if (!(f === 2 && diff('noren-flap'))) {
        ctx.fillStyle = '#f4efe4';
        ctx.fillRect(fx + 4, 329, 33, 2.5);
        ctx.fillRect(fx + 4, 334, 33, 2);
      }
    }
    ctx.restore();

    // Row of 4 glowing red Chochin lanterns under right eave
    const lanternPositions = [
      [534, 258],
      [602, 252],
      [674, 245],
      [752, 238],
    ];
    lanternPositions.forEach(([lx, ly], idx) => {
      drawRadialGlow(ctx, lx, ly + 18, 4, 42, 'rgba(255, 118, 64, 0.36)', 'rgba(255, 118, 64, 0)');
      ctx.fillStyle = '#1b1615';
      ctx.fillRect(lx - 8, ly - 2, 16, 5);
      ctx.fillStyle = '#e03e2d';
      ctx.beginPath();
      ctx.ellipse(lx, ly + 18, 15, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      // Horizontal ribs
      ctx.strokeStyle = 'rgba(60, 14, 10, 0.45)';
      ctx.lineWidth = 1.1;
      for (let ry = -12; ry <= 12; ry += 6) {
        ctx.beginPath();
        ctx.moveTo(lx - 13, ly + 18 + ry);
        ctx.lineTo(lx + 13, ly + 18 + ry);
        ctx.stroke();
      }
      ctx.fillStyle = '#1b1615';
      ctx.fillRect(lx - 7, ly + 36, 14, 4);

      // Calligraphic crest on lantern + DIFFERENCE 1: 3rd lantern (idx === 2) motif differs
      ctx.strokeStyle = '#fff1d6';
      ctx.lineWidth = 2.2;
      if (idx === 2 && diff('lantern-crest')) {
        // Triangle crest instead of vertical diamond/cross
        ctx.beginPath();
        ctx.moveTo(lx, ly + 10);
        ctx.lineTo(lx + 7, ly + 24);
        ctx.lineTo(lx - 7, ly + 24);
        ctx.closePath();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(lx, ly + 9);
        ctx.lineTo(lx, ly + 27);
        ctx.moveTo(lx - 6, ly + 16);
        ctx.lineTo(lx + 6, ly + 16);
        ctx.stroke();
      }
    });

    // Sake barrels & wooden menu stand outside Izakaya (right foreground)
    ctx.save();
    drawSoftShadow(ctx, 782, 474, 48, 14, 0.45);
    const drawSakeBarrel = (bx, by) => {
      ctx.fillStyle = '#d9c396';
      drawRoundedRect(ctx, bx, by, 44, 48, 8);
      ctx.fill();
      ctx.strokeStyle = '#263829';
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(bx + 2, by + 9 + i * 10);
        ctx.lineTo(bx + 42, by + 9 + i * 10);
        ctx.stroke();
      }
      ctx.fillStyle = '#f7f2e6';
      ctx.fillRect(bx + 11, by + 13, 22, 22);
      ctx.fillStyle = '#1f1b18';
      ctx.fillRect(bx + 19, by + 17, 6, 14);
    };
    drawSakeBarrel(748, 424);
    drawSakeBarrel(794, 428);
    drawSakeBarrel(770, 378);
    ctx.restore();

    // 5. Overhead utility pole, transformer & tangled Kyoto telephone wires
    ctx.save();
    ctx.fillStyle = '#1e222e';
    ctx.fillRect(298, 62, 11, 272);
    // Crossbars & ceramic insulators
    ctx.fillRect(272, 86, 62, 5);
    ctx.fillRect(278, 112, 50, 4);
    ctx.fillStyle = '#9fb0c7';
    for (const ix of [278, 290, 316, 328]) {
      ctx.fillRect(ix, 81, 4, 6);
    }

    // DIFFERENCE 7: Little sparrow perched on top crossbar right side
    if (!diff('utility-bird')) {
      ctx.fillStyle = '#141821';
      ctx.beginPath();
      ctx.ellipse(324, 76, 6.5, 4.2, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(329, 73, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#141821';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(318, 78);
      ctx.lineTo(312, 81);
      ctx.stroke();
    }

    // Swooping overhead cables
    ctx.strokeStyle = 'rgba(15, 19, 28, 0.85)';
    ctx.lineWidth = 1.6;
    const wires = [
      [0, 44, 278, 84, 540, 52],
      [0, 62, 290, 84, 680, 24],
      [318, 84, 430, 118, W, 64],
      [282, 113, 410, 146, W, 98],
    ];
    for (const [x0, y0, cx, cy, x1, y1] of wires) {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.stroke();
    }
    ctx.restore();

    // Subtle diagonal rain streaks across scene
    ctx.save();
    const rainRng = createRng(7744);
    ctx.strokeStyle = 'rgba(195, 220, 255, 0.12)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 130; i++) {
      const rx = rainRng() * W;
      const ry = rainRng() * H;
      const len = 10 + rainRng() * 16;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 3, ry + len);
      ctx.stroke();
    }
    ctx.restore();

    applyAtmosphericFinish(ctx, W, H, 0.28);
  },
};

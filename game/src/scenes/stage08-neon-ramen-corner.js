import {
  applyAtmosphericFinish,
  createRng,
  drawArchitecturalWindow,
  drawBrickWall,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  fillLinearRect,
} from '../art-primitives.js';

export const stage08NeonRamenCorner = {
  id: 'neon-ramen-corner',
  number: 8,
  tier: 'Master',
  title: 'Neon Ramen & Retro Arcade Corner',
  subtitle: '霓虹街角拉面屋与电玩厅',
  timeLimit: 155,
  differences: [
    { id: 'neon-bowl-chopsticks', label: '屋顶霓虹碗：拉面店顶层霓虹大碗上方的发光筷子角度与颜色' },
    { id: 'arcade-screen', label: '街机屏幕：右侧玻璃窗内第2台街机画面由太空飞船变为粉色方块' },
    { id: 'traffic-signal', label: '街口红绿灯：电线杆悬臂信号灯由绿灯亮变为红灯亮' },
    { id: 'counter-stool', label: '吧台圆凳：拉面窗口前第3张红色高脚圆凳缺失' },
    { id: 'ac-fan-grille', label: '外机风扇：二楼外墙空调主机风扇网罩内的扇叶配色' },
    { id: 'manhole-crest', label: '铸铁井盖：潮湿柏油路前景圆井盖中央的几何星纹' },
    { id: 'wall-poster', label: '街角海报：砖墙中柱张贴的复古电影海报底部色带' },
    { id: 'menu-placard', label: '手写木牌：拉面屋檐下第4块木菜单牌变为红底特选牌' },
    { id: 'soda-crate', label: '汽水周转箱：店侧叠放的蓝色塑料箱顶层多出一瓶橘子汽水' },
    { id: 'asphalt-reflection', label: '路面霓虹影：右前景湿路面里的品红电玩倒影变为翠绿色' },
  ],
  render(ctx, activeDiffs) {
    const W = 840;
    const H = 560;
    const diff = (id) => activeDiffs.has(id);

    // 1. Electric twilight urban sky
    fillLinearRect(ctx, 0, 0, W, 390, [
      [0, '#090b1a'],
      [0.5, '#131833'],
      [1, '#1e2240'],
    ]);

    // Background high-rise towers with grid of lit office windows
    const bgTowers = [
      [18, 44, 108, 220, '#0e1326'],
      [708, 32, 118, 230, '#0f1529'],
      [365, 22, 115, 180, '#0c1121'],
    ];
    const winRng = createRng(8801);
    for (const [tx, ty, tw, th, tc] of bgTowers) {
      ctx.fillStyle = tc;
      ctx.fillRect(tx, ty, tw, th);
      for (let wy = ty + 10; wy < ty + th - 14; wy += 12) {
        for (let wx = tx + 8; wx < tx + tw - 12; wx += 13) {
          if (winRng() > 0.42) {
            ctx.fillStyle = winRng() > 0.3 ? 'rgba(130, 210, 255, 0.25)' : 'rgba(255, 206, 130, 0.3)';
            ctx.fillRect(wx, wy, 7, 7);
          }
        }
      }
    }

    // 2. Corner Two-Story Tiled & Brick Urban Building (x: 92..748, y: 112..434)
    drawBrickWall(ctx, 96, 120, 648, 314, {
      brickW: 22,
      brickH: 9,
      mortar: '#1a1821',
      palette: ['#3d333b', '#332b33', '#473a42', '#2d262e'],
      seed: 808,
    });
    // Concrete floor slabs & parapet
    ctx.fillStyle = '#4e5263';
    ctx.fillRect(90, 114, 660, 10);
    ctx.fillRect(90, 256, 660, 10);

    // Central structural pillar dividing Ramen Shop (left) & Retro Arcade (right)
    ctx.fillStyle = '#393d4d';
    ctx.fillRect(402, 124, 38, 312);

    // Vintage Posters pasted on central pillar + DIFFERENCE 7
    ctx.fillStyle = '#f2e8d5';
    ctx.fillRect(408, 304, 26, 38);
    ctx.fillStyle = '#d93848';
    ctx.beginPath();
    ctx.arc(421, 319, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = diff('wall-poster') ? '#2ecc71' : '#24344d';
    ctx.fillRect(408, 332, 26, 10);

    ctx.fillStyle = '#ffd859';
    ctx.fillRect(409, 350, 24, 30);
    ctx.fillStyle = '#1f2430';
    ctx.fillRect(412, 355, 18, 12);

    // Second-floor apartment windows & Exterior AC Compressor Units
    drawArchitecturalWindow(ctx, 138, 152, 78, 72, { frameColor: '#222633', lit: true, litColor: '#ffd28a', cols: 3, rows: 2 });
    drawArchitecturalWindow(ctx, 294, 152, 78, 72, { frameColor: '#222633', lit: false, cols: 3, rows: 2 });
    drawArchitecturalWindow(ctx, 474, 152, 86, 72, { frameColor: '#222633', lit: true, litColor: '#96e6ff', cols: 3, rows: 2 });
    drawArchitecturalWindow(ctx, 622, 152, 84, 72, { frameColor: '#222633', lit: false, cols: 3, rows: 2 });

    // Exterior AC Unit mounted at (232, 174) + DIFFERENCE 5: Fan hub/blade highlight
    const drawAcUnit = (ax, ay, altFan) => {
      ctx.fillStyle = '#cfd5e0';
      drawRoundedRect(ctx, ax, ay, 48, 34, 3);
      ctx.fill();
      ctx.fillStyle = '#252a36';
      ctx.beginPath();
      ctx.arc(ax + 18, ay + 17, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = altFan ? '#ff6b6b' : '#7f8fa6';
      for (let b = 0; b < 3; b++) {
        const ba = (b * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.ellipse(ax + 18 + Math.cos(ba) * 5, ay + 17 + Math.sin(ba) * 5, 5, 2.5, ba, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#57606f';
      ctx.lineWidth = 1;
      ctx.strokeRect(ax + 34, ay + 6, 10, 22);
    };
    drawAcUnit(230, 176, diff('ac-fan-grille'));
    drawAcUnit(570, 176, false);

    // Rooftop Neon Ramen Bowl Sign (left roof, x: 180..310, y: 42..114)
    ctx.save();
    // Scaffolding frame
    ctx.strokeStyle = '#383e4f';
    ctx.lineWidth = 2;
    ctx.strokeRect(182, 52, 126, 62);
    drawRadialGlow(ctx, 245, 80, 10, 86, 'rgba(255, 92, 142, 0.35)', 'rgba(255, 92, 142, 0)');
    // Neon bowl arc
    ctx.strokeStyle = '#ff4d79';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(245, 82, 26, 0, Math.PI);
    ctx.closePath();
    ctx.stroke();
    // Neon wavy noodles
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(226, 76);
    ctx.quadraticCurveTo(236, 68, 246, 76);
    ctx.quadraticCurveTo(256, 84, 264, 76);
    ctx.stroke();
    // DIFFERENCE 1: Glowing chopsticks above neon ramen bowl
    ctx.strokeStyle = diff('neon-bowl-chopsticks') ? '#4df0ff' : '#ff9f43';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    if (!diff('neon-bowl-chopsticks')) {
      ctx.moveTo(232, 60);
      ctx.lineTo(274, 54);
      ctx.moveTo(232, 66);
      ctx.lineTo(274, 63);
    } else {
      ctx.moveTo(216, 54);
      ctx.lineTo(258, 62);
      ctx.moveTo(216, 62);
      ctx.lineTo(258, 67);
    }
    ctx.stroke();
    ctx.restore();

    // Vertical Neon "ARCADE" Sign mounted on right facade edge
    ctx.save();
    drawRadialGlow(ctx, 762, 215, 8, 72, 'rgba(72, 232, 255, 0.38)', 'rgba(72, 232, 255, 0)');
    ctx.fillStyle = '#141829';
    drawRoundedRect(ctx, 748, 142, 28, 142, 5);
    ctx.fill();
    ctx.strokeStyle = '#48e8ff';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    const letters = ['A', 'R', 'C', 'A', 'D', 'E'];
    ctx.fillStyle = '#ff5ef7';
    ctx.font = '800 14px monospace';
    ctx.textAlign = 'center';
    letters.forEach((ch, idx) => {
      ctx.fillText(ch, 762, 165 + idx * 21);
    });
    ctx.restore();

    // 3. Ground Floor Left: Warm Open-Front Ramen Counter (x: 112..394, y: 274..434)
    ctx.save();
    fillLinearRect(ctx, 118, 284, 272, 150, [
      [0, '#ffcf7d'],
      [0.6, '#e69545'],
      [1, '#5c341d'],
    ]);
    drawRadialGlow(ctx, 254, 344, 20, 165, 'rgba(255, 188, 92, 0.32)', 'rgba(255, 188, 92, 0)');

    // Wooden menu placards hanging along upper counter beam + DIFFERENCE 8: 4th placard crimson
    for (let m = 0; m < 7; m++) {
      const mx = 134 + m * 36;
      const isSpecial = m === 3 && diff('menu-placard');
      ctx.fillStyle = isSpecial ? '#c92a2a' : '#e8CFA0';
      ctx.fillRect(mx, 288, 22, 42);
      ctx.fillStyle = isSpecial ? '#fff3bf' : '#2e1d12';
      ctx.fillRect(mx + 9, 294, 4, 28);
    }

    // Chef silhouette & rising steam behind counter
    ctx.fillStyle = '#2b1d19';
    ctx.beginPath();
    ctx.arc(236, 346, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f5f2eb';
    ctx.fillRect(225, 330, 22, 8);
    ctx.fillRect(220, 357, 32, 26);

    // Bowls on wooden bar counter
    ctx.fillStyle = '#754427';
    ctx.fillRect(114, 376, 280, 10);
    ctx.fillStyle = '#4a2916';
    ctx.fillRect(118, 386, 272, 48);
    for (const bx of [172, 246, 318]) {
      ctx.fillStyle = '#d63830';
      ctx.beginPath();
      ctx.arc(bx, 371, 11, 0, Math.PI);
      ctx.fill();
    }

    // Striped fabric canopy above ramen shop
    for (let s = 0; s < 8; s++) {
      ctx.fillStyle = s % 2 === 0 ? '#b8322b' : '#f2ead8';
      ctx.fillRect(112 + s * 35.5, 266, 35.5, 20);
    }

    // Row of 4 Retro Red Vinyl Counter Stools + DIFFERENCE 4: 3rd stool (idx === 2) missing
    for (let st = 0; st < 4; st++) {
      if (st === 2 && diff('counter-stool')) continue;
      const sx = 148 + st * 68;
      ctx.fillStyle = '#aeb8c7';
      ctx.fillRect(sx - 2, 404, 4, 36);
      ctx.fillRect(sx - 10, 438, 20, 3);
      ctx.fillStyle = '#d93838';
      drawRoundedRect(ctx, sx - 15, 396, 30, 10, 4);
      ctx.fill();
    }

    // Stacked Blue Plastic Soda Crates beside Ramen Shop (x: 56..96, y: 382..436)
    for (let cr = 0; cr < 2; cr++) {
      ctx.fillStyle = '#2266ab';
      ctx.fillRect(54, 396 + cr * 22, 40, 20);
      ctx.strokeStyle = '#54a0ff';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(56, 398 + cr * 22, 36, 16);
    }
    // DIFFERENCE 9: Glass orange soda bottle standing atop crate stack
    if (!diff('soda-crate')) {
      ctx.fillStyle = '#ff9f43';
      drawRoundedRect(ctx, 69, 376, 10, 20, 3);
      ctx.fill();
      ctx.fillStyle = '#ffeaa7';
      ctx.fillRect(72, 370, 4, 7);
    }
    ctx.restore();

    // 4. Ground Floor Right: Glass-Front Retro Game Center with 3 Glowing CRT Arcade Cabinets (x: 448..732)
    ctx.save();
    fillLinearRect(ctx, 452, 278, 276, 156, [
      [0, '#1a1236'],
      [1, '#2d1847'],
    ]);
    drawRadialGlow(ctx, 590, 355, 16, 155, 'rgba(224, 86, 253, 0.28)', 'rgba(72, 219, 251, 0)');

    // 3 CRT Arcade Cabinets inside window
    const cabColors = ['#48dbfb', '#ff6b81', '#feca57'];
    for (let c = 0; c < 3; c++) {
      const cx = 476 + c * 82;
      ctx.fillStyle = '#22283b';
      drawRoundedRect(ctx, cx, 312, 62, 120, 4);
      ctx.fill();
      // Lit marquee
      ctx.fillStyle = cabColors[c];
      ctx.fillRect(cx + 5, 317, 52, 12);
      // Glowing CRT screen
      ctx.fillStyle = '#0c1629';
      ctx.fillRect(cx + 8, 336, 46, 36);

      if (c === 1 && diff('arcade-screen')) {
        // DIFFERENCE 2: Middle cabinet shows bright pink puzzle blocks instead of green spaceship
        ctx.fillStyle = '#ff5ef7';
        ctx.fillRect(cx + 16, 346, 12, 12);
        ctx.fillRect(cx + 30, 354, 12, 12);
      } else {
        ctx.fillStyle = c === 1 ? '#2ed573' : '#70a1ff';
        ctx.beginPath();
        ctx.moveTo(cx + 31, 343);
        ctx.lineTo(cx + 42, 363);
        ctx.lineTo(cx + 20, 363);
        ctx.closePath();
        ctx.fill();
      }
      // Joystick deck
      ctx.fillStyle = '#3b4259';
      ctx.fillRect(cx + 4, 376, 54, 8);
    }

    // Storefront glass mullions & cyan neon border
    ctx.strokeStyle = '#48e8ff';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(452, 278, 276, 156);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(544, 278);
    ctx.lineTo(544, 434);
    ctx.moveTo(636, 278);
    ctx.lineTo(636, 434);
    ctx.stroke();
    ctx.restore();

    // Streetlight & Overhanging Traffic Signal Light (left street corner, x: 42, y: 128)
    ctx.save();
    ctx.fillStyle = '#252a38';
    ctx.fillRect(34, 88, 9, 354);
    ctx.fillRect(34, 132, 78, 6);
    // Traffic light housing
    ctx.fillStyle = '#181c26';
    drawRoundedRect(ctx, 64, 124, 58, 22, 9);
    ctx.fill();
    // 3 Signal bulbs (Red, Amber, Green) + DIFFERENCE 3: Red lit vs Green lit
    const redLit = diff('traffic-signal');
    ctx.fillStyle = redLit ? '#ff3838' : '#3d1e24';
    ctx.beginPath();
    ctx.arc(76, 135, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#42361c';
    ctx.beginPath();
    ctx.arc(93, 135, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = !redLit ? '#2ed573' : '#1b3b2b';
    ctx.beginPath();
    ctx.arc(110, 135, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. Wet Rain-Slicked Asphalt Intersection & Crosswalk (y: 434..560)
    fillLinearRect(ctx, 0, 434, W, 126, [
      [0, '#232736'],
      [0.3, '#181b26'],
      [1, '#0f111a'],
    ]);
    // Sidewalk curb
    ctx.fillStyle = '#484e61';
    ctx.fillRect(0, 434, W, 10);

    // Neon reflections on wet asphalt
    drawRadialGlow(ctx, 250, 495, 8, 110, 'rgba(255, 164, 72, 0.25)', 'rgba(255, 164, 72, 0)');
    // DIFFERENCE 10: Right foreground wet neon reflection color (magenta vs emerald green)
    drawRadialGlow(
      ctx,
      610,
      504,
      10,
      95,
      diff('asphalt-reflection') ? 'rgba(46, 230, 145, 0.42)' : 'rgba(255, 78, 225, 0.38)',
      'rgba(0,0,0,0)'
    );

    // White crosswalk stripes left-bottom
    ctx.fillStyle = 'rgba(235, 240, 248, 0.72)';
    for (let cw = 0; cw < 4; cw++) {
      ctx.beginPath();
      ctx.moveTo(28 + cw * 52, 488);
      ctx.lineTo(62 + cw * 52, 488);
      ctx.lineTo(44 + cw * 52, 548);
      ctx.lineTo(8 + cw * 52, 548);
      ctx.closePath();
      ctx.fill();
    }

    // Cast-Iron Circular Manhole Cover (center-right road, x: 428, y: 506)
    ctx.save();
    ctx.fillStyle = '#2d3345';
    ctx.beginPath();
    ctx.ellipse(428, 506, 42, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#535c75';
    ctx.lineWidth = 2;
    ctx.stroke();
    // DIFFERENCE 6: Center manhole emblem (golden star vs cyan ring)
    if (!diff('manhole-crest')) {
      ctx.strokeStyle = '#aeb8cc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(410, 506);
      ctx.lineTo(446, 506);
      ctx.moveTo(428, 496);
      ctx.lineTo(428, 516);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#70a1ff';
      ctx.beginPath();
      ctx.ellipse(428, 506, 14, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    applyAtmosphericFinish(ctx, W, H, 0.25);
  },
};

import {
  applyAtmosphericFinish,
  createRng,
  drawBrassGear,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  drawStar,
  drawWoodSurface,
  fillLinearRect,
} from '../art-primitives.js';

export const stage10MasterHorology = {
  id: 'master-horology',
  number: 10,
  tier: 'Grandmaster',
  title: 'Grandmaster Horology & Astrolabe Studio',
  subtitle: '大师精密钟表与星盘工坊',
  timeLimit: 180,
  differences: [
    { id: 'regulator-roman', label: '主标准钟：左侧落地钟表盘12点位置的蓝月相盘变为金太阳' },
    { id: 'barometer-needle', label: '水银气压计：左二雕花气压计表针指向右偏风暴区' },
    { id: 'star-chart-constellation', label: '星图蓝图：墙面深蓝天体图右上角多出一条连线星座' },
    { id: 'cuckoo-weight', label: '布谷鸟挂钟：右墙挂钟下方悬挂的第2枚松果铜锤缺失' },
    { id: 'gear-spokes', label: '中央大齿轮：工作台主擒纵铜轮的内部辐条与红宝石轴心' },
    { id: 'caliper-jaw', label: '游标卡尺：桌面左侧黄铜卡尺的滑块开合刻度位置不同' },
    { id: 'parts-tray-ruby', label: '零件分格盘：右侧九宫格木盒中格的蓝钢螺丝变为红宝石轴承' },
    { id: 'watch-dial-hand', label: '待修怀表盘：台面白色珐琅表盘内的小秒针表圈位置' },
    { id: 'oil-bottle-cap', label: '钟表油瓶：台面左上精密注油玻璃瓶的滴管帽颜色' },
    { id: 'shelf-metronome', label: '顶架节拍器：右上木架胡桃木节拍器的摆杆左右摆向反转' },
    { id: 'drawer-keyhole', label: '工作台抽屉：台面下方中间工具抽屉的黄铜锁孔护片缺失' },
    { id: 'astrolabe-ring', label: '桌面浑天仪：右前黄铜浑天仪球心的翡翠地球变为紫水晶球' },
  ],
  render(ctx, activeDiffs) {
    const W = 840;
    const H = 560;
    const diff = (id) => activeDiffs.has(id);

    // 1. Deep Prussian-walnut panelled horologist atelier wall
    fillLinearRect(ctx, 0, 0, W, 336, [
      [0, '#161924'],
      [0.55, '#212433'],
      [1, '#292220'],
    ]);
    // Wainscot molding panels
    ctx.strokeStyle = 'rgba(210, 175, 115, 0.12)';
    ctx.lineWidth = 2;
    for (let px = 18; px < W; px += 136) {
      ctx.strokeRect(px, 16, 122, 304);
    }

    drawRadialGlow(ctx, 430, 310, 20, 320, 'rgba(255, 198, 102, 0.22)', 'rgba(255, 198, 102, 0)');

    // 2. Left Master Regulator Grandfather Clock Face & Moon-Phase Arch (x: 42..166, y: 34..332)
    ctx.save();
    ctx.fillStyle = '#47281a';
    drawRoundedRect(ctx, 42, 48, 124, 286, 10);
    ctx.fill();
    ctx.strokeStyle = '#6e422c';
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 54, 112, 274);

    // Pendulum glass trunk with twin brass weights & gridiron pendulum
    ctx.fillStyle = '#1d120c';
    ctx.fillRect(62, 186, 84, 134);
    ctx.fillStyle = '#cfa044';
    ctx.fillRect(76, 204, 12, 44);
    ctx.fillRect(120, 222, 12, 44);
    ctx.strokeStyle = '#e5be62';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(104, 186);
    ctx.lineTo(104, 286);
    ctx.stroke();
    ctx.fillStyle = '#f0cb6e';
    ctx.beginPath();
    ctx.arc(104, 294, 15, 0, Math.PI * 2);
    ctx.fill();

    // Moon-phase arch above dial + DIFFERENCE 1: Deep blue moon phase vs Golden radiant sun
    ctx.fillStyle = diff('regulator-roman') ? '#6e2121' : '#14284d';
    ctx.beginPath();
    ctx.arc(104, 112, 34, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#ffd970';
    ctx.beginPath();
    ctx.arc(104, 94, 9, 0, Math.PI * 2);
    ctx.fill();
    if (!diff('regulator-roman')) {
      ctx.fillStyle = '#14284d';
      ctx.beginPath();
      ctx.arc(108, 92, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Main silvered regulator dial
    ctx.fillStyle = '#d4a648';
    ctx.beginPath();
    ctx.arc(104, 134, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7f1e1';
    ctx.beginPath();
    ctx.arc(104, 134, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1e1814';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(104 + Math.cos(a) * 29, 134 + Math.sin(a) * 29);
      ctx.lineTo(104 + Math.cos(a) * 34, 134 + Math.sin(a) * 34);
      ctx.stroke();
    }
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(104, 134);
    ctx.lineTo(88, 122);
    ctx.moveTo(104, 134);
    ctx.lineTo(125, 118);
    ctx.stroke();
    ctx.restore();

    // Carved Banjo Barometer on Wall (x: 196..258, y: 66..268)
    ctx.save();
    ctx.fillStyle = '#593320';
    drawRoundedRect(ctx, 212, 66, 30, 198, 14);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(227, 206, 34, 0, Math.PI * 2);
    ctx.fill();
    // Thermometer tube
    ctx.fillStyle = '#efe5cf';
    ctx.fillRect(221, 84, 12, 72);
    ctx.fillStyle = '#c93434';
    ctx.fillRect(225.5, 104, 3, 48);
    // Barometer dial + DIFFERENCE 2: Pointer needle angle left vs right
    ctx.fillStyle = '#d4a648';
    ctx.beginPath();
    ctx.arc(227, 206, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#faf3e3';
    ctx.beginPath();
    ctx.arc(227, 206, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b82e2e';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(227, 206);
    if (!diff('barometer-needle')) {
      ctx.lineTo(212, 194);
    } else {
      ctx.lineTo(243, 195);
    }
    ctx.stroke();
    ctx.restore();

    // 3. Center Framed Celestial & Escapement Blueprint (x: 288..568, y: 42..246)
    ctx.save();
    ctx.fillStyle = '#4f3321';
    drawRoundedRect(ctx, 286, 42, 284, 204, 5);
    ctx.fill();
    ctx.fillStyle = '#183a63';
    ctx.fillRect(296, 52, 264, 184);

    // Fine white coordinate grid on blueprint
    ctx.strokeStyle = 'rgba(180, 220, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let gx = 316; gx < 556; gx += 24) {
      ctx.beginPath();
      ctx.moveTo(gx, 52);
      ctx.lineTo(gx, 236);
      ctx.stroke();
    }
    for (let gy = 72; gy < 236; gy += 24) {
      ctx.beginPath();
      ctx.moveTo(296, gy);
      ctx.lineTo(560, gy);
      ctx.stroke();
    }

    // Escapement & zodiac circles on blueprint
    ctx.strokeStyle = 'rgba(225, 242, 255, 0.78)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(412, 144, 68, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(412, 144, 48, 0, Math.PI * 2);
    ctx.stroke();
    drawBrassGear(ctx, 412, 144, 34, 26, 14, 'rgba(225,242,255,0.12)', 'rgba(225,242,255,0.8)', 0.15, 5);

    // Constellation in top-right corner of blueprint + DIFFERENCE 3: Extra golden triangle constellation
    const stars = [
      [320, 78],
      [344, 68],
      [356, 92],
    ];
    ctx.strokeStyle = 'rgba(255, 236, 170, 0.7)';
    ctx.beginPath();
    ctx.moveTo(320, 78);
    ctx.lineTo(344, 68);
    ctx.lineTo(356, 92);
    ctx.stroke();
    for (const [sx, sy] of stars) {
      drawStar(ctx, sx, sy, 4, 4, 1.5, '#fff3c4');
    }

    if (!diff('star-chart-constellation')) {
      const rStars = [
        [504, 74],
        [534, 68],
        [542, 96],
        [516, 102],
      ];
      ctx.strokeStyle = '#ffd978';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(504, 74);
      ctx.lineTo(534, 68);
      ctx.lineTo(542, 96);
      ctx.lineTo(516, 102);
      ctx.closePath();
      ctx.stroke();
      for (const [sx, sy] of rStars) {
        drawStar(ctx, sx, sy, 4, 4.5, 1.6, '#ffe694');
      }
    }
    ctx.restore();

    // 4. Right Wall: Black Forest Cuckoo Clock & Upper Shelf with Metronome (x: 598..814)
    ctx.save();
    // Carved Cuckoo Clock (x: 602..682, y: 108..264)
    ctx.fillStyle = '#4f2e1d';
    ctx.beginPath();
    ctx.moveTo(596, 146);
    ctx.lineTo(642, 106);
    ctx.lineTo(688, 146);
    ctx.lineTo(676, 146);
    ctx.lineTo(676, 208);
    ctx.lineTo(608, 208);
    ctx.lineTo(608, 146);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#faf2e1';
    ctx.beginPath();
    ctx.arc(642, 174, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#241a14';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(642, 174);
    ctx.lineTo(642, 162);
    ctx.moveTo(642, 174);
    ctx.lineTo(652, 178);
    ctx.stroke();

    // Hanging chains & pine-cone brass weights + DIFFERENCE 4: 2nd pinecone weight missing
    const weights = [624, 642, 660];
    weights.forEach((wx, idx) => {
      ctx.strokeStyle = '#b89448';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(wx, 208);
      ctx.lineTo(wx, 252);
      ctx.stroke();
      if (idx === 1 && diff('cuckoo-weight')) return;
      ctx.fillStyle = '#c88d32';
      ctx.beginPath();
      ctx.ellipse(wx, 260, 5, 11, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Upper Right Shelf & Pyramid Metronome (x: 706..816, y: 128)
    ctx.fillStyle = '#5c3824';
    ctx.fillRect(704, 142, 114, 10);
    // Metronome pyramid
    ctx.fillStyle = '#6e3f26';
    ctx.beginPath();
    ctx.moveTo(736, 142);
    ctx.lineTo(754, 68);
    ctx.lineTo(768, 68);
    ctx.lineTo(786, 142);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#efe4ce';
    ctx.fillRect(755, 78, 12, 56);
    // Metronome swing arm + DIFFERENCE 10: angled left vs angled right
    ctx.strokeStyle = '#d9ad4e';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(761, 132);
    if (!diff('shelf-metronome')) {
      ctx.lineTo(743, 82);
    } else {
      ctx.lineTo(779, 82);
    }
    ctx.stroke();
    ctx.restore();

    // 5. Dense Horologist Workbench Surface & Under-Desk Tool Drawers (y: 326..560)
    // Tool drawers along front apron (y: 512..560)
    ctx.fillStyle = '#382115';
    ctx.fillRect(0, 508, W, 52);
    for (let d = 0; d < 3; d++) {
      const dx = 42 + d * 264;
      ctx.fillStyle = '#4a2c1c';
      ctx.fillRect(dx, 516, 232, 38);
      ctx.strokeStyle = '#24140d';
      ctx.lineWidth = 2;
      ctx.strokeRect(dx, 516, 232, 38);
      // Twin brass knobs
      ctx.fillStyle = '#d4a648';
      ctx.beginPath();
      ctx.arc(dx + 54, 535, 6, 0, Math.PI * 2);
      ctx.arc(dx + 178, 535, 6, 0, Math.PI * 2);
      ctx.fill();
      // Center brass keyhole escutcheon + DIFFERENCE 11: Middle drawer (d === 1) missing brass escutcheon
      if (!(d === 1 && diff('drawer-keyhole'))) {
        ctx.fillStyle = '#ecc260';
        drawRoundedRect(ctx, dx + 108, 527, 16, 17, 3);
        ctx.fill();
        ctx.fillStyle = '#1c110b';
        ctx.beginPath();
        ctx.arc(dx + 116, 533, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(dx + 114.8, 534, 2.4, 6);
      }
    }

    // Workbench oak surface + green jeweler's cutting mat
    drawWoodSurface(ctx, 0, 324, W, 186, {
      planks: 6,
      vertical: false,
      baseColors: ['#633f28', '#6e472d', '#573621'],
      seed: 1010,
    });
    ctx.fillStyle = '#1f4a3c';
    drawRoundedRect(ctx, 176, 344, 468, 146, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(215, 245, 232, 0.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(184, 352, 452, 130);

    // Watchmaker Precision Oil Bottle (top-left of desk, x: 74, y: 344) + DIFFERENCE 9: Cap color
    ctx.save();
    drawSoftShadow(ctx, 86, 398, 22, 7, 0.35);
    ctx.fillStyle = 'rgba(220, 242, 248, 0.48)';
    drawRoundedRect(ctx, 72, 360, 28, 36, 5);
    ctx.fill();
    ctx.fillStyle = '#e5a93b';
    drawRoundedRect(ctx, 75, 372, 22, 22, 3);
    ctx.fill();
    ctx.fillStyle = diff('oil-bottle-cap') ? '#3498db' : '#d63031';
    drawRoundedRect(ctx, 79, 345, 14, 16, 3);
    ctx.fill();
    ctx.restore();

    // Brass Vernier Caliper on left bench (x: 42..164, y: 432)
    ctx.save();
    ctx.fillStyle = '#cfa044';
    ctx.fillRect(38, 436, 126, 8);
    // Fixed left jaw
    ctx.beginPath();
    ctx.moveTo(38, 436);
    ctx.lineTo(38, 472);
    ctx.lineTo(49, 458);
    ctx.lineTo(49, 436);
    ctx.closePath();
    ctx.fill();
    // Sliding vernier jaw + DIFFERENCE 6: Jaw slid open at x=106 vs closed near x=68
    const jawX = diff('caliper-jaw') ? 114 : 72;
    ctx.fillStyle = '#ecc260';
    ctx.fillRect(jawX, 433, 24, 14);
    ctx.beginPath();
    ctx.moveTo(jawX, 444);
    ctx.lineTo(jawX, 472);
    ctx.lineTo(jawX + 11, 458);
    ctx.lineTo(jawX + 11, 444);
    ctx.closePath();
    ctx.fill();
    // Ruler ticks
    ctx.strokeStyle = '#5c4116';
    ctx.lineWidth = 1;
    for (let tx = 52; tx < 158; tx += 6) {
      ctx.beginPath();
      ctx.moveTo(tx, 436);
      ctx.lineTo(tx, 440);
      ctx.stroke();
    }
    ctx.restore();

    // Enamel Pocket Watch Dial Under Repair on Green Mat Left (x: 244, y: 416)
    ctx.save();
    drawSoftShadow(ctx, 244, 424, 42, 14, 0.35);
    ctx.fillStyle = '#d9ad4e';
    ctx.beginPath();
    ctx.arc(244, 416, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fcf8ee';
    ctx.beginPath();
    ctx.arc(244, 416, 33, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1c1815';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(244 + Math.cos(a) * 26, 416 + Math.sin(a) * 26);
      ctx.lineTo(244 + Math.cos(a) * 31, 416 + Math.sin(a) * 31);
      ctx.stroke();
    }
    // Sub-seconds subdial + DIFFERENCE 8: Subdial at 6 o'clock (244, 433) vs 9 o'clock (227, 416)
    const subX = diff('watch-dial-hand') ? 227 : 244;
    const subY = diff('watch-dial-hand') ? 416 : 433;
    ctx.strokeStyle = '#29629e';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(subX, subY, 8.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(subX, subY);
    ctx.lineTo(subX + 5, subY - 4);
    ctx.stroke();
    ctx.restore();

    // Complex Cluster of 10 Interlocking Brass Clockwork Gears on Center Mat (x: 335..485, y: 375..460)
    const gearCluster = [
      [342, 386, 22, 16, 12, '#b88635', 0.1, 4],
      [378, 376, 16, 12, 10, '#d9ad4e', 0.3, 0],
      [448, 382, 24, 18, 14, '#c8963e', 0.2, 5],
      [352, 446, 19, 14, 11, '#dfb456', 0.4, 3],
      [462, 444, 21, 15, 12, '#b58131', 0.25, 4],
      [418, 462, 14, 10, 9, '#ecc260', 0.1, 0],
    ];
    for (const [gx, gy, or, ir, teeth, col, rot, sp] of gearCluster) {
      drawBrassGear(ctx, gx, gy, or, ir, teeth, col, '#5e4014', rot, sp);
    }

    // Hero Center Escapement Wheel (x: 404, y: 416) + DIFFERENCE 5: Spokes & central jewel color
    drawBrassGear(
      ctx,
      404,
      416,
      36,
      28,
      16,
      '#f0c869',
      '#6b4918',
      0.12,
      diff('gear-spokes') ? 3 : 6
    );
    ctx.fillStyle = diff('gear-spokes') ? '#2ecc71' : '#e03444';
    ctx.beginPath();
    ctx.arc(404, 416, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // 9-Compartment Wooden Watchmaker Parts Tray (x: 516..622, y: 372..466)
    ctx.save();
    ctx.fillStyle = '#4f2f1d';
    ctx.fillRect(516, 372, 102, 92);
    const cellW = 30;
    const cellH = 26;
    const trayRng = createRng(1099);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const cx = 521 + c * 32;
        const cy = 377 + r * 28.5;
        ctx.fillStyle = '#29180f';
        ctx.fillRect(cx, cy, cellW, cellH);

        // Center compartment (r === 1, c === 1) + DIFFERENCE 7: Blued steel screws vs Bright ruby jewels
        const isCenter = r === 1 && c === 1;
        for (let p = 0; p < 5; p++) {
          const px = cx + 6 + (p % 3) * 8 + (trayRng() - 0.5) * 2;
          const py = cy + 7 + Math.floor(p / 3) * 10;
          if (isCenter) {
            ctx.fillStyle = diff('parts-tray-ruby') ? '#ff3b5c' : '#4895ef';
            ctx.beginPath();
            ctx.arc(px, py, 3.3, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = (r + c) % 2 === 0 ? '#e5be62' : '#c0c8d4';
            ctx.beginPath();
            ctx.arc(px, py, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
    ctx.restore();

    // Brass Armillary Sphere / Astrolabe on Right Workbench (x: 734, y: 416)
    ctx.save();
    drawSoftShadow(ctx, 734, 488, 44, 12, 0.44);
    ctx.fillStyle = '#b88635';
    drawRoundedRect(ctx, 704, 476, 60, 12, 4);
    ctx.fill();
    ctx.fillRect(730, 454, 8, 24);

    ctx.strokeStyle = '#e8bf60';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(734, 416, 38, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(734, 416, 36, 14, 0.45, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(734, 416, 36, 14, -0.45, 0, Math.PI * 2);
    ctx.stroke();

    // Central planetary gemstone + DIFFERENCE 12: Emerald green vs Amethyst purple sphere
    ctx.fillStyle = diff('astrolabe-ring') ? '#a55eea' : '#26de81';
    ctx.beginPath();
    ctx.arc(734, 416, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.arc(730, 412, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    applyAtmosphericFinish(ctx, W, H, 0.24);
  },
};

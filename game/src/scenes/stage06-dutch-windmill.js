import {
  applyAtmosphericFinish,
  createRng,
  drawArchitecturalWindow,
  drawBrickWall,
  drawCloudBank,
  drawFoliageCluster,
  drawRoundedRect,
  fillLinearRect,
} from '../art-primitives.js';

export const stage06DutchWindmill = {
  id: 'dutch-windmill',
  number: 6,
  tier: 'Detective',
  title: 'Dutch Windmill & Tulip Polder',
  subtitle: '荷兰风车与郁金香河岸',
  timeLimit: 145,
  differences: [
    { id: 'sail-cloth', label: '风车帆布：右上风车翼板的红褐色帆布收起仅剩木格' },
    { id: 'tulip-row', label: '郁金香花垄：左岸第3条花田垄由明黄色变为紫罗兰色' },
    { id: 'church-spire', label: '远方尖塔：地平线远处哥特教堂尖顶上的金色风向标' },
    { id: 'cottage-chimney', label: '农舍烟囱：右侧茅草屋砖烟囱飘出的炊烟与顶帽' },
    { id: 'sheep-black', label: '草地羊群：风车坡下吃草的第2只白绵羊变为黑脸羊' },
    { id: 'barge-barrel', label: '运河木驳船：河面平底船甲板上多出一只蓝色木桶' },
    { id: 'mill-balcony', label: '风车木廊：风车腰部环形木护栏左侧的斜撑木杆' },
    { id: 'bridge-lantern', label: '吊桥挂灯：白色荷兰木吊桥横梁中央悬挂的风灯' },
    { id: 'duck-trio', label: '河岸野鸭：前景水草边游动的绿头鸭队伍少了一只小鸭' },
  ],
  render(ctx, activeDiffs) {
    const W = 840;
    const H = 560;
    const diff = (id) => activeDiffs.has(id);

    // 1. Expansive Dutch polder sky with cumulus clouds
    fillLinearRect(ctx, 0, 0, W, 275, [
      [0, '#447bbd'],
      [0.52, '#7db2e3'],
      [0.88, '#c6e2f5'],
      [1, '#ebf5fa'],
    ]);
    drawCloudBank(ctx, 180, 92, 1.15, 'rgba(255,255,255,0.95)', 'rgba(168,198,225,0.62)', 601);
    drawCloudBank(ctx, 560, 74, 1.05, 'rgba(255,255,255,0.92)', 'rgba(168,198,225,0.58)', 602);
    drawCloudBank(ctx, 750, 148, 0.72, 'rgba(255,255,255,0.86)', 'rgba(168,198,225,0.5)', 603);

    // Distant village horizon tree line & church spire (x: 430)
    ctx.fillStyle = '#53785e';
    ctx.fillRect(0, 266, W, 14);
    drawFoliageCluster(ctx, 410, 264, 85, 14, ['#3e634b', '#4d785b', '#628f6f'], 38, 610);
    // Distant brick church spire
    ctx.fillStyle = '#5c4b47';
    ctx.fillRect(452, 232, 16, 38);
    ctx.beginPath();
    ctx.moveTo(450, 232);
    ctx.lineTo(460, 198);
    ctx.lineTo(470, 232);
    ctx.closePath();
    ctx.fill();
    // DIFFERENCE 3: Golden weathervane cross atop distant spire
    if (!diff('church-spire')) {
      ctx.strokeStyle = '#ffd55e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(460, 198);
      ctx.lineTo(460, 185);
      ctx.moveTo(455, 190);
      ctx.lineTo(465, 190);
      ctx.stroke();
    }

    // 2. Green polder meadow & perspective colorful Tulip Fields (left-center)
    fillLinearRect(ctx, 0, 274, W, 286, [
      [0, '#6ba358'],
      [0.45, '#558c46'],
      [1, '#3b6e34'],
    ]);

    // Perspective tulip rows converging toward (390, 274)
    const tulipBands = [
      { x0: -120, x1: -20, c: '#d9383a', hi: '#ff7070' },
      { x0: -20, x1: 75, c: '#f27830', hi: '#ffb066' },
      {
        x0: 75,
        x1: 170,
        c: diff('tulip-row') ? '#8848b8' : '#f2c430', // DIFFERENCE 2
        hi: diff('tulip-row') ? '#c58cf2' : '#fff08a',
      },
      { x0: 170, x1: 260, c: '#e04878', hi: '#ff94b8' },
      { x0: 260, x1: 345, c: '#d9383a', hi: '#ff7070' },
    ];
    const vx = 385;
    const vy = 276;
    const tulipRng = createRng(620);
    for (const band of tulipBands) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(vx + (band.x0 - vx) * 0.12, vy + 18);
      ctx.lineTo(vx + (band.x1 - vx) * 0.12, vy + 18);
      ctx.lineTo(band.x1, 515);
      ctx.lineTo(band.x0, 515);
      ctx.closePath();
      ctx.fillStyle = band.c;
      ctx.fill();
      ctx.clip();

      // Hundreds of individual textured tulip blossom dots in perspective
      for (let i = 0; i < 140; i++) {
        const t = tulipRng();
        const py = 294 + t * t * 220;
        const px = band.x0 - 40 + tulipRng() * 480;
        const r = 1.3 + t * 2.8;
        ctx.fillStyle = i % 3 === 0 ? '#2f5e2c' : band.hi;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. Winding Canal cutting from center horizon to right-bottom foreground
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(412, 276);
    ctx.lineTo(448, 276);
    ctx.quadraticCurveTo(510, 390, 840, 445);
    ctx.lineTo(840, 560);
    ctx.lineTo(315, 560);
    ctx.quadraticCurveTo(425, 420, 412, 276);
    ctx.closePath();
    ctx.clip();

    fillLinearRect(ctx, 300, 276, 540, 284, [
      [0, '#5a94bd'],
      [0.5, '#3b739c'],
      [1, '#244f73'],
    ]);
    // Water ripples
    const cRng = createRng(633);
    for (let ry = 286; ry < 556; ry += 5) {
      ctx.fillStyle = 'rgba(220, 242, 255, 0.22)';
      ctx.fillRect(340 + cRng() * 440, ry, 24 + cRng() * 54, 1.7);
    }
    ctx.restore();

    // Grassy canal bank edge
    ctx.strokeStyle = '#33592b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(412, 276);
    ctx.quadraticCurveTo(425, 420, 315, 560);
    ctx.stroke();

    // White Dutch Wooden Drawbridge (Ophaalbrug) over mid-canal (x: 410..488, y: 315)
    ctx.save();
    ctx.fillStyle = '#f5f2eb';
    ctx.fillRect(408, 326, 76, 7);
    ctx.fillRect(416, 286, 5, 46);
    ctx.fillRect(471, 286, 5, 46);
    ctx.fillRect(412, 286, 68, 5);
    ctx.strokeStyle = '#cfd6de';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(416, 288);
    ctx.lineTo(446, 326);
    ctx.moveTo(474, 288);
    ctx.lineTo(446, 326);
    ctx.stroke();
    // DIFFERENCE 8: Hanging brass bridge lantern suspended under top beam
    if (!diff('bridge-lantern')) {
      ctx.fillStyle = '#292522';
      ctx.fillRect(444, 291, 4, 5);
      ctx.fillStyle = '#ffcf5c';
      ctx.beginPath();
      ctx.arc(446, 299, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Wooden Canal Barge with Cargo (x: 485..595, y: 416)
    ctx.save();
    ctx.fillStyle = '#4f301e';
    ctx.beginPath();
    ctx.moveTo(482, 418);
    ctx.lineTo(596, 418);
    ctx.lineTo(582, 438);
    ctx.lineTo(496, 438);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8dcc8';
    ctx.fillRect(508, 405, 36, 14);
    ctx.fillStyle = '#a83b32';
    ctx.fillRect(506, 402, 40, 4);
    // Wooden cargo crate + DIFFERENCE 6: Extra blue barrel on barge bow
    ctx.fillStyle = '#9e703f';
    ctx.fillRect(548, 406, 18, 13);
    if (!diff('barge-barrel')) {
      ctx.fillStyle = '#2e6da4';
      drawRoundedRect(ctx, 569, 404, 13, 15, 3);
      ctx.fill();
      ctx.fillStyle = '#dce8f2';
      ctx.fillRect(569, 409, 13, 2);
    }
    ctx.restore();

    // Mallard Ducks swimming near foreground reeds + DIFFERENCE 9: 3rd duckling missing
    const ducks = [
      [426, 514, 1],
      [452, 520, 0.65],
      [470, 523, 0.65],
    ];
    ducks.forEach(([dx, dy, sc], idx) => {
      if (idx === 2 && diff('duck-trio')) return;
      ctx.save();
      ctx.translate(dx, dy);
      ctx.scale(sc, sc);
      ctx.fillStyle = sc === 1 ? '#786858' : '#e8c458';
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = sc === 1 ? '#1e5c42' : '#e8c458';
      ctx.beginPath();
      ctx.arc(8, -6, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2a830';
      ctx.fillRect(12, -7, 5, 2.5);
      ctx.restore();
    });

    // 4. Right Bank Thatched Brick Farmhouse Cottage (x: 612..815, y: 274..376)
    ctx.save();
    drawBrickWall(ctx, 628, 314, 154, 58, { brickW: 16, brickH: 7, seed: 640 });
    // Brick chimney + DIFFERENCE 4: Smoke puff & chimney pot cap
    ctx.fillStyle = '#6e3429';
    ctx.fillRect(742, 256, 16, 32);
    if (!diff('cottage-chimney')) {
      ctx.fillStyle = '#d9cbb8';
      ctx.fillRect(739, 252, 22, 5);
      ctx.fillStyle = 'rgba(245, 248, 252, 0.68)';
      ctx.beginPath();
      ctx.arc(754, 241, 7, 0, Math.PI * 2);
      ctx.arc(764, 232, 9, 0, Math.PI * 2);
      ctx.arc(777, 224, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    // Thick golden-brown thatched roof
    ctx.fillStyle = '#8c6d43';
    ctx.beginPath();
    ctx.moveTo(614, 320);
    ctx.lineTo(656, 268);
    ctx.lineTo(754, 268);
    ctx.lineTo(796, 320);
    ctx.closePath();
    ctx.fill();
    drawArchitecturalWindow(ctx, 648, 326, 28, 30, {
      frameColor: '#f5efe2',
      lit: true,
      shutters: { color: '#2b593f', leftOpen: true, rightOpen: true },
    });
    drawArchitecturalWindow(ctx, 728, 326, 28, 30, {
      frameColor: '#f5efe2',
      lit: true,
      shutters: { color: '#2b593f', leftOpen: true, rightOpen: true },
    });
    ctx.fillStyle = '#2b593f';
    ctx.fillRect(693, 330, 18, 42);
    ctx.restore();

    // Grazing Sheep on green bank below Windmill + DIFFERENCE 5: Middle sheep black head/wool vs white
    const sheepList = [
      [276, 344, false],
      [314, 354, diff('sheep-black')],
      [348, 342, false],
    ];
    for (const [sx, sy, isBlack] of sheepList) {
      ctx.fillStyle = isBlack ? '#383533' : '#f5f2e9';
      ctx.beginPath();
      ctx.ellipse(sx, sy, 11, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2b2826';
      ctx.beginPath();
      ctx.arc(sx + 10, sy - 2, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(sx - 6, sy + 6, 2, 5);
      ctx.fillRect(sx + 4, sy + 6, 2, 5);
    }

    // 5. Hero Left Landmark: Towering Octagonal Brick & Timber Dutch Windmill (x: 110..250, y: 82..356)
    ctx.save();
    // Octagonal brick base tower
    ctx.beginPath();
    ctx.moveTo(124, 356);
    ctx.lineTo(142, 168);
    ctx.lineTo(214, 168);
    ctx.lineTo(232, 356);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    drawBrickWall(ctx, 120, 168, 116, 190, { brickW: 16, brickH: 7, seed: 660 });
    // Right-side cylindrical shading
    fillLinearRect(ctx, 188, 168, 48, 190, [
      [0, 'rgba(0,0,0,0)'],
      [1, 'rgba(15,10,8,0.42)'],
    ], false);
    ctx.restore();

    // Mid-height wooden stage gallery balcony (stelling)
    ctx.fillStyle = '#f2ede2';
    ctx.fillRect(108, 244, 140, 5);
    ctx.fillRect(108, 228, 140, 3);
    for (let rx = 112; rx <= 244; rx += 11) {
      ctx.fillRect(rx, 228, 2.5, 18);
    }
    // Diagonal timber struts supporting balcony + DIFFERENCE 7: Leftmost diagonal strut missing
    ctx.strokeStyle = '#dcd4c4';
    ctx.lineWidth = 3;
    const struts = [
      [134, 286, 112, 248],
      [148, 286, 128, 248],
      [208, 286, 228, 248],
      [222, 286, 244, 248],
    ];
    struts.forEach(([x0, y0, x1, y1], idx) => {
      if (idx === 0 && diff('mill-balcony')) return;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    });

    // Windmill windows & arched base door
    drawArchitecturalWindow(ctx, 166, 192, 24, 28, { frameColor: '#f5efe2', lit: true });
    drawArchitecturalWindow(ctx, 166, 266, 24, 28, { frameColor: '#f5efe2', lit: false });
    ctx.fillStyle = '#264d3b';
    drawRoundedRect(ctx, 162, 314, 32, 42, 14);
    ctx.fill();

    // Rotating thatched cap dome
    ctx.fillStyle = '#473e37';
    ctx.beginPath();
    ctx.moveTo(138, 170);
    ctx.quadraticCurveTo(144, 122, 178, 118);
    ctx.quadraticCurveTo(212, 122, 218, 170);
    ctx.closePath();
    ctx.fill();

    // 4 Giant Lattice Windmill Sails centered at hub (178, 144)
    const hubX = 178;
    const hubY = 144;
    const baseAngle = -0.52;
    for (let s = 0; s < 4; s++) {
      const ang = baseAngle + (s * Math.PI) / 2;
      ctx.save();
      ctx.translate(hubX, hubY);
      ctx.rotate(ang);

      // Reddish-brown sail cloth unfurled over wooden lattice + DIFFERENCE 1: Blade 0 missing cloth
      if (!(s === 0 && diff('sail-cloth'))) {
        ctx.fillStyle = 'rgba(176, 68, 48, 0.85)';
        ctx.fillRect(18, 2, 114, 19);
      }

      // Main timber stock
      ctx.fillStyle = '#f2ede2';
      ctx.fillRect(0, -3, 136, 5.5);

      // Fine wooden lattice grid
      ctx.strokeStyle = '#e6dfd1';
      ctx.lineWidth = 1.3;
      ctx.strokeRect(16, 2, 118, 20);
      for (let lx = 24; lx < 134; lx += 9) {
        ctx.beginPath();
        ctx.moveTo(lx, 2);
        ctx.lineTo(lx, 22);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(16, 12);
      ctx.lineTo(134, 12);
      ctx.stroke();
      ctx.restore();
    }
    // Hub boss
    ctx.fillStyle = '#c83e32';
    ctx.beginPath();
    ctx.arc(hubX, hubY, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f5efe2';
    ctx.beginPath();
    ctx.arc(hubX, hubY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    applyAtmosphericFinish(ctx, W, H, 0.18);
  },
};

import {
  applyAtmosphericFinish,
  createRng,
  drawArchitecturalWindow,
  drawBrickWall,
  drawCloudBank,
  drawRadialGlow,
  drawRoundedRect,
  fillLinearRect,
} from '../art-primitives.js';

export const stage04VeniceCanal = {
  id: 'venice-canal',
  number: 4,
  tier: 'Detective',
  title: 'Venetian Canal at Golden Hour',
  subtitle: '威尼斯黄昏水巷与拱桥',
  timeLimit: 135,
  differences: [
    { id: 'palazzo-shutter', label: '左岸绿百叶：左侧赭石宫殿三楼中间拱窗的百叶扇关闭' },
    { id: 'laundry-shirt', label: '晾衣绳衣物：横跨水巷晾衣绳中央的蓝衬衫变为黄裙子' },
    { id: 'bridge-lion', label: '拱桥石雕：石拱桥正中拱顶石上的圆形圣马可浮雕徽章' },
    { id: 'gondola-ferro', label: '贡多拉船首：前景右侧贡多拉银色船首铁饰齿片数量' },
    { id: 'barber-pole', label: '系船彩桩：右岸第2根红白螺旋系船木桩顶端的金球' },
    { id: 'brick-patch', label: '剥落砖墙：右侧粉红墙面底部剥落露出的红砖块形状' },
    { id: 'canal-reflection', label: '水波灯影：水巷中央倒映的拱桥暖灯多出一团翡翠波纹' },
    { id: 'cafe-umbrella', label: '水岸阳伞：石桥后方露台遮阳伞的红白条纹配色' },
  ],
  render(ctx, activeDiffs) {
    const W = 840;
    const H = 560;
    const diff = (id) => activeDiffs.has(id);

    // 1. Warm Mediterranean sunset sky
    fillLinearRect(ctx, 0, 0, W, 290, [
      [0, '#3a4e7a'],
      [0.42, '#7d688a'],
      [0.76, '#d98a6c'],
      [1, '#fad089'],
    ]);
    drawRadialGlow(ctx, 420, 250, 12, 165, 'rgba(255, 232, 166, 0.72)', 'rgba(255, 200, 120, 0)');
    drawCloudBank(ctx, 420, 96, 0.9, 'rgba(255, 224, 186, 0.78)', 'rgba(138, 102, 126, 0.45)', 410);

    // Distant campanile bell tower & dome at end of canal
    ctx.fillStyle = '#6c5362';
    ctx.fillRect(398, 136, 26, 132);
    ctx.beginPath();
    ctx.moveTo(395, 136);
    ctx.lineTo(411, 102);
    ctx.lineTo(427, 136);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7c6270';
    ctx.fillRect(342, 198, 152, 74);

    // Distant bridge terrace umbrella + DIFFERENCE 8: striped red-white vs solid teal
    ctx.save();
    ctx.strokeStyle = '#3b2e2a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(372, 236);
    ctx.lineTo(372, 268);
    ctx.stroke();
    ctx.fillStyle = diff('cafe-umbrella') ? '#2c8c85' : '#d63e36';
    ctx.beginPath();
    ctx.arc(372, 252, 19, Math.PI, 0);
    ctx.fill();
    if (!diff('cafe-umbrella')) {
      ctx.fillStyle = '#fff5e4';
      ctx.beginPath();
      ctx.moveTo(372, 233);
      ctx.lineTo(363, 252);
      ctx.lineTo(381, 252);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 2. Left Venetian Palazzo Facades (Ochre & Burnt Sienna weathered plaster)
    fillLinearRect(ctx, 0, 18, 286, 392, [
      [0, '#c88d55'],
      [0.6, '#b87a44'],
      [1, '#945d32'],
    ]);
    // Second narrower facade adjacent
    fillLinearRect(ctx, 242, 68, 86, 310, [
      [0, '#b55645'],
      [1, '#8c3e30'],
    ]);

    // Exposed weathered brick patches on left palazzo
    drawBrickWall(ctx, 26, 326, 72, 48, { brickW: 16, brickH: 7, seed: 41 });
    drawBrickWall(ctx, 182, 274, 46, 36, { brickW: 15, brickH: 7, seed: 42 });

    // Cornices & stringcourses
    ctx.fillStyle = '#e8dcc8';
    ctx.fillRect(0, 18, 246, 9);
    ctx.fillRect(0, 146, 246, 6);
    ctx.fillRect(0, 268, 246, 6);

    // Gothic arched Venetian windows on left palazzo (2 floors x 3 windows)
    for (let col = 0; col < 3; col++) {
      const wx = 26 + col * 74;
      // Top floor + DIFFERENCE 1: middle window (col === 1) shutters closed
      drawArchitecturalWindow(ctx, wx, 54, 44, 74, {
        arched: true,
        frameColor: '#ede3d2',
        lit: col !== 1,
        cols: 2,
        rows: 3,
        shutters: {
          color: '#2e5e4e',
          leftOpen: !(col === 1 && diff('palazzo-shutter')),
          rightOpen: !(col === 1 && diff('palazzo-shutter')),
        },
        flowerBox: { potColor: '#6b3b26', flowerColor: '#e8586c' },
      });
      // Second floor
      drawArchitecturalWindow(ctx, wx, 174, 44, 76, {
        arched: true,
        frameColor: '#ede3d2',
        lit: col === 1,
        cols: 2,
        rows: 3,
        shutters: { color: '#2e5e4e', leftOpen: true, rightOpen: true },
      });
    }
    // Narrow inner facade windows
    drawArchitecturalWindow(ctx, 264, 108, 34, 54, { arched: true, frameColor: '#dfd3be', lit: true });
    drawArchitecturalWindow(ctx, 264, 198, 34, 54, { arched: true, frameColor: '#dfd3be', lit: false });

    // Water-level arched canal doorway & mossy stone steps on left
    ctx.fillStyle = '#29211d';
    ctx.beginPath();
    ctx.moveTo(96, 398);
    ctx.lineTo(96, 324);
    ctx.arc(124, 324, 28, Math.PI, 0);
    ctx.lineTo(152, 398);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3b5c47';
    ctx.fillRect(0, 386, 328, 16);
    ctx.fillStyle = '#bfb4a2';
    ctx.fillRect(78, 388, 92, 12);

    // 3. Right Venetian Palazzo Facades (Warm Terracotta Pink & Cream)
    fillLinearRect(ctx, 512, 62, 92, 316, [
      [0, '#d6a96c'],
      [1, '#ad834c'],
    ]);
    fillLinearRect(ctx, 586, 12, 254, 398, [
      [0, '#c96f63'],
      [0.65, '#b35b50'],
      [1, '#8f433a'],
    ]);
    ctx.fillStyle = '#ede3d2';
    ctx.fillRect(586, 12, 254, 10);
    ctx.fillRect(586, 144, 254, 6);
    ctx.fillRect(586, 268, 254, 6);

    // DIFFERENCE 6: Exposed brick patch on lower right pink palazzo wall
    if (!diff('brick-patch')) {
      drawBrickWall(ctx, 624, 314, 64, 42, { brickW: 16, brickH: 7, seed: 88 });
    } else {
      drawBrickWall(ctx, 642, 322, 34, 24, { brickW: 16, brickH: 7, seed: 88 });
    }

    for (let col = 0; col < 3; col++) {
      const wx = 614 + col * 74;
      drawArchitecturalWindow(ctx, wx, 48, 44, 76, {
        arched: true,
        frameColor: '#f2e9d8',
        lit: col === 0 || col === 2,
        cols: 2,
        rows: 3,
        shutters: { color: '#37576b', leftOpen: true, rightOpen: true },
        flowerBox: col === 1 ? { potColor: '#6b3b26', flowerColor: '#f2b84b' } : null,
      });
      drawArchitecturalWindow(ctx, wx, 174, 44, 76, {
        arched: true,
        frameColor: '#f2e9d8',
        lit: col === 2,
        cols: 2,
        rows: 3,
        shutters: { color: '#37576b', leftOpen: true, rightOpen: true },
      });
    }
    drawArchitecturalWindow(ctx, 532, 106, 34, 54, { arched: true, frameColor: '#e8dcc8', lit: false });
    drawArchitecturalWindow(ctx, 532, 196, 34, 54, { arched: true, frameColor: '#e8dcc8', lit: true });

    ctx.fillStyle = '#3b5c47';
    ctx.fillRect(512, 384, 328, 16);

    // Overhead laundry line strung across canal between palazzos
    ctx.save();
    ctx.strokeStyle = '#2b2422';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(286, 118);
    ctx.quadraticCurveTo(420, 154, 536, 114);
    ctx.stroke();

    const clothes = [
      { x: 332, y: 131, w: 16, h: 22, c: '#f5efe6' },
      { x: 368, y: 138, w: 18, h: 19, c: '#d95b5b' },
      { x: 408, y: 141, w: 20, h: 25, c: diff('laundry-shirt') ? '#f2c14e' : '#3b7dc4', dress: diff('laundry-shirt') }, // DIFFERENCE 2
      { x: 452, y: 138, w: 15, h: 21, c: '#f5efe6' },
      { x: 486, y: 130, w: 17, h: 18, c: '#5bb88d' },
    ];
    for (const item of clothes) {
      ctx.fillStyle = item.c;
      if (item.dress) {
        ctx.beginPath();
        ctx.moveTo(item.x + 3, item.y);
        ctx.lineTo(item.x + item.w - 3, item.y);
        ctx.lineTo(item.x + item.w + 4, item.y + item.h);
        ctx.lineTo(item.x - 4, item.y + item.h);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(item.x, item.y, item.w, item.h);
      }
    }
    ctx.restore();

    // 4. Arched Istrian Stone Canal Bridge (center midground)
    ctx.save();
    ctx.fillStyle = '#cfc5b4';
    ctx.beginPath();
    ctx.moveTo(312, 344);
    ctx.lineTo(312, 288);
    ctx.quadraticCurveTo(420, 256, 528, 288);
    ctx.lineTo(528, 344);
    ctx.arc(420, 354, 88, -0.12, Math.PI + 0.12, true);
    ctx.closePath();
    ctx.fill();

    // Bridge balustrade pillars
    ctx.fillStyle = '#e6decb';
    ctx.beginPath();
    ctx.moveTo(312, 288);
    ctx.quadraticCurveTo(420, 256, 528, 288);
    ctx.lineTo(528, 272);
    ctx.quadraticCurveTo(420, 240, 312, 272);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#8f8473';
    ctx.lineWidth = 2;
    for (let bx = 324; bx <= 516; bx += 12) {
      const t = (bx - 312) / 216;
      const topY = 272 - Math.sin(t * Math.PI) * 16;
      ctx.beginPath();
      ctx.moveTo(bx, topY + 3);
      ctx.lineTo(bx, topY + 15);
      ctx.stroke();
    }

    // DIFFERENCE 3: Circular carved stone medallion on bridge keystone
    if (!diff('bridge-lion')) {
      ctx.fillStyle = '#ede5d5';
      ctx.beginPath();
      ctx.arc(420, 283, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7d7261';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#b89448';
      ctx.beginPath();
      ctx.arc(420, 283, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 5. Shimmering Venetian Canal Water with Textured Ripples & Reflections
    fillLinearRect(ctx, 0, 350, W, 210, [
      [0, '#224a59'],
      [0.45, '#1b3f4f'],
      [1, '#102836'],
    ]);
    // Re-carve dark archway shadow under bridge
    ctx.fillStyle = '#0f2029';
    ctx.beginPath();
    ctx.arc(420, 354, 84, Math.PI, 0);
    ctx.fill();

    // Layered palazzo & sunset reflections in water
    const waterRng = createRng(9922);
    for (let wy = 358; wy < 556; wy += 4.5) {
      const progress = (wy - 358) / 200;
      const barH = 1.8 + progress * 2.2;
      // Left ochre reflection
      ctx.fillStyle = 'rgba(205, 132, 72, 0.26)';
      ctx.fillRect(10 + waterRng() * 40, wy, 140 + waterRng() * 90, barH);
      // Right terracotta reflection
      ctx.fillStyle = 'rgba(198, 98, 86, 0.25)';
      ctx.fillRect(560 + waterRng() * 50, wy, 150 + waterRng() * 90, barH);
      // Center golden sunset shimmer
      ctx.fillStyle = 'rgba(252, 206, 128, 0.34)';
      const cw = 90 - progress * 20 + waterRng() * 40;
      ctx.fillRect(420 - cw / 2 + (waterRng() - 0.5) * 26, wy, cw, barH);
    }

    // DIFFERENCE 7: Distinct emerald-cyan lantern reflection cluster in center canal water
    if (diff('canal-reflection')) {
      ctx.fillStyle = 'rgba(72, 232, 198, 0.65)';
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(394 + (i % 2) * 8, 422 + i * 6, 36 - i * 4, 3);
      }
    }

    // Striped Venetian mooring poles (Paline)
    const drawMooringPole = (px, topY, botY, stripeColor, hasFinial = true) => {
      ctx.save();
      ctx.fillStyle = '#f5efe2';
      ctx.fillRect(px - 5, topY, 10, botY - topY);
      ctx.beginPath();
      ctx.rect(px - 5, topY, 10, botY - topY);
      ctx.clip();
      ctx.fillStyle = stripeColor;
      for (let sy = topY - 10; sy < botY; sy += 18) {
        ctx.beginPath();
        ctx.moveTo(px - 7, sy);
        ctx.lineTo(px + 7, sy + 8);
        ctx.lineTo(px + 7, sy + 16);
        ctx.lineTo(px - 7, sy + 8);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      if (hasFinial) {
        ctx.fillStyle = '#e5ba54';
        ctx.beginPath();
        ctx.arc(px, topY - 3, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    drawMooringPole(212, 338, 465, '#2b5f9e', true);
    drawMooringPole(248, 352, 475, '#2b5f9e', true);
    drawMooringPole(596, 344, 470, '#c43b3b', true);
    // DIFFERENCE 5: Second right mooring pole missing golden finial ball
    drawMooringPole(634, 332, 482, '#c43b3b', !diff('barber-pole'));

    // 6. Moored Gondola in right-center foreground (x: 470..775, y: 455..518)
    ctx.save();
    // Hull reflection
    ctx.fillStyle = 'rgba(8, 14, 20, 0.55)';
    ctx.beginPath();
    ctx.ellipse(620, 514, 142, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sleek black lacquered gondola hull
    ctx.fillStyle = '#17191f';
    ctx.beginPath();
    ctx.moveTo(474, 464);
    ctx.quadraticCurveTo(540, 516, 632, 512);
    ctx.quadraticCurveTo(724, 508, 774, 456);
    ctx.quadraticCurveTo(732, 488, 630, 490);
    ctx.quadraticCurveTo(525, 492, 474, 464);
    ctx.closePath();
    ctx.fill();

    // Crimson velvet passenger seats & gilt trim
    ctx.fillStyle = '#9e242b';
    drawRoundedRect(ctx, 594, 468, 64, 22, 4);
    ctx.fill();
    ctx.strokeStyle = '#d9ad4e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(494, 474);
    ctx.quadraticCurveTo(625, 504, 754, 468);
    ctx.stroke();

    // Iconic silver Ferro prow ornament on left bow + DIFFERENCE 4: 6 prongs vs 3 prongs
    ctx.fillStyle = '#dce4ed';
    ctx.beginPath();
    ctx.moveTo(474, 466);
    ctx.quadraticCurveTo(462, 442, 476, 428);
    ctx.quadraticCurveTo(486, 424, 484, 436);
    ctx.lineTo(479, 467);
    ctx.closePath();
    ctx.fill();

    const prongCount = diff('gondola-ferro') ? 2 : 6;
    for (let p = 0; p < prongCount; p++) {
      ctx.fillRect(477, 439 + p * 4.2, 10, 2.3);
    }
    ctx.restore();

    applyAtmosphericFinish(ctx, W, H, 0.22);
  },
};

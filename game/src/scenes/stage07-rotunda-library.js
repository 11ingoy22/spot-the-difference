import {
  applyAtmosphericFinish,
  createRng,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  drawWoodSurface,
  fillLinearRect,
} from '../art-primitives.js';

export const stage07RotundaLibrary = {
  id: 'rotunda-library',
  number: 7,
  tier: 'Master',
  title: 'Grand Rotunda Reading Room',
  subtitle: '皇家圆顶古典藏书馆',
  timeLimit: 155,
  differences: [
    { id: 'book-spine-gold', label: '二楼书架：左上第2格中间厚皮书由宝蓝色变为绯红色双金边' },
    { id: 'ladder-rung', label: '滑轨木梯：左侧高书梯倒数第3根横踏板缺失' },
    { id: 'banker-lamp', label: '银行家台灯：右桌翡翠绿玻璃灯罩变为琥珀黄灯罩' },
    { id: 'marble-bust', label: '先贤石像：右侧立柱白色大理石胸像多出一顶金色月桂冠' },
    { id: 'globe-axis', label: '古典地球仪：前景左翼大型地球仪的黄铜子午环倾斜方向相反' },
    { id: 'dome-oculus', label: '穹顶星纹：天窗圆心八角太阳徽记的内圈颜色' },
    { id: 'balcony-plaque', label: '二楼编号牌：夹层护栏正中的罗马分类铜牌（IV vs VI）' },
    { id: 'open-atlas', label: '桌面地图册：左桌摊开古地图册旁多出一支白色鹅毛笔' },
    { id: 'chair-cushion', label: '阅览木椅：右桌第1把靠背椅的绿色皮坐垫变为深红色' },
    { id: 'mezzanine-clock', label: '夹层圆钟：二楼正中挂钟下方多出一枚黄铜钟摆视窗' },
  ],
  render(ctx, activeDiffs) {
    const W = 840;
    const H = 560;
    const diff = (id) => activeDiffs.has(id);

    // 1. Coffered Neoclassical Rotunda Dome & Skylight Oculus (y: 0..136)
    fillLinearRect(ctx, 0, 0, W, 145, [
      [0, '#4a3829'],
      [0.6, '#69503b'],
      [1, '#3b291c'],
    ]);

    // Coffered ceiling grid arcs
    ctx.save();
    ctx.strokeStyle = 'rgba(240, 206, 142, 0.25)';
    ctx.lineWidth = 2;
    for (let r = 1; r <= 4; r++) {
      ctx.beginPath();
      ctx.ellipse(W / 2, 136, 120 + r * 82, 30 + r * 24, 0, Math.PI, 0);
      ctx.stroke();
    }
    for (let a = 1; a < 10; a++) {
      const ang = Math.PI + (a * Math.PI) / 10;
      ctx.beginPath();
      ctx.moveTo(W / 2 + Math.cos(ang) * 95, 136 + Math.sin(ang) * 28);
      ctx.lineTo(W / 2 + Math.cos(ang) * 450, 136 + Math.sin(ang) * 126);
      ctx.stroke();
    }

    // Glowing glass skylight oculus at top center
    fillLinearRect(ctx, 305, 0, 230, 62, [
      [0, '#fff7dc'],
      [1, '#d8e8f2'],
    ]);
    ctx.strokeStyle = '#8c6934';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(W / 2, 14, 118, 44, 0, 0, Math.PI);
    ctx.stroke();
    // DIFFERENCE 6: Oculus center rosette medallion hue
    ctx.fillStyle = diff('dome-oculus') ? '#2e7bb8' : '#d49a35';
    ctx.beginPath();
    ctx.arc(W / 2, 24, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3b291c';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // 2. Two-Story Mahogany Bookcases with 160+ Individual Gilt-Spined Volumes!
    ctx.fillStyle = '#291810';
    ctx.fillRect(0, 132, W, 286);

    const bookColors = ['#6e2522', '#234263', '#295238', '#784e27', '#4d2c54', '#5c3324', '#2e4d52', '#823b2c'];
    const bookRng = createRng(7707);

    const populateShelf = (sx, sy, sw, sh, specialBook = false) => {
      ctx.fillStyle = '#180e09';
      ctx.fillRect(sx, sy, sw, sh);
      let curX = sx + 2;
      let idx = 0;
      while (curX < sx + sw - 7) {
        let bw = 5 + Math.floor(bookRng() * 5.5);
        let bh = sh - 4 - Math.floor(bookRng() * 7);
        let col = bookColors[Math.floor(bookRng() * bookColors.length)];
        let doubleGold = bookRng() > 0.45;

        // DIFFERENCE 1: Prominent thick tome in bay 1 upper shelf switches sapphire -> bright crimson
        if (specialBook && idx === 6) {
          bw = 12;
          bh = sh - 3;
          col = diff('book-spine-gold') ? '#d93434' : '#2475c4';
          doubleGold = true;
        }

        if (curX + bw > sx + sw - 2) break;
        ctx.fillStyle = col;
        ctx.fillRect(curX, sy + sh - bh, bw - 0.8, bh);
        // Spine shading
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.fillRect(curX + bw - 2.4, sy + sh - bh, 1.6, bh);
        // Gilt bands
        ctx.fillStyle = '#e5be62';
        ctx.fillRect(curX + 0.8, sy + sh - bh + 4, bw - 2.4, 1.4);
        if (doubleGold) {
          ctx.fillRect(curX + 0.8, sy + sh - 6, bw - 2.4, 1.4);
        }
        curX += bw;
        idx++;
      }
      // Wooden shelf plank
      ctx.fillStyle = '#4f2f1e';
      ctx.fillRect(sx - 2, sy + sh, sw + 4, 5);
    };

    // 6 Bookcase Bays across Mezzanine (y: 144..252) and Ground Floor (y: 282..406)
    const bays = [24, 154, 284, 434, 564, 694];
    bays.forEach((bx, bIdx) => {
      // Mezzanine 3 shelves per bay (leave narrow center clock bay narrower)
      if (bIdx !== 2 && bIdx !== 3) {
        for (let s = 0; s < 3; s++) {
          populateShelf(bx, 146 + s * 34, 114, 29, bIdx === 1 && s === 1);
        }
      } else if (bIdx === 2) {
        for (let s = 0; s < 3; s++) {
          populateShelf(bx, 146 + s * 34, 88, 29, false);
        }
      } else if (bIdx === 3) {
        for (let s = 0; s < 3; s++) {
          populateShelf(bx + 26, 146 + s * 34, 88, 29, false);
        }
      }

      // Ground floor 3 shelves per bay
      for (let s = 0; s < 3; s++) {
        populateShelf(bx, 292 + s * 36, 114, 31, false);
      }

      // Carved mahogany pilasters between bays
      ctx.fillStyle = '#47291a';
      ctx.fillRect(bx - 12, 138, 12, 276);
      ctx.fillStyle = '#b88f44';
      ctx.fillRect(bx - 10, 142, 8, 4);
      ctx.fillRect(bx - 10, 286, 8, 4);
    });

    // Center Mezzanine Regulator Clock (x: 420, y: 186)
    ctx.save();
    ctx.fillStyle = '#4a2b1b';
    drawRoundedRect(ctx, 392, 156, 56, 86, 8);
    ctx.fill();
    // DIFFERENCE 10: Brass pendulum window below mezzanine clock face
    if (!diff('mezzanine-clock')) {
      ctx.fillStyle = '#1b110c';
      drawRoundedRect(ctx, 408, 206, 24, 28, 4);
      ctx.fill();
      ctx.fillStyle = '#f0c456';
      ctx.beginPath();
      ctx.arc(420, 224, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#d4a64a';
    ctx.beginPath();
    ctx.arc(420, 182, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbf4e2';
    ctx.beginPath();
    ctx.arc(420, 182, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#241a14';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(420, 182);
    ctx.lineTo(420, 170);
    ctx.moveTo(420, 182);
    ctx.lineTo(431, 186);
    ctx.stroke();
    ctx.restore();

    // Mezzanine Wrought-Iron & Brass Balcony Railing (y: 252..282)
    ctx.fillStyle = '#5c3824';
    ctx.fillRect(0, 276, W, 10);
    ctx.fillStyle = '#c89b42';
    ctx.fillRect(0, 250, W, 4);
    ctx.strokeStyle = '#26211e';
    ctx.lineWidth = 1.8;
    for (let rx = 10; rx < W; rx += 14) {
      ctx.beginPath();
      ctx.moveTo(rx, 254);
      ctx.lineTo(rx, 276);
      ctx.stroke();
    }
    // Center Mezzanine Section Plaque + DIFFERENCE 7: Roman numeral IV vs VI
    ctx.fillStyle = '#c89b42';
    drawRoundedRect(ctx, 392, 254, 56, 20, 3);
    ctx.fill();
    ctx.fillStyle = '#1f1610';
    ctx.font = '700 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(diff('balcony-plaque') ? 'SEC · VI' : 'SEC · IV', 420, 268);

    // Rolling Oak Library Ladder on Brass Rail (left side, x: 186..234)
    ctx.save();
    ctx.strokeStyle = '#d4a64a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(20, 286);
    ctx.lineTo(820, 286);
    ctx.stroke();

    ctx.strokeStyle = '#7d5030';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(206, 278);
    ctx.lineTo(176, 428);
    ctx.moveTo(234, 278);
    ctx.lineTo(204, 428);
    ctx.stroke();

    ctx.lineWidth = 3.2;
    for (let r = 0; r < 8; r++) {
      // DIFFERENCE 2: 6th rung from top (r === 5) missing
      if (r === 5 && diff('ladder-rung')) continue;
      const t = (r + 0.8) / 8.8;
      const lx = 206 - t * 30;
      const rx = 234 - t * 30;
      const ry = 278 + t * 150;
      ctx.beginPath();
      ctx.moveTo(lx, ry);
      ctx.lineTo(rx, ry);
      ctx.stroke();
    }
    ctx.restore();

    // Classical Marble Philosopher Bust on Pedestal (right midground, x: 678)
    ctx.save();
    ctx.fillStyle = '#5c4b3e';
    ctx.fillRect(660, 368, 36, 56);
    ctx.fillStyle = '#ebe5da';
    ctx.beginPath();
    ctx.ellipse(678, 362, 17, 10, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(673, 346, 10, 12);
    ctx.beginPath();
    ctx.arc(678, 336, 12, 0, Math.PI * 2);
    ctx.fill();
    // DIFFERENCE 4: Golden laurel wreath crown on marble bust
    if (!diff('marble-bust')) {
      ctx.strokeStyle = '#e6b845';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(678, 333, 12.5, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Checkered Marble & Walnut Reading Room Floor (y: 414..560)
    drawWoodSurface(ctx, 0, 414, W, 146, {
      planks: 7,
      vertical: false,
      baseColors: ['#4a2e1d', '#543522', '#3f2718'],
      seed: 711,
    });

    // Ornate Terrestrial Globe on Carved Tripod Stand (foreground left, x: 94, y: 454)
    ctx.save();
    drawSoftShadow(ctx, 94, 526, 46, 12, 0.44);
    ctx.strokeStyle = '#5c3822';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(94, 482);
    ctx.lineTo(72, 524);
    ctx.moveTo(94, 482);
    ctx.lineTo(94, 528);
    ctx.moveTo(94, 482);
    ctx.lineTo(116, 524);
    ctx.stroke();

    // Globe sphere
    const tiltDir = diff('globe-axis') ? -1 : 1; // DIFFERENCE 5
    ctx.save();
    ctx.translate(94, 452);
    ctx.rotate(0.38 * tiltDir);
    ctx.fillStyle = '#c8b68a';
    ctx.beginPath();
    ctx.arc(0, 0, 29, 0, Math.PI * 2);
    ctx.fill();
    // Continents
    ctx.fillStyle = '#5c7d52';
    ctx.beginPath();
    ctx.ellipse(-8, -6, 11, 7, 0.3, 0, Math.PI * 2);
    ctx.ellipse(9, 7, 9, 11, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // Brass meridian ring
    ctx.strokeStyle = '#e0b24c';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, 33, -Math.PI * 0.65, Math.PI * 0.65);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.lineTo(0, 34);
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    // Two Long Oak Study Tables with Banker's Lamps, Books & Reading Chairs
    const drawStudyTable = (tx, ty, tw, isRightTable) => {
      drawSoftShadow(ctx, tx + tw / 2, ty + 68, tw * 0.54, 14, 0.45);
      // Chairs behind table
      for (let c = 0; c < 2; c++) {
        const cx = tx + 34 + c * 102;
        ctx.fillStyle = '#3b2215';
        drawRoundedRect(ctx, cx, ty - 22, 42, 34, 6);
        ctx.fill();
        // Cushion visible on foreground side + DIFFERENCE 9 on right table chair 0
        const isCrimson = isRightTable && c === 0 && diff('chair-cushion');
        ctx.fillStyle = isCrimson ? '#a82830' : '#2a5e44';
        ctx.fillRect(cx + 4, ty + 18, 34, 8);
      }

      // Table legs & tabletop
      ctx.fillStyle = '#4f2f1d';
      ctx.fillRect(tx + 14, ty + 12, 10, 56);
      ctx.fillRect(tx + tw - 24, ty + 12, 10, 56);
      ctx.fillStyle = '#6e4429';
      drawRoundedRect(ctx, tx, ty, tw, 22, 3);
      ctx.fill();
      ctx.fillStyle = '#224735';
      ctx.fillRect(tx + 10, ty + 3, tw - 20, 15);

      // Iconic Emeralite Banker's Desk Lamp + DIFFERENCE 3: Right table shade amber vs emerald
      const lx = tx + tw * 0.5;
      const shadeAmber = isRightTable && diff('banker-lamp');
      drawRadialGlow(
        ctx,
        lx,
        ty - 6,
        4,
        56,
        shadeAmber ? 'rgba(255, 196, 92, 0.34)' : 'rgba(130, 238, 176, 0.28)',
        'rgba(255,220,140,0)'
      );
      ctx.fillStyle = '#c89b42';
      ctx.fillRect(lx - 10, ty + 2, 20, 5);
      ctx.fillRect(lx - 2, ty - 24, 4, 26);
      ctx.fillStyle = shadeAmber ? '#e09b2d' : '#1e7a4c';
      drawRoundedRect(ctx, lx - 19, ty - 32, 38, 13, 5);
      ctx.fill();

      // Open books/atlas on table
      ctx.fillStyle = '#f5ebd4';
      ctx.fillRect(tx + 24, ty + 5, 34, 11);
      ctx.fillStyle = '#dfd2b6';
      ctx.fillRect(tx + 41, ty + 5, 17, 11);

      // DIFFERENCE 8: White feather quill in brass inkwell on left table
      if (!isRightTable && !diff('open-atlas')) {
        ctx.fillStyle = '#c89b42';
        ctx.fillRect(tx + 158, ty + 4, 8, 8);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(tx + 162, ty + 5);
        ctx.quadraticCurveTo(tx + 172, ty - 14, tx + 180, ty - 22);
        ctx.stroke();
      }
    };

    drawStudyTable(198, 464, 210, false);
    drawStudyTable(468, 464, 210, true);

    applyAtmosphericFinish(ctx, W, H, 0.24);
  },
};

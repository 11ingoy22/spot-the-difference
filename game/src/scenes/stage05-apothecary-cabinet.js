import {
  applyAtmosphericFinish,
  createRng,
  drawBottle,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  drawWoodSurface,
  fillLinearRect,
} from '../art-primitives.js';

export const stage05ApothecaryCabinet = {
  id: 'apothecary-cabinet',
  number: 5,
  tier: 'Detective',
  title: 'The Grand Apothecary Cabinet',
  subtitle: '古董药剂师百宝药柜',
  timeLimit: 145,
  differences: [
    { id: 'drawer-pull', label: '药柜抽屉：中排第3列胡桃木药斗缺少黄铜拉手与白标签' },
    { id: 'scale-tilt', label: '黄铜天平：柜台天平左右托盘的高低倾斜方向反转' },
    { id: 'flask-liquid', label: '顶层烧瓶：左二球形玻璃瓶内的琥珀药液变为宝蓝色' },
    { id: 'herb-bundle', label: '倒挂草药：横梁悬挂的第3束薰衣草变为红浆果枝' },
    { id: 'hourglass-sand', label: '计时沙漏：右侧沙漏上半部的流沙余量明显不同' },
    { id: 'ledger-seal', label: '配方手稿：摊开羊皮账本右下角的红漆火漆印章' },
    { id: 'mortar-pestle', label: '研钵杵柄：石制研钵内的瓷药杵朝向由朝右变为朝左' },
    { id: 'stained-lamp', label: '蒂芙尼台灯：桌面彩玻台灯灯罩下沿的宝石颜色' },
    { id: 'skull-monocle', label: '博物标本：顶架解剖头骨眼眶上的黄铜单片放大镜' },
  ],
  render(ctx, activeDiffs) {
    const W = 840;
    const H = 560;
    const diff = (id) => activeDiffs.has(id);

    // 1. Rich mahogany apothecary back wall & molding
    fillLinearRect(ctx, 0, 0, W, 412, [
      [0, '#21150f'],
      [0.5, '#2e1d14'],
      [1, '#1d120c'],
    ]);

    // Warm Tiffany lamp ambient halo
    drawRadialGlow(ctx, 706, 336, 14, 220, 'rgba(255, 198, 104, 0.25)', 'rgba(255, 198, 104, 0)');

    // Main Carpentry Shelving & 24-Drawer Apothecary Chest Structure
    ctx.fillStyle = '#3d2518';
    ctx.fillRect(28, 22, 784, 386);
    ctx.strokeStyle = '#593724';
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 22, 784, 386);

    // Upper 2 Open Apothecary Shelves (y: 34..122 and y: 132..224)
    ctx.fillStyle = '#24150e';
    ctx.fillRect(42, 34, 756, 88);
    ctx.fillRect(42, 132, 756, 92);
    // Shelf planks
    ctx.fillStyle = '#5c3a25';
    ctx.fillRect(34, 120, 772, 12);
    ctx.fillRect(34, 222, 772, 12);

    // Top Shelf: Row of 14 varied Apothecary Tincture Bottles + Anatomical Skull
    const bottleSpecs = [
      [58, 56, 26, 64, '#c97b32', 0.72],
      [94, 50, 30, 70, diff('flask-liquid') ? '#2e86de' : '#d98a2b', 0.68], // DIFFERENCE 3
      [134, 62, 22, 58, '#3b9c75', 0.55],
      [166, 54, 28, 66, '#9c3b4e', 0.78],
      [204, 60, 24, 60, '#6e8c3b', 0.62],
      [238, 48, 32, 72, '#b8682e', 0.74],
      [280, 64, 22, 56, '#487eb0', 0.5],
      [312, 54, 26, 66, '#8c4b9e', 0.68],
      [452, 56, 28, 64, '#c44d3b', 0.7],
      [490, 50, 30, 70, '#449e78', 0.64],
      [530, 62, 24, 58, '#d4a238', 0.58],
      [564, 52, 28, 68, '#3b6e9c', 0.76],
      [602, 58, 25, 62, '#9e543b', 0.62],
      [638, 50, 30, 70, '#5e8c42', 0.7],
    ];
    for (const [bx, by, bw, bh, liq, ratio] of bottleSpecs) {
      drawBottle(ctx, bx, by, bw, bh, 'rgba(215, 238, 232, 0.36)', liq, ratio, '#f2e6cc');
    }

    // Curio anatomical skull & stacked leather tomes on top shelf (x: 356..436 & 685..780)
    ctx.save();
    ctx.fillStyle = '#e8dec8';
    ctx.beginPath();
    ctx.arc(394, 86, 20, Math.PI * 0.85, Math.PI * 0.15);
    ctx.lineTo(406, 118);
    ctx.lineTo(382, 118);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#261a14';
    ctx.beginPath();
    ctx.arc(387, 90, 5, 0, Math.PI * 2);
    ctx.arc(401, 90, 5, 0, Math.PI * 2);
    ctx.fill();
    // DIFFERENCE 9: Brass monocle ring over right eye socket of skull
    if (!diff('skull-monocle')) {
      ctx.strokeStyle = '#f0c456';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(401, 90, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(408, 92);
      ctx.lineTo(413, 116);
      ctx.stroke();
    }
    // Stacked books top right
    const topBooks = [
      [688, 106, 86, 14, '#6e2c26'],
      [694, 92, 76, 14, '#2c4f6e'],
      [700, 78, 66, 14, '#3d6342'],
    ];
    for (const [kx, ky, kw, kh, kc] of topBooks) {
      ctx.fillStyle = kc;
      drawRoundedRect(ctx, kx, ky, kw, kh, 2);
      ctx.fill();
      ctx.fillStyle = '#efe3c8';
      ctx.fillRect(kx + 4, ky + 3, kw - 10, kh - 6);
    }
    ctx.restore();

    // Second Shelf: Hanging Dried Herb Bundles + Porcelain Apothecary Jars + Brass Hourglass
    // Hanging dried herbs from shelf beam (x: 68..285)
    for (let h = 0; h < 5; h++) {
      const hx = 78 + h * 48;
      // Twine
      ctx.strokeStyle = '#c4a87a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hx, 132);
      ctx.lineTo(hx, 148);
      ctx.stroke();
      // Stems
      ctx.strokeStyle = '#5f7848';
      ctx.lineWidth = 2;
      for (let s = -2; s <= 2; s++) {
        ctx.beginPath();
        ctx.moveTo(hx, 146);
        ctx.lineTo(hx + s * 4.5, 194);
        ctx.stroke();
      }
      // Blossoms + DIFFERENCE 4: 3rd bundle (h === 2) crimson berries instead of lavender
      const isBerries = h === 2 && diff('herb-bundle');
      const bloomColor = isBerries ? '#e03e3e' : h % 2 === 0 ? '#8e6bc4' : '#d9b44a';
      ctx.fillStyle = bloomColor;
      for (let b = 0; b < 9; b++) {
        const bx = hx + ((b % 3) - 1) * 6;
        const by = 172 + Math.floor(b / 3) * 8;
        ctx.beginPath();
        ctx.arc(bx, by, isBerries ? 3.5 : 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Blue-and-white Delft porcelain apothecary jars (x: 330..610)
    for (let j = 0; j < 6; j++) {
      const jx = 336 + j * 48;
      ctx.fillStyle = '#f2eee4';
      drawRoundedRect(ctx, jx, 162, 32, 60, 8);
      ctx.fill();
      ctx.fillStyle = '#2d578c';
      ctx.fillRect(jx + 3, 168, 26, 7);
      ctx.fillRect(jx + 3, 208, 26, 7);
      ctx.strokeStyle = '#2d578c';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(jx + 5, 182, 22, 18);
      // Lid
      ctx.fillStyle = '#2d578c';
      drawRoundedRect(ctx, jx + 5, 154, 22, 9, 3);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(jx + 16, 151, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brass Hourglass on second shelf right (x: 685..735)
    ctx.save();
    ctx.fillStyle = '#c89a42';
    ctx.fillRect(686, 148, 44, 6);
    ctx.fillRect(686, 216, 44, 6);
    ctx.fillRect(690, 154, 3, 62);
    ctx.fillRect(723, 154, 3, 62);
    // Glass bulbs
    ctx.fillStyle = 'rgba(225, 245, 250, 0.28)';
    ctx.beginPath();
    ctx.moveTo(695, 154);
    ctx.lineTo(721, 154);
    ctx.lineTo(708, 185);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(708, 185);
    ctx.lineTo(721, 216);
    ctx.lineTo(695, 216);
    ctx.closePath();
    ctx.fill();
    // Sand inside hourglass + DIFFERENCE 5: Top bulb nearly full vs nearly empty
    ctx.fillStyle = '#f0cb75';
    if (!diff('hourglass-sand')) {
      ctx.beginPath();
      ctx.moveTo(698, 162);
      ctx.lineTo(718, 162);
      ctx.lineTo(708, 185);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(708, 206);
      ctx.lineTo(719, 216);
      ctx.lineTo(697, 216);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(705, 179);
      ctx.lineTo(711, 179);
      ctx.lineTo(708, 185);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(698, 194);
      ctx.lineTo(718, 194);
      ctx.lineTo(721, 216);
      ctx.lineTo(695, 216);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 2. 24-Drawer Walnut Apothecary Chest (3 rows x 8 columns, y: 238..398)
    const drawerRng = createRng(5505);
    const cols = 8;
    const rows = 3;
    const startX = 44;
    const startY = 240;
    const cellW = 94;
    const cellH = 52;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const dx = startX + c * cellW;
        const dy = startY + r * cellH;
        const tone = drawerRng() > 0.5 ? '#543422' : '#4b2e1e';
        ctx.fillStyle = tone;
        ctx.fillRect(dx + 2, dy + 2, cellW - 4, cellH - 4);
        ctx.strokeStyle = '#29170f';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(dx + 2, dy + 2, cellW - 4, cellH - 4);
        // Inner bevel
        ctx.strokeStyle = 'rgba(255, 220, 175, 0.1)';
        ctx.strokeRect(dx + 5, dy + 5, cellW - 10, cellH - 10);

        // DIFFERENCE 1: Row 1, Col 2 missing ivory label frame & brass cup pull
        if (r === 1 && c === 2 && diff('drawer-pull')) {
          continue;
        }

        // Brass label holder & ivory card
        ctx.fillStyle = '#c89b42';
        ctx.fillRect(dx + 27, dy + 11, 40, 14);
        ctx.fillStyle = '#f5ecd6';
        ctx.fillRect(dx + 29, dy + 13, 36, 10);
        ctx.fillStyle = '#3b281c';
        ctx.fillRect(dx + 33, dy + 17, 28, 2);

        // Brass half-moon cup pull
        ctx.fillStyle = '#d9ad4e';
        ctx.beginPath();
        ctx.arc(dx + cellW / 2, dy + 33, 9, 0, Math.PI);
        ctx.fill();
      }
    }

    // 3. Heavy Apothecary Workbench Countertop (y: 404..560)
    drawWoodSurface(ctx, 0, 404, W, 156, {
      planks: 5,
      vertical: false,
      baseColors: ['#633f27', '#6e472c', '#573621'],
      seed: 551,
    });
    ctx.fillStyle = '#805334';
    ctx.fillRect(0, 404, W, 6);

    // Stone Mortar & Pestle (left counter, x: 112, y: 468)
    ctx.save();
    drawSoftShadow(ctx, 118, 500, 52, 14, 0.42);
    // Pestle + DIFFERENCE 7: Pestle leaning right vs leaning left
    ctx.save();
    ctx.translate(118, 456);
    ctx.rotate(diff('mortar-pestle') ? -0.58 : 0.58);
    ctx.fillStyle = '#ede6d8';
    drawRoundedRect(ctx, -6, -38, 12, 46, 5);
    ctx.fill();
    ctx.restore();
    // Stone mortar bowl
    ctx.fillStyle = '#8b867e';
    ctx.beginPath();
    ctx.moveTo(76, 454);
    ctx.lineTo(160, 454);
    ctx.quadraticCurveTo(152, 498, 118, 498);
    ctx.quadraticCurveTo(84, 498, 76, 454);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#a39e95';
    ctx.fillRect(72, 448, 92, 8);
    ctx.restore();

    // Precision Brass Balance Scale (left-center counter, x: 280)
    ctx.save();
    drawSoftShadow(ctx, 280, 512, 64, 14, 0.4);
    ctx.fillStyle = '#4a2b1a';
    drawRoundedRect(ctx, 232, 496, 96, 16, 4);
    ctx.fill();
    ctx.fillStyle = '#d4a648';
    ctx.fillRect(276, 376, 8, 122);
    ctx.beginPath();
    ctx.arc(280, 374, 8, 0, Math.PI * 2);
    ctx.fill();

    // Tilted balance beam + DIFFERENCE 2: tilt angle reversed (+0.16 vs -0.16)
    const tilt = diff('scale-tilt') ? -0.18 : 0.18;
    const beamR = 62;
    const lx = 280 - Math.cos(tilt) * beamR;
    const ly = 382 - Math.sin(tilt) * beamR;
    const rx = 280 + Math.cos(tilt) * beamR;
    const ry = 382 + Math.sin(tilt) * beamR;

    ctx.strokeStyle = '#ecc260';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(rx, ry);
    ctx.stroke();

    const drawScalePan = (px, py) => {
      ctx.strokeStyle = '#c89b42';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - 18, py + 52);
      ctx.moveTo(px, py);
      ctx.lineTo(px + 18, py + 52);
      ctx.stroke();
      ctx.fillStyle = '#e5ba54';
      ctx.beginPath();
      ctx.arc(px, py + 50, 21, 0.1, Math.PI - 0.1);
      ctx.fill();
    };
    drawScalePan(lx, ly);
    drawScalePan(rx, ry);
    ctx.restore();

    // Open Handwritten Apothecary Formula Ledger (center-right counter, x: 410..605)
    ctx.save();
    drawSoftShadow(ctx, 508, 498, 110, 34, 0.42);
    ctx.fillStyle = '#3b2117';
    drawRoundedRect(ctx, 404, 434, 206, 98, 6);
    ctx.fill();
    ctx.fillStyle = '#f5ead0';
    ctx.fillRect(412, 440, 92, 86);
    ctx.fillStyle = '#ede0c2';
    ctx.fillRect(508, 440, 94, 86);
    ctx.fillStyle = 'rgba(60,38,22,0.28)';
    ctx.fillRect(504, 440, 5, 86);

    // Handwritten lines & botanical diagram
    ctx.fillStyle = 'rgba(62, 42, 28, 0.5)';
    for (let l = 0; l < 8; l++) {
      ctx.fillRect(422, 450 + l * 8.5, 68 - (l % 3) * 10, 1.8);
    }
    for (let l = 0; l < 5; l++) {
      ctx.fillRect(518, 450 + l * 8.5, 70 - (l % 2) * 12, 1.8);
    }

    // DIFFERENCE 6: Crimson wax seal with ribbon on bottom-right page of ledger
    if (!diff('ledger-seal')) {
      ctx.fillStyle = '#b82828';
      ctx.beginPath();
      ctx.arc(576, 506, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e04848';
      ctx.beginPath();
      ctx.arc(576, 506, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Stained-Glass Tiffany Desk Lamp (right counter, x: 716)
    ctx.save();
    drawSoftShadow(ctx, 716, 508, 46, 12, 0.44);
    ctx.fillStyle = '#3d2c1d';
    ctx.beginPath();
    ctx.ellipse(716, 502, 34, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(711, 392, 10, 110);

    // Stained glass dome shade
    ctx.beginPath();
    ctx.moveTo(656, 404);
    ctx.quadraticCurveTo(716, 330, 776, 404);
    ctx.closePath();
    ctx.fillStyle = '#e8b64c';
    ctx.fill();
    // Stained-glass segments
    const segColors = ['#58b878', '#f2cb66', '#d97a3b', '#58b878', '#f2cb66'];
    for (let s = 0; s < 5; s++) {
      const x0 = 656 + s * 24;
      ctx.fillStyle = segColors[s];
      ctx.beginPath();
      ctx.moveTo(716, 356);
      ctx.lineTo(x0, 404);
      ctx.lineTo(x0 + 24, 404);
      ctx.closePath();
      ctx.fill();
    }
    // Lead ribs
    ctx.strokeStyle = '#261e18';
    ctx.lineWidth = 2.2;
    for (let s = 0; s <= 5; s++) {
      ctx.beginPath();
      ctx.moveTo(716, 356);
      ctx.lineTo(656 + s * 24, 404);
      ctx.stroke();
    }
    // Shade rim border jewels + DIFFERENCE 8: Ruby red jewels vs Sapphire blue jewels along rim
    for (let j = 0; j < 7; j++) {
      ctx.fillStyle = diff('stained-lamp') ? '#3498db' : '#d63031';
      ctx.beginPath();
      ctx.arc(668 + j * 16, 400, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    applyAtmosphericFinish(ctx, W, H, 0.25);
  },
};

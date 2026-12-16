import {
  applyAtmosphericFinish,
  createRng,
  drawRoundedRect,
  drawSoftShadow,
  fillLinearRect,
} from '../art-primitives.js';

export const stage03MuseumHall = {
  id: 'museum-hall',
  number: 3,
  tier: 'Apprentice',
  title: 'Victorian Natural History Hall',
  subtitle: '维多利亚自然历史博物馆',
  timeLimit: 130,
  differences: [
    { id: 'dino-rib', label: '恐龙肋骨：中央恐龙骨架胸腔第4根肋骨缺失' },
    { id: 'portrait-sash', label: '博物学家画像：左墙油画人物胸前的绶带颜色' },
    { id: 'ammonite-spiral', label: '菊石化石：左展柜内螺旋菊石旁多出一枚金色海星化石' },
    { id: 'crystal-cluster', label: '矿物展柜：右展柜紫水晶簇变为翠绿孔雀石晶簇' },
    { id: 'skylight-pane', label: '穹顶彩窗：玻璃拱顶中央一格天窗透出金色暖阳' },
    { id: 'plaque-numeral', label: '铜质铭牌：恐龙展台正面铜牌右侧金星徽记' },
    { id: 'butterfly-frame', label: '蝴蝶标本框：右墙标本画框内右上角蝴蝶翅膀配色' },
    { id: 'velvet-stanchion', label: '金柱护栏：化石展台最右侧黄铜立柱顶球装饰' },
  ],
  render(ctx, activeDiffs) {
    const W = 840;
    const H = 560;
    const diff = (id) => activeDiffs.has(id);

    // 1. Vaulted iron-and-glass Victorian conservatory skylight ceiling
    fillLinearRect(ctx, 0, 0, W, 190, [
      [0, '#89b4cf'],
      [0.6, '#b8d7e8'],
      [1, '#dcebf2'],
    ]);

    // Highlighted stained/amber skylight pane (DIFFERENCE 5)
    if (diff('skylight-pane')) {
      ctx.fillStyle = 'rgba(245, 190, 88, 0.72)';
      ctx.beginPath();
      ctx.moveTo(420, 42);
      ctx.lineTo(476, 48);
      ctx.lineTo(486, 86);
      ctx.lineTo(420, 80);
      ctx.closePath();
      ctx.fill();
    }

    // Iron vault ribs & skylight mullions
    ctx.save();
    ctx.strokeStyle = '#37424a';
    ctx.lineWidth = 4.5;
    for (let r = 0; r < 5; r++) {
      const ry = 36 + r * 36;
      ctx.beginPath();
      ctx.moveTo(40, 185);
      ctx.quadraticCurveTo(W / 2, ry - 60, W - 40, 185);
      ctx.stroke();
    }
    ctx.lineWidth = 2;
    for (let c = -6; c <= 6; c++) {
      ctx.beginPath();
      ctx.moveTo(W / 2 + c * 22, 10);
      ctx.lineTo(W / 2 + c * 68, 185);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Neoclassical stone gallery walls, arches & Corinthian pilasters
    fillLinearRect(ctx, 0, 178, W, 224, [
      [0, '#d9ccb4'],
      [0.5, '#cbbba0'],
      [1, '#b5a284'],
    ]);

    // Cornice molding
    ctx.fillStyle = '#9e8b6c';
    ctx.fillRect(0, 176, W, 14);
    ctx.fillStyle = '#efe6d5';
    ctx.fillRect(0, 180, W, 4);

    // Recessed gallery arches along back wall
    for (const ax of [125, 420, 715]) {
      ctx.fillStyle = '#a89578';
      ctx.beginPath();
      ctx.moveTo(ax - 88, 400);
      ctx.lineTo(ax - 88, 268);
      ctx.arc(ax, 268, 88, Math.PI, 0);
      ctx.lineTo(ax + 88, 400);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#87755b';
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    // Fluted marble columns between arches
    for (const cx of [22, 238, 602, 818]) {
      fillLinearRect(ctx, cx - 18, 190, 36, 212, [
        [0, '#efe7d8'],
        [0.5, '#dfd3be'],
        [1, '#b8a890'],
      ], false);
      ctx.strokeStyle = 'rgba(110, 95, 75, 0.35)';
      ctx.lineWidth = 1.2;
      for (let fx = -12; fx <= 12; fx += 6) {
        ctx.beginPath();
        ctx.moveTo(cx + fx, 202);
        ctx.lineTo(cx + fx, 392);
        ctx.stroke();
      }
      // Capital & plinth
      ctx.fillStyle = '#d4c4a8';
      ctx.fillRect(cx - 23, 190, 46, 12);
      ctx.fillRect(cx - 23, 390, 46, 12);
    }

    // 3. Herringbone oak parquet floor
    fillLinearRect(ctx, 0, 402, W, 158, [
      [0, '#8c633e'],
      [0.5, '#755030'],
      [1, '#573a21'],
    ]);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 402, W, 158);
    ctx.clip();
    const floorRng = createRng(3303);
    for (let row = 0; row < 10; row++) {
      const py = 402 + row * 17;
      for (let col = -1; col < 24; col++) {
        const px = col * 38 + (row % 2) * 19;
        ctx.fillStyle = floorRng() > 0.5 ? 'rgba(255,230,190,0.06)' : 'rgba(20,10,4,0.1)';
        ctx.fillRect(px, py, 36, 15);
        ctx.strokeStyle = 'rgba(35, 20, 10, 0.24)';
        ctx.lineWidth = 1;
        ctx.strokeRect(px, py, 36, 15);
      }
    }
    ctx.restore();

    // 4. Left Arch Exhibits: Gilded Oil Portrait & Glass Fossil Vitrine
    // Gilded oil portrait of Victorian naturalist
    ctx.save();
    ctx.fillStyle = '#b88d3c';
    drawRoundedRect(ctx, 78, 224, 94, 114, 5);
    ctx.fill();
    ctx.fillStyle = '#29332e';
    ctx.fillRect(86, 232, 78, 98);
    // Portrait bust
    ctx.fillStyle = '#202229';
    ctx.beginPath();
    ctx.ellipse(125, 318, 28, 24, 0, Math.PI, 0);
    ctx.fill();
    // DIFFERENCE 2: Ceremonial sash color across jacket
    ctx.strokeStyle = diff('portrait-sash') ? '#3a8fd9' : '#c93838';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(107, 298);
    ctx.lineTo(141, 326);
    ctx.stroke();
    // Head & beard
    ctx.fillStyle = '#e8c3a2';
    ctx.beginPath();
    ctx.arc(125, 274, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9d4cc';
    ctx.beginPath();
    ctx.arc(125, 280, 12, 0.15, Math.PI - 0.15);
    ctx.fill();
    ctx.restore();

    // Left glass fossil vitrine cabinet
    const drawVitrine = (vx, vy, vw, vh) => {
      drawSoftShadow(ctx, vx + vw / 2, vy + vh + 58, vw * 0.6, 12, 0.35);
      // Mahogany cabinet base
      ctx.fillStyle = '#4f2d1d';
      ctx.fillRect(vx, vy + vh, vw, 58);
      ctx.strokeStyle = '#754630';
      ctx.lineWidth = 2;
      ctx.strokeRect(vx + 6, vy + vh + 7, vw / 2 - 9, 44);
      ctx.strokeRect(vx + vw / 2 + 3, vy + vh + 7, vw / 2 - 9, 44);
      // Glass case
      ctx.fillStyle = 'rgba(225, 244, 248, 0.28)';
      ctx.fillRect(vx + 3, vy, vw - 6, vh);
      ctx.strokeStyle = '#3b2418';
      ctx.lineWidth = 3;
      ctx.strokeRect(vx + 3, vy, vw - 6, vh);
      ctx.fillStyle = '#efe6d5';
      ctx.fillRect(vx + 5, vy + vh - 10, vw - 10, 8);
    };

    drawVitrine(56, 356, 138, 66);
    // Ammonite spiral fossil inside left vitrine
    ctx.save();
    ctx.translate(104, 392);
    ctx.fillStyle = '#b59a72';
    ctx.beginPath();
    ctx.arc(0, 0, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#634f35';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 4.5; a += 0.25) {
      const r = 1.2 * a;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.stroke();
    ctx.restore();

    // Trilobite / Starfish fossil beside ammonite + DIFFERENCE 3
    if (!diff('ammonite-spiral')) {
      // Trilobite oval
      ctx.fillStyle = '#7d6b52';
      ctx.beginPath();
      ctx.ellipse(154, 396, 14, 10, -0.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Golden fossil starfish
      ctx.fillStyle = '#e0aa48';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 15 : 6;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        ctx.lineTo(154 + Math.cos(a) * r, 395 + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    }

    // 5. Right Arch Exhibits: Framed Exotic Butterfly Collection & Mineral Crystal Vitrine
    ctx.save();
    ctx.fillStyle = '#4a2e1d';
    drawRoundedRect(ctx, 666, 224, 98, 112, 4);
    ctx.fill();
    ctx.fillStyle = '#f7f1e1';
    ctx.fillRect(674, 232, 82, 96);

    const butterflies = [
      [696, 256, '#2e86de'],
      [734, 256, diff('butterfly-frame') ? '#e84393' : '#e67e22'], // DIFFERENCE 7
      [696, 284, '#27ae60'],
      [734, 284, '#8e44ad'],
      [696, 310, '#c0392b'],
      [734, 310, '#2980b9'],
    ];
    for (const [bx, by, bcol] of butterflies) {
      ctx.fillStyle = bcol;
      ctx.beginPath();
      ctx.ellipse(bx - 5, by - 2, 6, 4, -0.4, 0, Math.PI * 2);
      ctx.ellipse(bx + 5, by - 2, 6, 4, 0.4, 0, Math.PI * 2);
      ctx.ellipse(bx - 4, by + 3, 4.5, 3, 0.3, 0, Math.PI * 2);
      ctx.ellipse(bx + 4, by + 3, 4.5, 3, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e1a18';
      ctx.fillRect(bx - 0.8, by - 6, 1.6, 12);
    }
    ctx.restore();

    drawVitrine(646, 356, 138, 66);
    // Mineral crystal cluster inside right vitrine + DIFFERENCE 4: amethyst purple vs emerald green
    ctx.save();
    const cBaseX = 714;
    const cBaseY = 412;
    const cColorMain = diff('crystal-cluster') ? '#2ecc71' : '#9b59b6';
    const cColorLit = diff('crystal-cluster') ? '#a3f7bf' : '#e0b0ff';
    const shards = [
      [-22, -22, 8],
      [-10, -34, 10],
      [2, -38, 11],
      [14, -28, 9],
      [24, -18, 7],
    ];
    for (const [ox, oy, sw] of shards) {
      ctx.fillStyle = cColorMain;
      ctx.beginPath();
      ctx.moveTo(cBaseX + ox - sw / 2, cBaseY);
      ctx.lineTo(cBaseX + ox, cBaseY + oy);
      ctx.lineTo(cBaseX + ox + sw / 2, cBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = cColorLit;
      ctx.beginPath();
      ctx.moveTo(cBaseX + ox - sw / 2, cBaseY);
      ctx.lineTo(cBaseX + ox, cBaseY + oy);
      ctx.lineTo(cBaseX + ox - 1, cBaseY);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 6. Centerpiece: Mounted Diplodocus / Theropod Dinosaur Skeleton on Stone Pedestal
    ctx.save();
    drawSoftShadow(ctx, 420, 496, 196, 22, 0.42);
    // Pedestal
    ctx.fillStyle = '#5c4332';
    drawRoundedRect(ctx, 252, 434, 336, 56, 4);
    ctx.fill();
    ctx.fillStyle = '#d6cab4';
    ctx.fillRect(246, 426, 348, 10);

    // Brass Museum Plaque on pedestal front + DIFFERENCE 6: Extra golden rosette seal on plaque right
    ctx.fillStyle = '#c89b42';
    drawRoundedRect(ctx, 368, 448, 104, 28, 3);
    ctx.fill();
    ctx.fillStyle = '#291f14';
    ctx.fillRect(376, 455, 62, 3.5);
    ctx.fillRect(376, 463, 52, 2.5);
    if (!diff('plaque-numeral')) {
      ctx.fillStyle = '#7a1f1f';
      ctx.beginPath();
      ctx.arc(456, 462, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd978';
      ctx.beginPath();
      ctx.arc(456, 462, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Iron support rods
    ctx.strokeStyle = '#2c2f33';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(365, 426);
    ctx.lineTo(365, 314);
    ctx.moveTo(468, 426);
    ctx.lineTo(468, 304);
    ctx.stroke();

    // Fossil bone skeleton (warm ivory `#f0e4c8` with dark sepia outline)
    ctx.strokeStyle = '#f0e4c8';
    ctx.lineCap = 'round';
    // Spine & sweeping tail + arched neck
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(256, 354);
    ctx.quadraticCurveTo(318, 326, 385, 304);
    ctx.quadraticCurveTo(445, 294, 488, 306);
    ctx.quadraticCurveTo(522, 274, 534, 236);
    ctx.stroke();

    // Vertebrae ticks along spine
    ctx.strokeStyle = '#9c8867';
    ctx.lineWidth = 2;
    for (let t = 0; t <= 16; t++) {
      const vx = 272 + t * 15;
      const vy = 345 - Math.sin((t / 16) * Math.PI) * 44;
      ctx.beginPath();
      ctx.moveTo(vx, vy - 7);
      ctx.lineTo(vx, vy + 4);
      ctx.stroke();
    }

    // Ribcage (7 curved ribs) + DIFFERENCE 1: 4th rib (r === 3) missing in Twin
    for (let r = 0; r < 7; r++) {
      if (r === 3 && diff('dino-rib')) continue;
      const rx = 395 + r * 12;
      const ry = 301 + Math.abs(r - 3) * 1.5;
      const rLen = 42 - Math.abs(r - 3) * 4;
      ctx.strokeStyle = '#efe2c4';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx + 8, ry + rLen * 0.55, rx - 4, ry + rLen);
      ctx.stroke();
    }

    // Hind leg & foreleg bones
    ctx.strokeStyle = '#efe2c4';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(382, 308);
    ctx.lineTo(366, 366);
    ctx.lineTo(382, 424);
    ctx.moveTo(396, 310);
    ctx.lineTo(404, 368);
    ctx.lineTo(396, 424);
    // Forelegs
    ctx.lineWidth = 5.5;
    ctx.moveTo(476, 308);
    ctx.lineTo(486, 362);
    ctx.lineTo(474, 424);
    ctx.moveTo(492, 312);
    ctx.lineTo(506, 356);
    ctx.lineTo(498, 382);
    ctx.stroke();

    // Theropod skull & jaw with teeth
    ctx.fillStyle = '#f2e6ca';
    ctx.beginPath();
    ctx.moveTo(526, 224);
    ctx.lineTo(574, 228);
    ctx.lineTo(570, 244);
    ctx.lineTo(528, 242);
    ctx.closePath();
    ctx.fill();
    // Eye socket fenestra
    ctx.fillStyle = '#5c4c38';
    ctx.beginPath();
    ctx.arc(544, 233, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(559, 234, 3.5, 0, Math.PI * 2);
    ctx.fill();
    // Lower jaw
    ctx.strokeStyle = '#f2e6ca';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(530, 245);
    ctx.lineTo(568, 252);
    ctx.stroke();
    ctx.restore();

    // Brass stanchions & crimson velvet rope in front of pedestal
    const posts = [242, 360, 480, 598];
    for (let i = 0; i < posts.length - 1; i++) {
      ctx.strokeStyle = '#9e262b';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(posts[i], 464);
      ctx.quadraticCurveTo((posts[i] + posts[i + 1]) / 2, 486, posts[i + 1], 464);
      ctx.stroke();
    }
    posts.forEach((px, idx) => {
      ctx.fillStyle = '#c89b42';
      ctx.fillRect(px - 3, 456, 6, 46);
      ctx.beginPath();
      ctx.ellipse(px, 502, 11, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      // DIFFERENCE 8: Rightmost stanchion top finial ball missing / flat cap
      if (!(idx === 3 && diff('velvet-stanchion'))) {
        ctx.fillStyle = '#ffe08a';
        ctx.beginPath();
        ctx.arc(px, 453, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    applyAtmosphericFinish(ctx, W, H, 0.22);
  },
};

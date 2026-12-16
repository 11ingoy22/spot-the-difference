import {
  applyAtmosphericFinish,
  createRng,
  drawArchitecturalWindow,
  drawCloudBank,
  drawFoliageCluster,
  drawRoundedRect,
  drawSoftShadow,
  drawWoodSurface,
  fillLinearRect,
} from '../art-primitives.js';

export const stage02AlpineStation = {
  id: 'alpine-station',
  number: 2,
  tier: 'Apprentice',
  title: 'Alpine Lake Viaduct & Station',
  subtitle: '阿尔卑斯冰川湖畔车站',
  timeLimit: 125,
  differences: [
    { id: 'station-clock', label: '站台挂钟：木屋山墙大钟的分针指向（10:10 vs 10:35）' },
    { id: 'train-pantograph', label: '列车受电弓：高架桥红色登山火车第2节车厢顶部的受电弓' },
    { id: 'lake-sailboat', label: '湖面白帆：冰川湖右侧远处的白色小帆船与水中倒影' },
    { id: 'semaphore-arm', label: '铁道信号机：石桥左端红白信号臂的抬起角度' },
    { id: 'chalet-shutter', label: '木屋百叶窗：车站二楼右侧窗户的绿色百叶扇半关' },
    { id: 'luggage-tag', label: '行李推车：站台木推车顶层皮箱的颜色与贴标' },
    { id: 'peak-snow-ridge', label: '雪峰岩脊：中央主雪峰右侧山腰多出一道裸露暗岩脊' },
  ],
  render(ctx, activeDiffs) {
    const W = 840;
    const H = 560;
    const diff = (id) => activeDiffs.has(id);

    // 1. Crisp Alpine morning sky
    fillLinearRect(ctx, 0, 0, W, 310, [
      [0, '#3a6ea5'],
      [0.48, '#6fa6d4'],
      [0.85, '#b9dcf0'],
      [1, '#e6f2f5'],
    ]);

    drawCloudBank(ctx, 210, 74, 1.05, 'rgba(255,255,255,0.92)', 'rgba(175,204,228,0.6)', 201);
    drawCloudBank(ctx, 640, 58, 0.88, 'rgba(255,255,255,0.88)', 'rgba(175,204,228,0.55)', 202);

    // 2. Majestic snow-capped Alpine mountain range with sunlit & shaded facets
    const drawMountain = (peakX, peakY, baseLeft, baseRight, baseY, litColor, shadeColor, ridgeShift = false) => {
      ctx.save();
      // Left lit slope
      ctx.fillStyle = litColor;
      ctx.beginPath();
      ctx.moveTo(baseLeft, baseY);
      ctx.lineTo(peakX, peakY);
      ctx.lineTo(peakX + (baseRight - peakX) * 0.14, baseY);
      ctx.closePath();
      ctx.fill();

      // Right shaded slope
      ctx.fillStyle = shadeColor;
      ctx.beginPath();
      ctx.moveTo(peakX, peakY);
      ctx.lineTo(baseRight, baseY);
      ctx.lineTo(peakX - 8, baseY);
      ctx.closePath();
      ctx.fill();

      // Jagged snow cap mantle
      ctx.fillStyle = '#f6fbff';
      ctx.beginPath();
      ctx.moveTo(peakX, peakY);
      ctx.lineTo(peakX - (peakX - baseLeft) * 0.44, peakY + (baseY - peakY) * 0.44);
      ctx.lineTo(peakX - (peakX - baseLeft) * 0.24, peakY + (baseY - peakY) * 0.36);
      ctx.lineTo(peakX - (peakX - baseLeft) * 0.08, peakY + (baseY - peakY) * 0.48);
      ctx.lineTo(peakX + 6, peakY + (baseY - peakY) * 0.39);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#c8ddf0';
      ctx.beginPath();
      ctx.moveTo(peakX, peakY);
      ctx.lineTo(peakX + 6, peakY + (baseY - peakY) * 0.39);
      ctx.lineTo(peakX + (baseRight - peakX) * 0.22, peakY + (baseY - peakY) * 0.46);
      ctx.lineTo(peakX + (baseRight - peakX) * 0.42, peakY + (baseY - peakY) * 0.41);
      ctx.closePath();
      ctx.fill();

      if (ridgeShift) {
        ctx.fillStyle = '#435875';
        ctx.beginPath();
        ctx.moveTo(peakX + 26, peakY + 52);
        ctx.lineTo(peakX + 62, peakY + 86);
        ctx.lineTo(peakX + 38, peakY + 90);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    drawMountain(160, 114, -40, 360, 295, '#6e87a6', '#4a6280');
    drawMountain(675, 102, 460, 900, 295, '#6a84a3', '#455c78');
    // Central Matterhorn-inspired peak + DIFFERENCE 7: extra exposed dark crag on snow slope
    drawMountain(446, 68, 225, 670, 295, '#7c96b5', '#4f6887', diff('peak-snow-ridge'));

    // Foothill pine forest belt along far shore
    ctx.fillStyle = '#2d4f43';
    ctx.beginPath();
    ctx.moveTo(0, 296);
    ctx.quadraticCurveTo(220, 256, 460, 286);
    ctx.quadraticCurveTo(660, 260, W, 288);
    ctx.lineTo(W, 306);
    ctx.lineTo(0, 306);
    ctx.closePath();
    ctx.fill();

    const pineRng = createRng(404);
    for (let px = 12; px < W; px += 11) {
      const ph = 14 + pineRng() * 18;
      const py = 298 - pineRng() * 10;
      ctx.fillStyle = px % 22 === 0 ? '#234036' : '#31594a';
      ctx.beginPath();
      ctx.moveTo(px, py - ph);
      ctx.lineTo(px + 5.5, py);
      ctx.lineTo(px - 5.5, py);
      ctx.closePath();
      ctx.fill();
    }

    // 3. Emerald glacial lake with mirror reflection
    fillLinearRect(ctx, 0, 298, W, 132, [
      [0, '#2d7080'],
      [0.45, '#245d6e'],
      [1, '#1a4554'],
    ]);

    // Soft snow-peak reflection bands in lake
    ctx.save();
    const reflRng = createRng(808);
    for (let ry = 304; ry < 415; ry += 3.5) {
      const spread = 120 - (ry - 304) * 0.75;
      ctx.fillStyle = 'rgba(218, 240, 248, 0.16)';
      ctx.fillRect(446 - spread * 0.5 + (reflRng() - 0.5) * 18, ry, Math.max(12, spread), 1.6);
      ctx.fillStyle = 'rgba(18, 48, 60, 0.22)';
      ctx.fillRect(reflRng() * W, ry + 1, 35 + reflRng() * 55, 1.3);
    }
    ctx.restore();

    // Sailboats on lake + DIFFERENCE 3: Second distant white sailboat on right lake
    const drawSailboat = (sx, sy, scale = 1) => {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(scale, scale);
      // Reflection
      ctx.fillStyle = 'rgba(240, 248, 255, 0.28)';
      ctx.beginPath();
      ctx.moveTo(-6, 4);
      ctx.lineTo(7, 4);
      ctx.lineTo(2, 22);
      ctx.closePath();
      ctx.fill();
      // Hull
      ctx.fillStyle = '#5c3422';
      ctx.beginPath();
      ctx.moveTo(-11, 0);
      ctx.lineTo(12, 0);
      ctx.lineTo(8, 4);
      ctx.lineTo(-8, 4);
      ctx.closePath();
      ctx.fill();
      // Main & jib sails
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(10, -2);
      ctx.lineTo(0, -2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e4eff7';
      ctx.beginPath();
      ctx.moveTo(-1.5, -21);
      ctx.lineTo(-9, -2);
      ctx.lineTo(-1.5, -2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    drawSailboat(486, 346, 0.95);
    if (!diff('lake-sailboat')) {
      drawSailboat(716, 338, 1.05);
    }

    // 4. Curved stone railway viaduct bridge crossing midground (x: 340..840)
    ctx.save();
    ctx.fillStyle = '#8b8984';
    ctx.fillRect(330, 256, 510, 14);
    // Stone piers & arches
    for (let ax = 340; ax < 840; ax += 66) {
      ctx.fillStyle = '#75736e';
      ctx.fillRect(ax, 268, 18, 56);
      ctx.fillStyle = '#5e5c57';
      ctx.fillRect(ax + 12, 268, 6, 56);
      // Arch spandrel
      ctx.fillStyle = '#82807b';
      ctx.beginPath();
      ctx.moveTo(ax + 18, 268);
      ctx.lineTo(ax + 66, 268);
      ctx.lineTo(ax + 66, 294);
      ctx.arc(ax + 42, 294, 24, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
    }
    // Viaduct parapet stone blocks
    ctx.strokeStyle = '#595752';
    ctx.lineWidth = 1;
    for (let bx = 334; bx < 840; bx += 14) {
      ctx.strokeRect(bx, 256, 14, 7);
    }

    // Overhead catenary poles along viaduct
    ctx.strokeStyle = '#3b4552';
    ctx.lineWidth = 1.6;
    for (let px = 385; px < 830; px += 110) {
      ctx.beginPath();
      ctx.moveTo(px, 256);
      ctx.lineTo(px, 218);
      ctx.lineTo(px + 16, 218);
      ctx.stroke();
    }
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(330, 220);
    ctx.lineTo(W, 220);
    ctx.stroke();

    // Red Swiss mountain express train crossing viaduct
    for (let car = 0; car < 4; car++) {
      const cx = 428 + car * 84;
      const cy = 234;
      ctx.fillStyle = '#c8322b';
      drawRoundedRect(ctx, cx, cy, 78, 22, 4);
      ctx.fill();
      ctx.fillStyle = '#f2ede4';
      ctx.fillRect(cx + 2, cy + 8, 74, 7);
      ctx.fillStyle = '#47525e';
      ctx.fillRect(cx + 3, cy - 2, 72, 3);
      // Panoramic windows
      for (let w = 0; w < 5; w++) {
        ctx.fillStyle = '#243547';
        ctx.fillRect(cx + 7 + w * 13.5, cy + 4, 10, 9);
      }

      // Pantograph on locomotive (car 0) AND DIFFERENCE 2: second pantograph on car 1
      if (car === 0 || (car === 1 && diff('train-pantograph'))) {
        ctx.strokeStyle = '#2d333b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx + 28, cy - 2);
        ctx.lineTo(cx + 20, cy - 8);
        ctx.lineTo(cx + 30, cy - 14);
        ctx.moveTo(cx + 22, cy - 14);
        ctx.lineTo(cx + 38, cy - 14);
        ctx.stroke();
      }
    }

    // Railway semaphore signal at viaduct entrance + DIFFERENCE 4: arm raised 45° vs horizontal
    ctx.fillStyle = '#2e343d';
    ctx.fillRect(354, 206, 4, 52);
    ctx.save();
    ctx.translate(356, 212);
    ctx.rotate(diff('semaphore-arm') ? -0.68 : 0);
    ctx.fillStyle = '#d9382e';
    ctx.fillRect(0, -3.5, 24, 7);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(14, -3.5, 5, 7);
    ctx.restore();
    ctx.restore();

    // 5. Foreground Station Platform & Timber Swiss Chalet Station House (left)
    fillLinearRect(ctx, 0, 412, W, 148, [
      [0, '#968f83'],
      [0.14, '#7d776c'],
      [1, '#58534b'],
    ]);
    // Platform yellow safety line & paving slabs
    ctx.fillStyle = '#e0b646';
    ctx.fillRect(0, 422, W, 4);
    ctx.strokeStyle = 'rgba(40, 36, 32, 0.35)';
    ctx.lineWidth = 1.2;
    for (let sx = 0; sx < W; sx += 54) {
      ctx.beginPath();
      ctx.moveTo(sx, 426);
      ctx.lineTo(sx - 28, 560);
      ctx.stroke();
    }

    // Foreground railway track along bottom
    ctx.fillStyle = '#3d3732';
    ctx.fillRect(0, 524, W, 36);
    for (let tx = 8; tx < W; tx += 26) {
      ctx.fillStyle = '#4f3928';
      ctx.fillRect(tx, 528, 12, 28);
    }
    ctx.fillStyle = '#aeb6c2';
    ctx.fillRect(0, 533, W, 4);
    ctx.fillRect(0, 548, W, 4);

    // Swiss Timber Chalet Station Building (left: x 18..336)
    ctx.save();
    drawSoftShadow(ctx, 180, 444, 175, 18, 0.38);
    // Stone foundation
    ctx.fillStyle = '#736f68';
    ctx.fillRect(28, 396, 288, 46);
    // Upper cream plaster & lower warm larch wood walls
    ctx.fillStyle = '#efe5cf';
    ctx.fillRect(32, 224, 280, 92);
    drawWoodSurface(ctx, 32, 314, 280, 88, {
      planks: 8,
      vertical: false,
      baseColors: ['#7d5130', '#8c5c37', '#6e4629'],
      seed: 612,
    });

    // Gable timber triangle
    ctx.fillStyle = '#6e4527';
    ctx.beginPath();
    ctx.moveTo(16, 232);
    ctx.lineTo(172, 134);
    ctx.lineTo(328, 232);
    ctx.closePath();
    ctx.fill();

    // Steep overhanging chalet roof with wood shingles & brick chimney
    ctx.fillStyle = '#5c3528';
    ctx.fillRect(228, 138, 24, 42);
    ctx.fillStyle = '#754434';
    ctx.fillRect(225, 134, 30, 6);

    ctx.strokeStyle = '#3b2316';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(8, 236);
    ctx.lineTo(172, 130);
    ctx.lineTo(336, 236);
    ctx.stroke();
    ctx.strokeStyle = '#8c5b38';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Gable station clock + DIFFERENCE 1: Minute hand angle (10:10 vs 10:35)
    ctx.fillStyle = '#c89b42';
    ctx.beginPath();
    ctx.arc(172, 184, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbf5e6';
    ctx.beginPath();
    ctx.arc(172, 184, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#241c16';
    ctx.lineWidth = 1.5;
    for (let h = 0; h < 12; h++) {
      const a = (h * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(172 + Math.cos(a) * 14, 184 + Math.sin(a) * 14);
      ctx.lineTo(172 + Math.cos(a) * 17, 184 + Math.sin(a) * 17);
      ctx.stroke();
    }
    // Hour hand
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(172, 184);
    ctx.lineTo(163, 178);
    ctx.stroke();
    // Minute hand
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(172, 184);
    if (!diff('station-clock')) {
      ctx.lineTo(183, 175);
    } else {
      ctx.lineTo(164, 197);
    }
    ctx.stroke();

    // Chalet windows with green shutters & red geranium flower boxes
    drawArchitecturalWindow(ctx, 68, 244, 52, 54, {
      frameColor: '#4a2f1d',
      lit: true,
      cols: 2,
      rows: 2,
      shutters: { color: '#2e6347', leftOpen: true, rightOpen: true },
      flowerBox: { potColor: '#693c24', flowerColor: '#e03e3e' },
    });
    // DIFFERENCE 5: Right upstairs window right shutter closed
    drawArchitecturalWindow(ctx, 224, 244, 52, 54, {
      frameColor: '#4a2f1d',
      lit: true,
      cols: 2,
      rows: 2,
      shutters: { color: '#2e6347', leftOpen: true, rightOpen: !diff('chalet-shutter') },
      flowerBox: { potColor: '#693c24', flowerColor: '#e03e3e' },
    });

    // Ground floor ticket windows, station name plaque & arched oak door
    ctx.fillStyle = '#1f3b5c';
    ctx.fillRect(122, 304, 100, 16);
    ctx.strokeStyle = '#d4aa50';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(122, 304, 100, 16);
    ctx.fillStyle = '#f7f1e1';
    ctx.fillRect(136, 310, 72, 4);

    drawArchitecturalWindow(ctx, 56, 336, 62, 56, {
      frameColor: '#3b2416',
      lit: true,
      cols: 3,
      rows: 2,
    });
    drawArchitecturalWindow(ctx, 226, 336, 62, 56, {
      frameColor: '#3b2416',
      lit: true,
      cols: 3,
      rows: 2,
    });
    // Door
    ctx.fillStyle = '#472a19';
    drawRoundedRect(ctx, 148, 336, 48, 104, 6);
    ctx.fill();
    ctx.fillStyle = '#ffd27d';
    ctx.fillRect(156, 346, 14, 32);
    ctx.fillRect(174, 346, 14, 32);
    ctx.restore();

    // Vintage wooden luggage cart on right platform (x: 540..665)
    ctx.save();
    drawSoftShadow(ctx, 606, 488, 72, 12, 0.38);
    // Cart platform & handle
    ctx.fillStyle = '#5c3c24';
    ctx.fillRect(548, 462, 114, 9);
    ctx.strokeStyle = '#332924';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(658, 464);
    ctx.lineTo(668, 418);
    ctx.lineTo(678, 418);
    ctx.stroke();
    // Iron spoked wheels
    for (const wx of [568, 640]) {
      ctx.strokeStyle = '#262320';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(wx, 478, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#c89b42';
      ctx.beginPath();
      ctx.arc(wx, 478, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Stacked vintage trunks
    ctx.fillStyle = '#733b26';
    drawRoundedRect(ctx, 556, 430, 56, 32, 3);
    ctx.fill();
    ctx.fillStyle = '#c89b42';
    ctx.fillRect(566, 430, 4, 32);
    ctx.fillRect(598, 430, 4, 32);

    ctx.fillStyle = '#2e5266';
    drawRoundedRect(ctx, 614, 436, 40, 26, 3);
    ctx.fill();

    // Top suitcase + DIFFERENCE 6: Top leather valise color & travel sticker
    ctx.fillStyle = diff('luggage-tag') ? '#3d6e52' : '#b87638';
    drawRoundedRect(ctx, 568, 406, 46, 24, 3);
    ctx.fill();
    ctx.fillStyle = diff('luggage-tag') ? '#ffe066' : '#e0483e';
    ctx.beginPath();
    ctx.arc(598, 417, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Foreground pine tree framing right edge
    ctx.fillStyle = '#3b271c';
    ctx.fillRect(786, 330, 16, 175);
    drawFoliageCluster(ctx, 794, 245, 58, 95, ['#1a3629', '#244a38', '#316149', '#41785b'], 64, 909);

    applyAtmosphericFinish(ctx, W, H, 0.2);
  },
};

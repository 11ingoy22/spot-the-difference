import {
  applyAtmosphericFinish,
  createRng,
  drawArchitecturalWindow,
  drawBrickWall,
  drawCloudBank,
  drawRoundedRect,
  drawSoftShadow,
  drawWoodSurface,
  fillLinearRect,
} from '../art-primitives.js';

export const stage09HarborShipyard = {
  id: 'harbor-shipyard',
  number: 9,
  tier: 'Master',
  title: 'Cliffside Lighthouse & Shipyard',
  subtitle: '礁石灯塔与蒸汽造船港',
  timeLimit: 165,
  differences: [
    { id: 'lighthouse-band', label: '灯塔中腰：右侧礁石灯塔第二道红漆色带变为深海蓝色' },
    { id: 'steamer-smoke', label: '远洋蒸汽船：海平线货轮第二根烟囱与黑烟缺失' },
    { id: 'trawler-porthole', label: '渔船舷窗：船体右舷第3个圆形黄铜舷窗缺失' },
    { id: 'lifebuoy-color', label: '救生圈配色：渔船驾驶室侧挂的红白救生圈变为蓝白圈' },
    { id: 'crane-cargo', label: '码头吊臂：黄色龙门吊钩悬挂的木货箱变为绿色铁桶' },
    { id: 'mast-pennant', label: '主桅信号旗：渔船桅杆顶端的燕尾旗朝向与颜色变化' },
    { id: 'warehouse-clock', label: '红砖船坞楼：左侧仓库山墙圆窗内的十字铁格样式' },
    { id: 'channel-buoy', label: '航道浮标：海湾右侧漂浮警报浮标由绿色变为红色顶灯' },
    { id: 'dock-lobster-pot', label: '捕虾笼堆：前景木码头底层多出一只橙色浮球' },
    { id: 'cliff-gull', label: '礁石海鸥：右侧灯塔下方暗礁上驻足展翅的白海鸥' },
    { id: 'anchor-fluke', label: '船首铁锚：渔船左舷悬挂的黑铁船锚变为金色铜锚' },
  ],
  render(ctx, activeDiffs) {
    const W = 840;
    const H = 560;
    const diff = (id) => activeDiffs.has(id);

    // 1. Brisk North Atlantic overcast maritime sky
    fillLinearRect(ctx, 0, 0, W, 255, [
      [0, '#4f6d8a'],
      [0.5, '#7e9cb5'],
      [1, '#c8d8e3'],
    ]);
    drawCloudBank(ctx, 240, 78, 1.2, 'rgba(244,248,252,0.9)', 'rgba(130,152,175,0.6)', 901);
    drawCloudBank(ctx, 620, 68, 1.05, 'rgba(244,248,252,0.88)', 'rgba(130,152,175,0.55)', 902);

    // Distant horizon ocean Cargo Steamer (x: 420..515, y: 236)
    ctx.save();
    ctx.fillStyle = '#2d3b4a';
    ctx.beginPath();
    ctx.moveTo(418, 242);
    ctx.lineTo(516, 242);
    ctx.lineTo(508, 251);
    ctx.lineTo(424, 251);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#dfe6ed';
    ctx.fillRect(444, 232, 38, 10);
    // Funnels + DIFFERENCE 2: Second funnel & trailing smoke missing
    ctx.fillStyle = '#b83b32';
    ctx.fillRect(452, 221, 7, 11);
    if (!diff('steamer-smoke')) {
      ctx.fillRect(466, 221, 7, 11);
      ctx.fillStyle = 'rgba(95, 108, 122, 0.55)';
      ctx.beginPath();
      ctx.arc(462, 212, 6, 0, Math.PI * 2);
      ctx.arc(448, 207, 8, 0, Math.PI * 2);
      ctx.arc(432, 203, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. Choppy Harbor Sea & Whitecap Waves (y: 248..438)
    fillLinearRect(ctx, 0, 248, W, 192, [
      [0, '#365c75'],
      [0.45, '#27485e'],
      [1, '#193245'],
    ]);
    const waveRng = createRng(912);
    for (let wy = 256; wy < 432; wy += 6) {
      for (let k = 0; k < 5; k++) {
        const wx = waveRng() * W;
        const ww = 18 + waveRng() * 44;
        ctx.fillStyle = waveRng() > 0.7 ? 'rgba(235,246,252,0.32)' : 'rgba(15,32,46,0.32)';
        ctx.fillRect(wx, wy, ww, 1.8);
      }
    }

    // Floating Channel Bell Buoy (x: 616, y: 344) + DIFFERENCE 8: Green vs Crimson buoy tower
    ctx.save();
    ctx.fillStyle = diff('channel-buoy') ? '#d63838' : '#2e8c5e';
    ctx.beginPath();
    ctx.ellipse(616, 356, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(606, 354);
    ctx.lineTo(612, 326);
    ctx.lineTo(620, 326);
    ctx.lineTo(626, 354);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = diff('channel-buoy') ? '#ff9f43' : '#7bed9f';
    ctx.beginPath();
    ctx.arc(616, 322, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Right Headland Granite Cliff & Striped Masonry Lighthouse (x: 654..840)
    ctx.save();
    // Rugged granite cliff
    ctx.fillStyle = '#3e444d';
    ctx.beginPath();
    ctx.moveTo(648, 324);
    ctx.lineTo(692, 246);
    ctx.lineTo(796, 244);
    ctx.lineTo(840, 272);
    ctx.lineTo(840, 336);
    ctx.lineTo(656, 336);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2b3038';
    ctx.beginPath();
    ctx.moveTo(735, 245);
    ctx.lineTo(840, 272);
    ctx.lineTo(840, 336);
    ctx.lineTo(718, 336);
    ctx.closePath();
    ctx.fill();

    // Surf foam at cliff base
    ctx.fillStyle = 'rgba(240, 248, 255, 0.72)';
    for (let fx = 652; fx < 835; fx += 18) {
      ctx.beginPath();
      ctx.ellipse(fx, 334, 12, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // DIFFERENCE 10: White seagull perched on lower granite outcrop (x: 682, y: 312)
    if (!diff('cliff-gull')) {
      ctx.fillStyle = '#f5f8fc';
      ctx.beginPath();
      ctx.ellipse(682, 310, 10, 5.5, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(674, 304, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2a830';
      ctx.fillRect(667, 304, 5, 2.2);
    }

    // Keeper's stone cottage beside lighthouse
    ctx.fillStyle = '#e8e2d5';
    ctx.fillRect(690, 212, 52, 36);
    ctx.fillStyle = '#9e382e';
    ctx.beginPath();
    ctx.moveTo(686, 212);
    ctx.lineTo(716, 192);
    ctx.lineTo(746, 212);
    ctx.closePath();
    ctx.fill();

    // Towering Striped Lighthouse (x: 742..786, y: 84..248)
    ctx.fillStyle = '#f2ede4';
    ctx.beginPath();
    ctx.moveTo(742, 248);
    ctx.lineTo(751, 98);
    ctx.lineTo(777, 98);
    ctx.lineTo(786, 248);
    ctx.closePath();
    ctx.fill();

    // Red bands + DIFFERENCE 1: Middle lighthouse band switches crimson -> deep navy blue
    ctx.fillStyle = '#c43830';
    ctx.fillRect(749, 118, 29, 24);
    ctx.fillStyle = diff('lighthouse-band') ? '#1f4e8c' : '#c43830';
    ctx.fillRect(746, 168, 35, 26);

    // Gallery rail & Fresnel lantern cupola
    ctx.fillStyle = '#242930';
    ctx.fillRect(746, 94, 36, 6);
    ctx.fillStyle = '#fff0a6';
    ctx.fillRect(753, 74, 22, 20);
    ctx.strokeStyle = '#242930';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(753, 74, 22, 20);
    ctx.fillStyle = '#b8322b';
    ctx.beginPath();
    ctx.arc(764, 74, 13, Math.PI, 0);
    ctx.fill();
    ctx.restore();

    // 4. Left Brick Shipyard Warehouse & Industrial Yellow Cargo Crane
    ctx.save();
    drawBrickWall(ctx, 0, 152, 188, 264, {
      brickW: 20,
      brickH: 8,
      palette: ['#6e352c', '#5c2b24', '#7d3e34', '#4f241e'],
      seed: 930,
    });
    // Gable roof
    ctx.fillStyle = '#333a45';
    ctx.beginPath();
    ctx.moveTo(-10, 156);
    ctx.lineTo(94, 98);
    ctx.lineTo(196, 156);
    ctx.closePath();
    ctx.fill();

    // Circular gable loft window + DIFFERENCE 7: Cross mullions vs golden star wheel
    ctx.fillStyle = '#1e2733';
    ctx.beginPath();
    ctx.arc(94, 134, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#dfd8cc';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    if (!diff('warehouse-clock')) {
      ctx.beginPath();
      ctx.moveTo(78, 134);
      ctx.lineTo(110, 134);
      ctx.moveTo(94, 118);
      ctx.lineTo(94, 150);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath();
      ctx.arc(94, 134, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }

    drawArchitecturalWindow(ctx, 26, 186, 48, 64, { frameColor: '#dcd4c6', cols: 3, rows: 3, lit: true });
    drawArchitecturalWindow(ctx, 112, 186, 48, 64, { frameColor: '#dcd4c6', cols: 3, rows: 3, lit: false });
    ctx.fillStyle = '#28323d';
    ctx.fillRect(42, 294, 104, 118);

    // Industrial Yellow Shipyard Crane & Suspended Load (x: 196..328)
    ctx.strokeStyle = '#d9a12b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(204, 416);
    ctx.lineTo(222, 148);
    ctx.lineTo(318, 92);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(212, 260);
    ctx.lineTo(272, 118);
    ctx.stroke();
    // Steel cable
    ctx.strokeStyle = '#1e2229';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(316, 94);
    ctx.lineTo(316, 206);
    ctx.stroke();
    // Suspended Cargo + DIFFERENCE 5: Wooden crate vs Green steel drum
    if (!diff('crane-cargo')) {
      ctx.fillStyle = '#9e6e3c';
      ctx.fillRect(298, 206, 36, 28);
      ctx.strokeStyle = '#5c3c1e';
      ctx.lineWidth = 2;
      ctx.strokeRect(298, 206, 36, 28);
    } else {
      ctx.fillStyle = '#27ae60';
      drawRoundedRect(ctx, 302, 204, 28, 34, 5);
      ctx.fill();
      ctx.fillStyle = '#e8f8f5';
      ctx.fillRect(302, 214, 28, 3);
      ctx.fillRect(302, 225, 28, 3);
    }
    ctx.restore();

    // 5. Centerpiece Moored Fishing Trawler "NORTH STAR" (x: 235..588, y: 175..434)
    ctx.save();
    // Mast, boom & rigging cables
    ctx.strokeStyle = '#dcd4c4';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(418, 336);
    ctx.lineTo(418, 152);
    ctx.stroke();
    ctx.strokeStyle = '#242930';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(418, 162);
    ctx.lineTo(286, 348);
    ctx.moveTo(418, 162);
    ctx.lineTo(548, 354);
    ctx.stroke();

    // Masthead pennant flag + DIFFERENCE 6: Red right-pointing pennant vs Yellow left-pointing
    ctx.fillStyle = diff('mast-pennant') ? '#ffd32a' : '#e03e36';
    ctx.beginPath();
    if (!diff('mast-pennant')) {
      ctx.moveTo(418, 152);
      ctx.lineTo(454, 160);
      ctx.lineTo(418, 168);
    } else {
      ctx.moveTo(418, 152);
      ctx.lineTo(382, 160);
      ctx.lineTo(418, 168);
    }
    ctx.closePath();
    ctx.fill();

    // Wheelhouse cabin
    ctx.fillStyle = '#f0ece1';
    ctx.fillRect(346, 282, 112, 68);
    ctx.fillStyle = '#2c5478';
    ctx.fillRect(342, 276, 120, 8);
    for (let w = 0; w < 3; w++) {
      ctx.fillStyle = '#203242';
      ctx.fillRect(356 + w * 32, 294, 24, 20);
    }

    // Life Buoy mounted on wheelhouse wall + DIFFERENCE 4: Red/white vs Blue/white life ring
    ctx.strokeStyle = diff('lifebuoy-color') ? '#2980b9' : '#d63031';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(434, 332, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    for (let q = 0; q < 4; q++) {
      const qa = (q * Math.PI) / 2;
      ctx.beginPath();
      ctx.arc(434, 332, 11, qa - 0.16, qa + 0.16);
      ctx.stroke();
    }

    // Trawler steel hull
    ctx.fillStyle = '#1f4363';
    ctx.beginPath();
    ctx.moveTo(246, 336);
    ctx.lineTo(412, 348);
    ctx.lineTo(582, 344);
    ctx.lineTo(558, 412);
    ctx.lineTo(278, 412);
    ctx.closePath();
    ctx.fill();
    // Red anti-fouling waterline stripe
    ctx.fillStyle = '#9e2b25';
    ctx.beginPath();
    ctx.moveTo(269, 392);
    ctx.lineTo(566, 392);
    ctx.lineTo(558, 412);
    ctx.lineTo(278, 412);
    ctx.closePath();
    ctx.fill();

    // Bow Anchor + DIFFERENCE 11: Black iron anchor vs Polished gold anchor
    ctx.strokeStyle = diff('anchor-fluke') ? '#ffd32a' : '#15191f';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(286, 354);
    ctx.lineTo(286, 376);
    ctx.arc(286, 370, 9, 0.2, Math.PI - 0.2);
    ctx.stroke();

    // Row of 5 Brass Portholes along hull + DIFFERENCE 3: 3rd porthole (p === 2) missing
    for (let p = 0; p < 5; p++) {
      if (p === 2 && diff('trawler-porthole')) continue;
      const px = 342 + p * 44;
      ctx.fillStyle = '#d4a648';
      ctx.beginPath();
      ctx.arc(px, 372, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#9fd3e8';
      ctx.beginPath();
      ctx.arc(px, 372, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 6. Heavy Timber Shipyard Pier & Lobster Trap Stacks (y: 414..560)
    drawWoodSurface(ctx, 0, 416, W, 144, {
      planks: 6,
      vertical: false,
      baseColors: ['#544030', '#4a3728', '#5e4836'],
      seed: 950,
    });
    ctx.fillStyle = '#38291d';
    ctx.fillRect(0, 414, W, 8);

    // Stacked Wire & Wood Lobster Traps on Right Foreground Pier (x: 615..785)
    ctx.save();
    drawSoftShadow(ctx, 700, 524, 96, 16, 0.44);
    const traps = [
      [624, 474],
      [704, 474],
      [664, 434],
    ];
    for (const [tx, ty] of traps) {
      ctx.fillStyle = 'rgba(40, 30, 22, 0.55)';
      drawRoundedRect(ctx, tx, ty, 72, 42, 6);
      ctx.fill();
      ctx.strokeStyle = '#b8945e';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(tx, ty, 72, 42);
      ctx.lineWidth = 1;
      for (let gx = tx + 10; gx < tx + 70; gx += 10) {
        ctx.beginPath();
        ctx.moveTo(gx, ty);
        ctx.lineTo(gx, ty + 42);
        ctx.stroke();
      }
    }
    // DIFFERENCE 9: Bright orange fisherman marker float beside lobster pots
    if (!diff('dock-lobster-pot')) {
      ctx.fillStyle = '#ff6b2b';
      ctx.beginPath();
      ctx.arc(604, 502, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(591, 499, 26, 5);
    }
    ctx.restore();

    applyAtmosphericFinish(ctx, W, H, 0.22);
  },
};

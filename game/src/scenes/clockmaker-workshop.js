import {
  drawBrassGear,
  drawPaperTexture,
  drawRadialGlow,
  drawRoundedRect,
  drawSoftShadow,
  drawStar,
  drawWoodPlanks,
  fillLinearRect,
} from '../art-primitives.js';

export const clockmakerWorkshopScene = {
  id: 'clockmaker-workshop',
  roman: 'II',
  title: 'The Midnight Clockmaker',
  difficulty: 'Moderate',
  timeLimit: 105,
  differences: [
    { id: 'wall-clock-hands', label: 'Wall clock minute hand time', x: 132, y: 126, r: 30 },
    { id: 'moon-star', label: 'Bright star beside the crescent moon', x: 304, y: 92, r: 26 },
    { id: 'pocket-watch', label: 'Missing hanging brass pocket watch', x: 422, y: 156, r: 26 },
    { id: 'blueprint-pin', label: 'Corkboard tack color & compass circle', x: 512, y: 130, r: 28 },
    { id: 'gear-jewel', label: 'Ruby center jewel in workbench gear', x: 236, y: 368, r: 28 },
    { id: 'lamp-base', label: 'Oil lamp brass band & flame hue', x: 468, y: 312, r: 28 },
  ],
  render(ctx, variant, time, activeDiffs) {
    const W = 600;
    const H = 440;
    const hasDiff = (id) => variant === 'twin' && activeDiffs.has(id);

    // Deep slate-indigo timber wall
    fillLinearRect(ctx, 0, 0, W, 316, [
      [0, '#1d2230'],
      [0.6, '#272c3d'],
      [1, '#312b29'],
    ]);

    // Warm oil-lamp ambient glow across right wall
    drawRadialGlow(ctx, 468, 286, 12, 195, 'rgba(255, 194, 96, 0.26)', 'rgba(255, 194, 96, 0)');

    // Stone-arched midnight window (center)
    ctx.save();
    const wx = 236;
    const wy = 34;
    const ww = 128;
    const wh = 178;
    ctx.beginPath();
    ctx.moveTo(wx, wy + wh);
    ctx.lineTo(wx, wy + 64);
    ctx.arc(wx + ww / 2, wy + 64, ww / 2, Math.PI, 0);
    ctx.lineTo(wx + ww, wy + wh);
    ctx.closePath();
    ctx.clip();

    fillLinearRect(ctx, wx, wy, ww, wh, [
      [0, '#0a1024'],
      [0.7, '#162447'],
      [1, '#263a62'],
    ]);

    // Crescent moon
    ctx.fillStyle = '#fae7a8';
    ctx.beginPath();
    ctx.arc(wx + 42, wy + 60, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0e1730';
    ctx.beginPath();
    ctx.arc(wx + 49, wy + 56, 14, 0, Math.PI * 2);
    ctx.fill();

    // Twinkling stars
    drawStar(ctx, wx + 88, wy + 46, 4, 4, 1.5, '#fff4c8');
    drawStar(ctx, wx + 28, wy + 104, 4, 3.5, 1.4, '#d9e6ff');
    drawStar(ctx, wx + 102, wy + 114, 4, 3, 1.2, '#fff4c8');

    // DIFFERENCE 2: Prominent golden star next to moon
    if (!hasDiff('moon-star')) {
      drawStar(ctx, 304, 92, 5, 8.5, 3.6, '#ffd86b');
    }

    // Distant rooftops
    ctx.fillStyle = '#0d1322';
    ctx.fillRect(wx, wy + 144, 46, 40);
    ctx.beginPath();
    ctx.moveTo(wx + 44, wy + 144);
    ctx.lineTo(wx + 74, wy + 118);
    ctx.lineTo(wx + 104, wy + 144);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(wx + 94, wy + 136, 40, 48);

    // Lead mullions
    ctx.strokeStyle = '#3b3430';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(wx + ww / 2, wy);
    ctx.lineTo(wx + ww / 2, wy + wh);
    ctx.moveTo(wx, wy + 110);
    ctx.lineTo(wx + ww, wy + 110);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = '#4e443d';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(wx, wy + wh);
    ctx.lineTo(wx, wy + 64);
    ctx.arc(wx + ww / 2, wy + 64, ww / 2, Math.PI, 0);
    ctx.lineTo(wx + ww, wy + wh);
    ctx.closePath();
    ctx.stroke();

    // Ornate pendulum wall clock (left)
    ctx.save();
    drawSoftShadow(ctx, 132, 168, 48, 86, 0.25);
    ctx.fillStyle = '#5c3c24';
    drawRoundedRect(ctx, 96, 152, 72, 118, 8);
    ctx.fill();
    ctx.fillStyle = '#2c1c12';
    drawRoundedRect(ctx, 110, 178, 44, 78, 4);
    ctx.fill();
    // Swinging brass pendulum (synced!)
    const swing = Math.sin(time * 2.2) * 0.16;
    ctx.save();
    ctx.translate(132, 182);
    ctx.rotate(swing);
    ctx.strokeStyle = '#d7ab54';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 56);
    ctx.stroke();
    ctx.fillStyle = '#f0c975';
    ctx.beginPath();
    ctx.arc(0, 56, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Clock bezel & face
    ctx.fillStyle = '#c89a45';
    ctx.beginPath();
    ctx.arc(132, 126, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7eed8';
    ctx.beginPath();
    ctx.arc(132, 126, 37, 0, Math.PI * 2);
    ctx.fill();
    // Hour ticks
    ctx.strokeStyle = '#2d231c';
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(132 + Math.cos(a) * 29, 126 + Math.sin(a) * 29);
      ctx.lineTo(132 + Math.cos(a) * 34, 126 + Math.sin(a) * 34);
      ctx.stroke();
    }
    // Hour hand (10 o'clock)
    ctx.strokeStyle = '#221a14';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(132, 126);
    ctx.lineTo(116, 114);
    ctx.stroke();
    // DIFFERENCE 1: Minute hand points to 2 vs 5
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(132, 126);
    if (!hasDiff('wall-clock-hands')) {
      ctx.lineTo(154, 112);
    } else {
      ctx.lineTo(148, 151);
    }
    ctx.stroke();
    ctx.fillStyle = '#c89a45';
    ctx.beginPath();
    ctx.arc(132, 126, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Hanging pocket-watch rack (center-right)
    ctx.fillStyle = '#6c492d';
    drawRoundedRect(ctx, 386, 108, 74, 10, 3);
    ctx.fill();
    // Left watch
    ctx.strokeStyle = '#d4a64c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(400, 118);
    ctx.lineTo(400, 146);
    ctx.stroke();
    ctx.fillStyle = '#dfb158';
    ctx.beginPath();
    ctx.arc(400, 156, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8f0dc';
    ctx.beginPath();
    ctx.arc(400, 156, 8.5, 0, Math.PI * 2);
    ctx.fill();

    // DIFFERENCE 3: Middle pocket watch present vs missing
    ctx.strokeStyle = '#d4a64c';
    ctx.beginPath();
    ctx.moveTo(422, 118);
    ctx.lineTo(422, 142);
    ctx.stroke();
    if (!hasDiff('pocket-watch')) {
      ctx.fillStyle = '#e8c16c';
      ctx.beginPath();
      ctx.arc(422, 156, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8f0dc';
      ctx.beginPath();
      ctx.arc(422, 156, 9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Right watch
    ctx.strokeStyle = '#c98e49';
    ctx.beginPath();
    ctx.moveTo(446, 118);
    ctx.lineTo(446, 144);
    ctx.stroke();
    ctx.fillStyle = '#cc8f4b';
    ctx.beginPath();
    ctx.arc(446, 154, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8f0dc';
    ctx.beginPath();
    ctx.arc(446, 154, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // Corkboard with horology blueprint (right wall)
    ctx.save();
    ctx.fillStyle = '#5e3f27';
    drawRoundedRect(ctx, 474, 86, 102, 112, 5);
    ctx.fill();
    ctx.fillStyle = '#a87d50';
    ctx.fillRect(481, 93, 88, 98);
    // Blueprint sheet
    ctx.fillStyle = '#254a78';
    ctx.fillRect(490, 106, 68, 74);
    ctx.strokeStyle = 'rgba(216, 238, 255, 0.75)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(524, 143, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(500, 143);
    ctx.lineTo(548, 143);
    ctx.moveTo(524, 119);
    ctx.lineTo(524, 167);
    ctx.stroke();
    // DIFFERENCE 4: Tack pin color & inner ring on blueprint
    ctx.fillStyle = hasDiff('blueprint-pin') ? '#57d48c' : '#e05348';
    ctx.beginPath();
    ctx.arc(524, 110, 4.5, 0, Math.PI * 2);
    ctx.fill();
    if (hasDiff('blueprint-pin')) {
      ctx.strokeStyle = '#ffd978';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(524, 143, 9, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Heavy oak workbench
    drawWoodPlanks(ctx, 0, 314, W, 126, '#69472c', 'rgba(30, 18, 10, 0.45)', 4);
    ctx.fillStyle = '#855b39';
    ctx.fillRect(0, 314, W, 6);

    // Leather toolbox (left workbench)
    ctx.save();
    drawSoftShadow(ctx, 84, 366, 54, 14, 0.3);
    ctx.fillStyle = '#733827';
    drawRoundedRect(ctx, 32, 318, 102, 50, 6);
    ctx.fill();
    ctx.fillStyle = '#8d4732';
    ctx.fillRect(32, 318, 102, 16);
    ctx.fillStyle = '#d4a64c';
    ctx.fillRect(75, 330, 16, 9);
    ctx.strokeStyle = '#472116';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(83, 318, 14, Math.PI, 0);
    ctx.stroke();
    ctx.restore();

    // Scattered brass gears on workbench
    drawSoftShadow(ctx, 236, 378, 42, 12, 0.25);
    drawBrassGear(ctx, 188, 366, 22, 16, 10, '#c89742', '#7a571e', 0.2);
    drawBrassGear(ctx, 236, 368, 30, 23, 12, '#e2b75c', '#825d21', 0.5);
    drawBrassGear(ctx, 282, 356, 17, 12, 8, '#b8833c', '#6b491c', 0.1);
    // DIFFERENCE 5: Center jewel in main brass gear
    ctx.fillStyle = hasDiff('gear-jewel') ? '#49c5e8' : '#d63e4d';
    ctx.beginPath();
    ctx.arc(236, 368, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.arc(234, 366, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Glass bell jar with glowing filament clockwork (center-right)
    ctx.save();
    drawSoftShadow(ctx, 360, 362, 38, 10, 0.28);
    ctx.fillStyle = '#472f1e';
    drawRoundedRect(ctx, 324, 348, 72, 15, 5);
    ctx.fill();
    drawRadialGlow(ctx, 360, 304, 4, 46, 'rgba(255, 222, 130, 0.45)', 'rgba(255, 222, 130, 0)');
    drawBrassGear(ctx, 360, 312, 18, 13, 9, '#f0c975', '#8f6724', time * 0.4);
    ctx.fillStyle = 'rgba(210, 238, 255, 0.16)';
    ctx.strokeStyle = 'rgba(225, 244, 255, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(332, 348);
    ctx.lineTo(332, 294);
    ctx.arc(360, 294, 28, Math.PI, 0);
    ctx.lineTo(388, 348);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Glowing brass oil lamp (right workbench)
    ctx.save();
    drawSoftShadow(ctx, 468, 364, 30, 9, 0.3);
    // Base
    ctx.fillStyle = '#cfa048';
    ctx.beginPath();
    ctx.ellipse(468, 356, 26, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b48332';
    ctx.beginPath();
    ctx.ellipse(468, 336, 22, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    // DIFFERENCE 6: Lamp ornamental band & flame color
    ctx.fillStyle = hasDiff('lamp-base') ? '#3ea38a' : '#7a2c2c';
    ctx.fillRect(447, 332, 42, 6);
    // Glass chimney
    ctx.fillStyle = 'rgba(255, 245, 214, 0.22)';
    ctx.strokeStyle = 'rgba(255, 244, 214, 0.6)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(454, 320);
    ctx.quadraticCurveTo(446, 296, 458, 266);
    ctx.lineTo(478, 266);
    ctx.quadraticCurveTo(490, 296, 482, 320);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Flame
    ctx.fillStyle = hasDiff('lamp-base') ? '#7ef0ff' : '#ffcf5c';
    ctx.beginPath();
    ctx.moveTo(468, 282);
    ctx.quadraticCurveTo(476, 300, 468, 314);
    ctx.quadraticCurveTo(460, 300, 468, 282);
    ctx.fill();
    ctx.restore();

    // Watchmaker loupe & screwdriver foreground right
    ctx.fillStyle = '#332925';
    ctx.beginPath();
    ctx.ellipse(544, 382, 16, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8ec5d9';
    ctx.beginPath();
    ctx.ellipse(544, 380, 10, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    drawPaperTexture(ctx, W, H, 0.035);
  },
};

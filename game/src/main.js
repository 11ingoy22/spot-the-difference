import { AudioEngine } from './audio.js';
import { InputController } from './input.js';
import {
  buildScenePlatesAndHitMasks,
  hitTestDifferences,
  isClickInsideFoundDifference,
} from './pixel-diff.js';
import { CANVAS_H, CANVAS_W, DualPanelRenderer } from './renderer.js';
import { CHAPTER_SCENES, createEndlessRemixScene } from './scenes/registry.js';
import {
  BASE_FIND_SCORE,
  PENALTY_SECONDS,
  computeAccuracy,
  computeStars,
  createLevelState,
  formatClock,
  loadProgress,
  saveChapterProgress,
} from './state.js';

const dom = {
  tierBadge: document.getElementById('tier-badge'),
  chapterSubtitle: document.getElementById('chapter-subtitle'),
  btnPrevStage: document.getElementById('btn-prev-stage'),
  btnNextStage: document.getElementById('btn-next-stage'),
  remainingCount: document.getElementById('remaining-count'),
  totalCount: document.getElementById('total-count'),
  diffPips: document.getElementById('diff-pips'),
  timerBlock: document.getElementById('timer-block'),
  timerValue: document.getElementById('timer-value'),
  timerFill: document.getElementById('timer-fill'),
  scoreValue: document.getElementById('score-value'),
  streakChip: document.getElementById('streak-chip'),
  streakValue: document.getElementById('streak-value'),
  hintBadge: document.getElementById('hint-badge'),
  btnHint: document.getElementById('btn-hint'),
  btnLoupe: document.getElementById('btn-loupe'),
  loupeLabel: document.getElementById('loupe-label'),
  btnChapters: document.getElementById('btn-chapters'),
  btnSound: document.getElementById('btn-sound'),
  soundIcon: document.getElementById('sound-icon'),
  btnPause: document.getElementById('btn-pause'),
  stageFrame: document.getElementById('stage-frame'),
  canvasLeft: document.getElementById('canvas-left'),
  canvasRight: document.getElementById('canvas-right'),
  statusBanner: document.getElementById('status-banner'),
  bannerDot: document.getElementById('banner-dot'),
  modalChapters: document.getElementById('modal-chapters'),
  chapterGrid: document.getElementById('chapter-grid'),
  btnCloseChapters: document.getElementById('btn-close-chapters'),
  btnEndless: document.getElementById('btn-endless'),
  modalResult: document.getElementById('modal-result'),
  resultEyebrow: document.getElementById('result-eyebrow'),
  resultTitle: document.getElementById('result-title'),
  resultStars: document.getElementById('result-stars'),
  metricFound: document.getElementById('metric-found'),
  metricTime: document.getElementById('metric-time'),
  metricAccuracy: document.getElementById('metric-accuracy'),
  metricScore: document.getElementById('metric-score'),
  btnReview: document.getElementById('btn-review'),
  btnReplay: document.getElementById('btn-replay'),
  btnNext: document.getElementById('btn-next'),
  modalPause: document.getElementById('modal-pause'),
  btnResume: document.getElementById('btn-resume'),
  btnPauseChapters: document.getElementById('btn-pause-chapters'),
};

const audio = new AudioEngine();
const renderer = new DualPanelRenderer(dom.canvasLeft, dom.canvasRight);
const plateCache = new Map();

let currentChapterIndex = 0;
let endlessMode = false;
let endlessRound = 1;
let totalCampaignScore = 0;
let state = null;
let lastFrameMs = performance.now();

function getBakedScene(scene) {
  if (!scene.id.startsWith('remix-') && plateCache.has(scene.id)) {
    return plateCache.get(scene.id);
  }
  const baked = buildScenePlatesAndHitMasks(scene);
  if (!scene.id.startsWith('remix-')) {
    plateCache.set(scene.id, baked);
  }
  return baked;
}

function setBanner(text, tone = '') {
  dom.statusBanner.textContent = text;
  dom.statusBanner.className = `status-banner${tone ? ` ${tone}` : ''}`;
  if (tone === 'good') dom.bannerDot.style.background = '#2ed598';
  else if (tone === 'miss') dom.bannerDot.style.background = '#ff5252';
  else if (tone === 'hint') dom.bannerDot.style.background = '#ffe6a3';
  else dom.bannerDot.style.background = '#f3c86b';
}

function updateSoundIcon() {
  dom.soundIcon.textContent = audio.muted ? '🔇' : '🔊';
}

function rebuildPips() {
  dom.diffPips.innerHTML = '';
  for (const diff of state.resolvedDiffs) {
    const pip = document.createElement('span');
    pip.className = `diff-pip${state.foundIds.has(diff.id) ? ' found' : ''}`;
    pip.title = state.foundIds.has(diff.id) ? diff.label : '未发现的差异';
    dom.diffPips.appendChild(pip);
  }
}

function syncHud() {
  const total = state.resolvedDiffs.length;
  const remaining = total - state.foundIds.size;
  const stageNum = String(state.scene.number).padStart(2, '0');
  const tierKey = (state.scene.tier || 'Apprentice').toLowerCase();

  dom.tierBadge.textContent = endlessMode
    ? `REMIX #${endlessRound}`
    : `STAGE ${stageNum} · ${state.scene.tier.toUpperCase()}`;
  dom.tierBadge.className = `tier-badge tier-${tierKey === 'remix' ? 'master' : tierKey}`;

  dom.chapterSubtitle.textContent = `${state.scene.subtitle} · ${state.scene.title}`;
  dom.remainingCount.textContent = String(remaining);
  dom.totalCount.textContent = String(total);
  dom.scoreValue.textContent = (totalCampaignScore + state.score).toLocaleString('en-US');
  dom.streakValue.textContent = `×${state.streak}`;
  dom.streakChip.classList.toggle('hot', state.streak >= 3);
  dom.hintBadge.textContent = String(state.hintsLeft);
  dom.btnHint.disabled = state.hintsLeft <= 0 || state.finished || state.paused;

  dom.btnLoupe.classList.toggle('active', state.loupeEnabled);
  dom.loupeLabel.textContent = `放大镜 ${state.loupeZoom.toFixed(1)}×`;

  dom.timerValue.textContent = formatClock(state.timeLeft);
  const ratio = Math.max(0, Math.min(1, state.timeLeft / state.timeLimit));
  dom.timerFill.style.width = `${(ratio * 100).toFixed(1)}%`;

  const danger = state.timeLeft <= 20 && !state.finished;
  const warning = !danger && state.timeLeft <= 38 && !state.finished;
  dom.timerBlock.classList.toggle('danger', danger);
  dom.timerBlock.classList.toggle('warning', warning);
  dom.stageFrame.classList.toggle('urgency-danger', danger);
  dom.stageFrame.classList.toggle('urgency-warning', warning);
  dom.stageFrame.classList.toggle('paused', state.paused);
}

function spawnFindParticles(x, y) {
  const colors = ['#ffe6a3', '#2ed598', '#58d5e8', '#ff9f43'];
  for (let i = 0; i < 22; i++) {
    const angle = (Math.PI * 2 * i) / 22 + Math.random() * 0.22;
    const speed = 48 + Math.random() * 105;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: colors[i % colors.length],
      life: 0.55 + Math.random() * 0.25,
      maxLife: 0.8,
      size: 2.6 + Math.random() * 2.8,
    });
  }
}

function loadScene(scene) {
  const keepLoupe = state ? state.loupeEnabled : false;
  const prevZoom = state ? state.loupeZoom : 2.6;
  const baked = getBakedScene(scene);
  state = createLevelState(scene, baked, keepLoupe, prevZoom);

  dom.modalResult.classList.add('hidden');
  dom.modalPause.classList.add('hidden');
  dom.modalChapters.classList.add('hidden');
  rebuildPips();
  syncHud();
  setBanner(
    `第 ${scene.number} 关《${scene.subtitle}》：共 ${state.resolvedDiffs.length} 处细节差异，右键或按 Z 可开启高倍放大镜。`
  );
}

function startChapter(index) {
  endlessMode = false;
  currentChapterIndex = ((index % CHAPTER_SCENES.length) + CHAPTER_SCENES.length) % CHAPTER_SCENES.length;
  loadScene(CHAPTER_SCENES[currentChapterIndex]);
}

function startEndlessRound(roundNum = 1) {
  endlessMode = true;
  endlessRound = roundNum;
  loadScene(createEndlessRemixScene(roundNum));
}

function handleInspect(x, y, side) {
  if (!state || state.paused) return;
  if (state.finished) {
    // If reviewing plates after finish, clicking re-opens result modal
    dom.modalResult.classList.remove('hidden');
    return;
  }

  const nowMs = performance.now();
  state.clicks += 1;

  // Pixel-exact hit test against dilated pixel bitmask + true visual centroid
  const matched = hitTestDifferences(x, y, state.resolvedDiffs, state.foundIds, state.hitGrid);

  if (matched) {
    state.hits += 1;
    state.foundIds.add(matched.id);
    state.foundAnimations.set(matched.id, nowMs);
    const points = BASE_FIND_SCORE * state.streak;
    state.score += points;
    audio.playFind(state.streak);
    const usedStreak = state.streak;
    state.streak = Math.min(8, state.streak + 1);

    if (state.activeHint && state.activeHint.id === matched.id) {
      state.activeHint = null;
    }

    spawnFindParticles(matched.cx, matched.cy);
    state.callouts.push({
      x: matched.cx,
      y: matched.cy - matched.ry - 6,
      text: usedStreak >= 2 ? `COMBO ×${usedStreak} · +${points}` : `+${points}`,
      color: '#ffe6a3',
      startMs: nowMs,
    });

    const left = state.resolvedDiffs.length - state.foundIds.size;
    setBanner(
      left > 0
        ? `精准命中！【${matched.label}】— 还剩 ${left} 处差异。`
        : `全部找齐！【${matched.label}】— 画卷鉴定大功告成！`,
      'good'
    );
    rebuildPips();
    syncHud();

    if (left === 0) {
      finishLevel(true);
    }
  } else {
    // Ignore re-clicks on already-found differences so player is never unfairly penalized
    if (isClickInsideFoundDifference(x, y, state.resolvedDiffs, state.foundIds, state.hitGrid)) {
      state.clicks -= 1;
      return;
    }

    state.misses += 1;
    state.streak = 1;
    state.timeLeft = Math.max(0, state.timeLeft - PENALTY_SECONDS);
    audio.playMiss();
    state.missMarks.push({ x, y, panel: side, startMs: nowMs });
    state.callouts.push({
      x,
      y: y - 14,
      text: `-${PENALTY_SECONDS}s`,
      color: '#ff7675',
      startMs: nowMs,
    });

    dom.stageFrame.classList.remove('shake');
    void dom.stageFrame.offsetWidth;
    dom.stageFrame.classList.add('shake');
    setBanner(`此处两幅画完全一致 — 扣除 ${PENALTY_SECONDS} 秒，连击重置。试试右键放大镜观察细节！`, 'miss');
    syncHud();

    if (state.timeLeft <= 0) {
      finishLevel(false);
    }
  }
}

function triggerHint() {
  if (!state || state.paused || state.finished || state.hintsLeft <= 0) return;
  const unfound = state.resolvedDiffs.filter((d) => !state.foundIds.has(d.id));
  if (unfound.length === 0) return;

  let target = unfound[0];
  let radius = 52;
  if (state.activeHint && unfound.some((d) => d.id === state.activeHint.id)) {
    target = unfound.find((d) => d.id === state.activeHint.id);
    radius = Math.max(26, state.activeHint.radius - 14);
  } else {
    target = unfound.reduce((best, item) => {
      const dItem = Math.hypot(item.cx - state.cursor.x, item.cy - state.cursor.y);
      const dBest = Math.hypot(best.cx - state.cursor.x, best.cy - state.cursor.y);
      return dItem < dBest ? item : best;
    }, unfound[0]);
  }

  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  const nowMs = performance.now();
  state.activeHint = {
    id: target.id,
    x: target.cx,
    y: target.cy,
    radius,
    startMs: nowMs,
    expiresMs: nowMs + 8500,
  };
  audio.playHint();
  setBanner('线索罗盘已激活：请仔细对比金色脉冲罗盘圈内的微细节！', 'hint');
  syncHud();
}

function finishLevel(won) {
  state.finished = true;
  state.won = won;
  state.revealMissed = !won;
  const timeBonus = won ? Math.round(state.timeLeft) * 15 : 0;
  const plateScore = state.score + timeBonus;
  state.score = plateScore;

  if (won) {
    totalCampaignScore += plateScore;
    audio.playLevelClear();
  } else {
    audio.playTimeout();
  }

  const stars = computeStars(state);
  if (won && !endlessMode) {
    saveChapterProgress(state.scene.id, stars, plateScore);
  }

  dom.resultEyebrow.textContent = won
    ? endlessMode
      ? `REMIX #${endlessRound} CLEARED`
      : `STAGE ${String(state.scene.number).padStart(2, '0')} VERIFIED`
    : 'TIME EXPIRED · 时间耗尽';
  dom.resultTitle.textContent = won ? `《${state.scene.subtitle}》完美破案！` : '倒计时结束，未找齐全部差异';
  dom.resultStars.textContent = won ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '☆☆☆';
  dom.metricFound.textContent = `${state.foundIds.size} / ${state.resolvedDiffs.length}`;
  dom.metricTime.textContent = formatClock(state.timeLeft);
  dom.metricAccuracy.textContent = `${computeAccuracy(state)}%`;
  dom.metricScore.textContent = plateScore.toLocaleString('en-US');

  if (endlessMode) {
    dom.btnNext.textContent = won ? `下一轮混洗 (R${endlessRound + 1}) →` : '重新挑战混洗 →';
  } else if (currentChapterIndex < CHAPTER_SCENES.length - 1) {
    dom.btnNext.textContent = `下一关：第 ${currentChapterIndex + 2} 关 →`;
  } else {
    dom.btnNext.textContent = '开启随机混洗模式 →';
  }

  syncHud();
  setTimeout(() => {
    dom.modalResult.classList.remove('hidden');
  }, won ? 550 : 220);
}

function openChaptersModal() {
  state.paused = true;
  syncHud();
  const progress = loadProgress();
  dom.chapterGrid.innerHTML = '';

  CHAPTER_SCENES.forEach((scene, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `chapter-card${!endlessMode && idx === currentChapterIndex ? ' current' : ''}`;

    const thumb = document.createElement('canvas');
    thumb.width = 420;
    thumb.height = 280;
    thumb.className = 'chapter-thumb';
    const tctx = thumb.getContext('2d');
    const baked = getBakedScene(scene);
    tctx.drawImage(baked.origCanvas, 0, 0, 420, 280);

    const saved = progress[scene.id] ?? { stars: 0, bestScore: 0 };
    const starsStr = '★'.repeat(saved.stars) + '☆'.repeat(3 - saved.stars);

    const metaTop = document.createElement('div');
    metaTop.className = 'chapter-meta';
    metaTop.innerHTML = `<span>STAGE ${String(scene.number).padStart(2, '0')} · ${scene.tier}</span><span class="chapter-stars">${starsStr}</span>`;

    const sub = document.createElement('div');
    sub.className = 'chapter-sub';
    sub.textContent = scene.subtitle;

    const name = document.createElement('div');
    name.className = 'chapter-name';
    name.textContent = scene.title;

    const metaBot = document.createElement('div');
    metaBot.className = 'chapter-meta';
    metaBot.innerHTML = `<span>${scene.differences.length} 处不同 · ${formatClock(scene.timeLimit)}</span><span>${saved.bestScore ? `${saved.bestScore} 分` : '未通关'}</span>`;

    card.append(thumb, metaTop, sub, name, metaBot);
    card.addEventListener('click', () => startChapter(idx));
    dom.chapterGrid.appendChild(card);
  });

  dom.modalPause.classList.add('hidden');
  dom.modalChapters.classList.remove('hidden');
}

function togglePause() {
  if (!state || state.finished) return;
  if (!dom.modalChapters.classList.contains('hidden')) {
    dom.modalChapters.classList.add('hidden');
    state.paused = false;
    syncHud();
    return;
  }
  state.paused = !state.paused;
  dom.modalPause.classList.toggle('hidden', !state.paused);
  syncHud();
}

function adjustLoupeZoom(delta) {
  if (!state) return;
  if (!state.loupeEnabled) {
    state.loupeEnabled = true;
  }
  state.loupeZoom = Math.max(1.8, Math.min(4.0, Math.round((state.loupeZoom + delta) * 10) / 10));
  state.cursor.visible = true;
  syncHud();
}

const input = new InputController(dom.canvasLeft, dom.canvasRight, {
  onMove(x, y, side) {
    if (!state) return;
    state.cursor.x = x;
    state.cursor.y = y;
    state.cursor.activePanel = side;
    state.cursor.visible = true;
  },
  onLeave() {
    if (state) state.cursor.visible = false;
  },
  onInspect(x, y, side) {
    handleInspect(x, y, side);
  },
  onKeyboardInspect() {
    if (state && !state.paused && !state.finished) {
      state.cursor.visible = true;
      handleInspect(state.cursor.x, state.cursor.y, state.cursor.activePanel);
    }
  },
  onHint() {
    triggerHint();
  },
  onToggleLoupe() {
    if (!state) return;
    state.loupeEnabled = !state.loupeEnabled;
    if (state.loupeEnabled) state.cursor.visible = true;
    syncHud();
    setBanner(
      state.loupeEnabled
        ? `光学放大镜已开启（当前 ${state.loupeZoom.toFixed(1)}×），滚动鼠标滚轮可在 1.8×–4.0× 之间自由变焦。`
        : '光学放大镜已关闭，右键或按 Z 随时重新开启。'
    );
  },
  onAdjustZoom(delta) {
    adjustLoupeZoom(delta);
  },
  onTogglePause() {
    togglePause();
  },
  onToggleMute() {
    audio.toggleMute();
    updateSoundIcon();
  },
  onOpenChapters() {
    openChaptersModal();
  },
  onSelectChapter(idx) {
    if (idx >= 0 && idx < CHAPTER_SCENES.length) startChapter(idx);
  },
});

// Wire HUD & Modal Buttons
dom.btnPrevStage.addEventListener('click', () => startChapter(currentChapterIndex - 1));
dom.btnNextStage.addEventListener('click', () => startChapter(currentChapterIndex + 1));
dom.btnHint.addEventListener('click', triggerHint);
dom.btnLoupe.addEventListener('click', () => {
  state.loupeEnabled = !state.loupeEnabled;
  if (state.loupeEnabled) state.cursor.visible = true;
  syncHud();
});
dom.btnChapters.addEventListener('click', openChaptersModal);
dom.btnCloseChapters.addEventListener('click', () => {
  dom.modalChapters.classList.add('hidden');
  state.paused = false;
  syncHud();
});
dom.btnEndless.addEventListener('click', () => startEndlessRound(1));
dom.btnSound.addEventListener('click', () => {
  audio.toggleMute();
  updateSoundIcon();
});
dom.btnPause.addEventListener('click', togglePause);
dom.btnResume.addEventListener('click', togglePause);
dom.btnPauseChapters.addEventListener('click', openChaptersModal);
dom.btnReview.addEventListener('click', () => {
  state.revealMissed = true;
  dom.modalResult.classList.add('hidden');
  setBanner('复盘模式：已为你标出本关所有差异位置（点击任意画布可返回结算面板）。', 'hint');
});
dom.btnReplay.addEventListener('click', () => {
  if (endlessMode) startEndlessRound(endlessRound);
  else startChapter(currentChapterIndex);
});
dom.btnNext.addEventListener('click', () => {
  if (endlessMode) startEndlessRound(endlessRound + 1);
  else if (currentChapterIndex < CHAPTER_SCENES.length - 1) startChapter(currentChapterIndex + 1);
  else startEndlessRound(1);
});

function tick(nowMs) {
  const dtSec = Math.min(0.1, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;

  if (state) {
    // Gentle synchronized dust mote drift
    for (const m of state.dustMotes) {
      m.x = (m.x + m.vx * dtSec + CANVAS_W) % CANVAS_W;
      m.y = (m.y + m.vy * dtSec + CANVAS_H) % CANVAS_H;
    }

    if (!state.paused && !state.finished) {
      input.updateKeyboardCursor(state.cursor, dtSec);
      state.timeLeft = Math.max(0, state.timeLeft - dtSec);

      const wholeSec = Math.ceil(state.timeLeft);
      if (wholeSec < state.lastTickSecond) {
        state.lastTickSecond = wholeSec;
        if (wholeSec > 0 && wholeSec <= 20) {
          audio.playTick(wholeSec <= 10);
        }
        syncHud();
      } else {
        const ratio = Math.max(0, Math.min(1, state.timeLeft / state.timeLimit));
        dom.timerFill.style.width = `${(ratio * 100).toFixed(1)}%`;
      }

      if (state.timeLeft <= 0) {
        finishLevel(false);
      }
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dtSec;
      p.y += p.vy * dtSec;
      p.vy += 140 * dtSec;
      p.life -= dtSec;
      if (p.life <= 0) state.particles.splice(i, 1);
    }
    state.missMarks = state.missMarks.filter((m) => nowMs - m.startMs < 720);
    state.callouts = state.callouts.filter((c) => nowMs - c.startMs < 1000);

    renderer.renderFrame(state, nowMs);
  }

  requestAnimationFrame(tick);
}

// Initial boot (supports ?chapter=1..10)
updateSoundIcon();
const params = new URLSearchParams(window.location.search);
const requestedChapter = Number(params.get('chapter'));
if (Number.isInteger(requestedChapter) && requestedChapter >= 1 && requestedChapter <= CHAPTER_SCENES.length) {
  startChapter(requestedChapter - 1);
} else {
  startChapter(0);
}
requestAnimationFrame(tick);

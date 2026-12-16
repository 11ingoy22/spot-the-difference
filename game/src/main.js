import { AudioEngine } from './audio.js';
import { InputController } from './input.js';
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
  chapterSubtitle: document.getElementById('chapter-subtitle'),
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
  btnChapters: document.getElementById('btn-chapters'),
  btnSound: document.getElementById('btn-sound'),
  soundIcon: document.getElementById('sound-icon'),
  btnPause: document.getElementById('btn-pause'),
  stageFrame: document.getElementById('stage-frame'),
  canvasLeft: document.getElementById('canvas-left'),
  canvasRight: document.getElementById('canvas-right'),
  statusBanner: document.getElementById('status-banner'),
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
  btnReplay: document.getElementById('btn-replay'),
  btnNext: document.getElementById('btn-next'),
  modalPause: document.getElementById('modal-pause'),
  btnResume: document.getElementById('btn-resume'),
  btnPauseChapters: document.getElementById('btn-pause-chapters'),
};

const audio = new AudioEngine();
const renderer = new DualPanelRenderer(dom.canvasLeft, dom.canvasRight);

let currentChapterIndex = 0;
let endlessMode = false;
let endlessRound = 1;
let totalCampaignScore = 0;
let state = createLevelState(CHAPTER_SCENES[0]);
let lastFrameMs = performance.now();

function setBanner(text, tone = '') {
  dom.statusBanner.textContent = text;
  dom.statusBanner.className = `status-banner${tone ? ` ${tone}` : ''}`;
}

function updateSoundIcon() {
  dom.soundIcon.textContent = audio.muted ? '🔇' : '🔊';
}

function rebuildPips() {
  dom.diffPips.innerHTML = '';
  for (const diff of state.scene.differences) {
    const pip = document.createElement('span');
    pip.className = `diff-pip${state.foundIds.has(diff.id) ? ' found' : ''}`;
    pip.title = state.foundIds.has(diff.id) ? diff.label : 'Unfound difference';
    dom.diffPips.appendChild(pip);
  }
}

function syncHud() {
  const total = state.scene.differences.length;
  const remaining = total - state.foundIds.size;

  dom.chapterSubtitle.textContent = `${state.scene.roman} · ${state.scene.title} (${state.scene.difficulty})`;
  dom.remainingCount.textContent = String(remaining);
  dom.totalCount.textContent = String(total);
  dom.scoreValue.textContent = (totalCampaignScore + state.score).toLocaleString('en-US');
  dom.streakValue.textContent = `x${state.streak}`;
  dom.streakChip.classList.toggle('hot', state.streak >= 3);
  dom.hintBadge.textContent = String(state.hintsLeft);
  dom.btnHint.disabled = state.hintsLeft <= 0 || state.finished || state.paused;
  dom.btnLoupe.classList.toggle('active', state.loupeEnabled);

  dom.timerValue.textContent = formatClock(state.timeLeft);
  const ratio = Math.max(0, Math.min(1, state.timeLeft / state.timeLimit));
  dom.timerFill.style.width = `${(ratio * 100).toFixed(1)}%`;

  const danger = state.timeLeft <= 18 && !state.finished;
  const warning = !danger && state.timeLeft <= 32 && !state.finished;
  dom.timerBlock.classList.toggle('danger', danger);
  dom.timerBlock.classList.toggle('warning', warning);
  dom.stageFrame.classList.toggle('urgency-danger', danger);
  dom.stageFrame.classList.toggle('urgency-warning', warning);
  dom.stageFrame.classList.toggle('paused', state.paused);
}

function spawnFindParticles(x, y) {
  const colors = ['#ffe29a', '#57c994', '#fff5d6', '#f2a64b'];
  for (let i = 0; i < 18; i++) {
    const angle = (Math.PI * 2 * i) / 18 + Math.random() * 0.2;
    const speed = 42 + Math.random() * 88;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: colors[i % colors.length],
      life: 0.55 + Math.random() * 0.25,
      maxLife: 0.8,
      size: 2.5 + Math.random() * 2.5,
    });
  }
}

function loadScene(scene) {
  state = createLevelState(scene);
  dom.modalResult.classList.add('hidden');
  dom.modalPause.classList.add('hidden');
  dom.modalChapters.classList.add('hidden');
  rebuildPips();
  syncHud();
  setBanner(`Spot all ${scene.differences.length} differences in ${scene.title}.`);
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
  if (state.paused || state.finished) return;
  const nowMs = performance.now();
  state.clicks += 1;

  // Check if clicking an unfound difference
  let matched = null;
  let bestDist = Infinity;
  for (const diff of state.scene.differences) {
    if (state.foundIds.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r + 8 && dist < bestDist) {
      matched = diff;
      bestDist = dist;
    }
  }

  if (matched) {
    state.hits += 1;
    state.foundIds.add(matched.id);
    state.foundAnimations.set(matched.id, nowMs);
    const points = BASE_FIND_SCORE * state.streak;
    state.score += points;
    audio.playFind(state.streak);
    state.streak = Math.min(6, state.streak + 1);
    if (state.activeHint && state.activeHint.id === matched.id) {
      state.activeHint = null;
    }

    spawnFindParticles(matched.x, matched.y);
    state.callouts.push({
      x: matched.x,
      y: matched.y - 18,
      text: `+${points}`,
      color: '#ffe29a',
      startMs: nowMs,
    });

    const left = state.scene.differences.length - state.foundIds.size;
    setBanner(
      left > 0
        ? `Found: ${matched.label}! ${left} remaining.`
        : `Found: ${matched.label}! Plate complete!`,
      'good'
    );
    rebuildPips();
    syncHud();

    if (left === 0) {
      finishLevel(true);
    }
  } else {
    // Ignore accidental re-clicks on already-found markers
    const onAlreadyFound = state.scene.differences.some(
      (d) => state.foundIds.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r + 4
    );
    if (onAlreadyFound) {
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
      color: '#ff8a8a',
      startMs: nowMs,
    });

    dom.stageFrame.classList.remove('shake');
    void dom.stageFrame.offsetWidth;
    dom.stageFrame.classList.add('shake');
    setBanner(`Nothing unusual there — ${PENALTY_SECONDS}s penalty and streak reset.`, 'miss');
    syncHud();

    if (state.timeLeft <= 0) {
      finishLevel(false);
    }
  }
}

function triggerHint() {
  if (state.paused || state.finished || state.hintsLeft <= 0) return;
  const unfound = state.scene.differences.filter((d) => !state.foundIds.has(d.id));
  if (unfound.length === 0) return;

  // Prefer the currently hinted difference (narrowing its ring) or pick nearest to cursor
  let target = unfound[0];
  let radius = 44;
  if (state.activeHint && unfound.some((d) => d.id === state.activeHint.id)) {
    target = unfound.find((d) => d.id === state.activeHint.id);
    radius = Math.max(24, state.activeHint.radius - 12);
  } else {
    target = unfound.reduce((best, item) => {
      const dItem = Math.hypot(item.x - state.cursor.x, item.y - state.cursor.y);
      const dBest = Math.hypot(best.x - state.cursor.x, best.y - state.cursor.y);
      return dItem < dBest ? item : best;
    }, unfound[0]);
  }

  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  const nowMs = performance.now();
  state.activeHint = {
    id: target.id,
    x: target.x,
    y: target.y,
    radius,
    startMs: nowMs,
    expiresMs: nowMs + 7500,
  };
  audio.playHint();
  setBanner('Hint active: inspect inside the glowing golden compass ring.', 'hint');
  syncHud();
}

function finishLevel(won) {
  state.finished = true;
  state.won = won;
  const timeBonus = won ? Math.round(state.timeLeft) * 12 : 0;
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
      ? `REMIX ROUND ${endlessRound} CLEARED`
      : `CHAPTER ${state.scene.roman} RESTORED`
    : 'TIME EXPIRED';
  dom.resultTitle.textContent = won ? 'All Differences Spotted!' : 'The Clock Ran Out';
  dom.resultStars.textContent = won ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '☆☆☆';
  dom.metricFound.textContent = `${state.foundIds.size} / ${state.scene.differences.length}`;
  dom.metricTime.textContent = formatClock(state.timeLeft);
  dom.metricAccuracy.textContent = `${computeAccuracy(state)}%`;
  dom.metricScore.textContent = plateScore.toLocaleString('en-US');

  if (endlessMode) {
    dom.btnNext.textContent = won ? `Next Remix (R${endlessRound + 1}) →` : 'Try New Remix →';
  } else if (currentChapterIndex < CHAPTER_SCENES.length - 1) {
    dom.btnNext.textContent = 'Next Chapter →';
  } else {
    dom.btnNext.textContent = 'Start Endless Remix →';
  }

  syncHud();
  setTimeout(() => {
    dom.modalResult.classList.remove('hidden');
  }, won ? 520 : 180);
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
    thumb.width = CANVAS_W;
    thumb.height = CANVAS_H;
    thumb.className = 'chapter-thumb';
    const tctx = thumb.getContext('2d');
    scene.render(tctx, 'original', 0, new Set());

    const saved = progress[scene.id] ?? { stars: 0, bestScore: 0 };
    const starsStr = '★'.repeat(saved.stars) + '☆'.repeat(3 - saved.stars);

    const metaTop = document.createElement('div');
    metaTop.className = 'chapter-meta';
    metaTop.innerHTML = `<span>Chapter ${scene.roman} · ${scene.difficulty}</span><span class="chapter-stars">${starsStr}</span>`;

    const name = document.createElement('div');
    name.className = 'chapter-name';
    name.textContent = scene.title;

    const metaBot = document.createElement('div');
    metaBot.className = 'chapter-meta';
    metaBot.innerHTML = `<span>${scene.differences.length} differences · ${formatClock(scene.timeLimit)}</span><span>${saved.bestScore ? `${saved.bestScore} pts` : 'Unplayed'}</span>`;

    card.append(thumb, metaTop, name, metaBot);
    card.addEventListener('click', () => startChapter(idx));
    dom.chapterGrid.appendChild(card);
  });

  dom.modalPause.classList.add('hidden');
  dom.modalChapters.classList.remove('hidden');
}

function togglePause() {
  if (state.finished) return;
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

const input = new InputController(dom.canvasLeft, dom.canvasRight, {
  onMove(x, y, side) {
    state.cursor.x = x;
    state.cursor.y = y;
    state.cursor.activePanel = side;
    state.cursor.visible = true;
  },
  onLeave() {
    state.cursor.visible = false;
  },
  onInspect(x, y, side) {
    handleInspect(x, y, side);
  },
  onKeyboardInspect() {
    if (!state.paused && !state.finished) {
      state.cursor.visible = true;
      handleInspect(state.cursor.x, state.cursor.y, state.cursor.activePanel);
    }
  },
  onHint() {
    triggerHint();
  },
  onToggleLoupe() {
    state.loupeEnabled = !state.loupeEnabled;
    if (state.loupeEnabled) state.cursor.visible = true;
    syncHud();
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

// Wire HUD & modal buttons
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

  if (!state.paused && !state.finished) {
    input.updateKeyboardCursor(state.cursor, dtSec);
    state.timeLeft = Math.max(0, state.timeLeft - dtSec);

    const wholeSec = Math.ceil(state.timeLeft);
    if (wholeSec < state.lastTickSecond) {
      state.lastTickSecond = wholeSec;
      if (wholeSec > 0 && wholeSec <= 18) {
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

  // Update sparkle particles
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx * dtSec;
    p.y += p.vy * dtSec;
    p.vy += 120 * dtSec;
    p.life -= dtSec;
    if (p.life <= 0) state.particles.splice(i, 1);
  }
  state.missMarks = state.missMarks.filter((m) => nowMs - m.startMs < 750);
  state.callouts = state.callouts.filter((c) => nowMs - c.startMs < 1000);

  renderer.renderFrame(state, nowMs);
  requestAnimationFrame(tick);
}

// Initial boot (supports optional ?chapter=1..5)
updateSoundIcon();
const params = new URLSearchParams(window.location.search);
const requestedChapter = Number(params.get('chapter'));
if (Number.isInteger(requestedChapter) && requestedChapter >= 1 && requestedChapter <= CHAPTER_SCENES.length) {
  startChapter(requestedChapter - 1);
} else {
  startChapter(0);
}
requestAnimationFrame(tick);

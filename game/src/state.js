/**
 * Central game state, scoring, streak combo, timer, hints, and local progress persistence.
 */

const STORAGE_KEY = 'twin-atelier-progress-v1';

export const PENALTY_SECONDS = 5;
export const BASE_FIND_SCORE = 150;

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveChapterProgress(chapterId, stars, score) {
  const data = loadProgress();
  const prev = data[chapterId] ?? { stars: 0, bestScore: 0 };
  data[chapterId] = {
    stars: Math.max(prev.stars, stars),
    bestScore: Math.max(prev.bestScore, score),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage limits
  }
  return data;
}

export function createLevelState(scene) {
  return {
    scene,
    foundIds: new Set(),
    foundAnimations: new Map(), // id -> startTimeMs
    activeHint: null, // { id, x, y, radius, startMs, expiresMs }
    hintsLeft: 3,
    hintsUsed: 0,
    timeLeft: scene.timeLimit,
    timeLimit: scene.timeLimit,
    score: 0,
    streak: 1,
    clicks: 0,
    hits: 0,
    misses: 0,
    paused: false,
    finished: false,
    won: false,
    loupeEnabled: false,
    cursor: { x: 300, y: 220, visible: false, activePanel: 'left' },
    missMarks: [], // { x, y, panel, startMs }
    particles: [], // { x, y, vx, vy, color, life, maxLife, size }
    callouts: [], // { x, y, text, color, startMs }
    lastTickSecond: Math.ceil(scene.timeLimit),
  };
}

export function computeAccuracy(state) {
  if (state.clicks === 0) return 100;
  return Math.round((state.hits / state.clicks) * 100);
}

export function computeStars(state) {
  if (!state.won) return 0;
  const accuracy = computeAccuracy(state);
  const timeRatio = state.timeLeft / state.timeLimit;
  if (accuracy >= 85 && state.hintsUsed <= 1 && timeRatio >= 0.25) return 3;
  if (accuracy >= 65 && timeRatio >= 0.1) return 2;
  return 1;
}

export function formatClock(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Central game state, scoring, combo streak, timer, hints, loupe zoom, and localStorage progress.
 */
import { PLATE_H, PLATE_W } from './pixel-diff.js';

const STORAGE_KEY = 'twin-atelier-v2-progress';

export const PENALTY_SECONDS = 5;
export const BASE_FIND_SCORE = 200;

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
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
    // ignore storage quota errors
  }
  return data;
}

export function createLevelState(scene, bakedPlates, keepLoupe = false, prevZoom = 2.6) {
  return {
    scene,
    origCanvas: bakedPlates.origCanvas,
    twinCanvas: bakedPlates.twinCanvas,
    hitGrid: bakedPlates.hitGrid,
    resolvedDiffs: bakedPlates.resolvedDiffs,
    foundIds: new Set(),
    foundAnimations: new Map(),
    revealMissed: false,
    activeHint: null,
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
    loupeEnabled: keepLoupe,
    loupeZoom: prevZoom,
    cursor: { x: PLATE_W / 2, y: PLATE_H / 2, visible: false, activePanel: 'right' },
    missMarks: [],
    particles: [],
    callouts: [],
    dustMotes: Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 173) % PLATE_W),
      y: ((i * 97) % PLATE_H),
      vx: 5 + (i % 4) * 3,
      vy: -3 - (i % 3) * 2,
      r: 1 + (i % 2) * 0.8,
      phase: i * 0.7,
    })),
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
  if (accuracy >= 85 && state.hintsUsed <= 1 && timeRatio >= 0.22) return 3;
  if (accuracy >= 65 && timeRatio >= 0.08) return 2;
  return 1;
}

export function formatClock(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

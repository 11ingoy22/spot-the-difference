import { botanicalStudyScene } from './botanical-study.js';
import { clockmakerWorkshopScene } from './clockmaker-workshop.js';
import { harborMarketScene } from './harbor-market.js';
import { skyObservatoryScene } from './sky-observatory.js';
import { conservatoryCafeScene } from './conservatory-cafe.js';

export const CHAPTER_SCENES = [
  botanicalStudyScene,
  clockmakerWorkshopScene,
  harborMarketScene,
  skyObservatoryScene,
  conservatoryCafeScene,
];

/**
 * Deterministic PRNG for Endless Remix mode so hunts stay fresh after completing all 5 chapters.
 */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createEndlessRemixScene(roundIndex = 1) {
  const base = CHAPTER_SCENES[(roundIndex - 1) % CHAPTER_SCENES.length];
  const rng = mulberry32(20261216 + roundIndex * 7919);
  const shuffled = [...base.differences];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const subsetCount = Math.max(4, Math.min(shuffled.length, 4 + (roundIndex % 4)));
  const picked = shuffled.slice(0, subsetCount);
  const mirrorLeftRight = roundIndex % 2 === 0;

  return {
    id: `remix-${roundIndex}`,
    roman: `R${roundIndex}`,
    title: `${base.title} (Remix)`,
    difficulty: 'Remix',
    timeLimit: Math.max(65, base.timeLimit - 15),
    differences: picked,
    mirrorPanels: mirrorLeftRight,
    render(ctx, variant, time, activeDiffs) {
      const effectiveVariant = mirrorLeftRight
        ? variant === 'original'
          ? 'twin'
          : 'original'
        : variant;
      base.render(ctx, effectiveVariant, time, activeDiffs);
    },
  };
}

import { createRng } from '../art-primitives.js';
import { stage01KyotoAlley } from './stage01-kyoto-alley.js';
import { stage02AlpineStation } from './stage02-alpine-station.js';
import { stage03MuseumHall } from './stage03-museum-hall.js';
import { stage04VeniceCanal } from './stage04-venice-canal.js';
import { stage05ApothecaryCabinet } from './stage05-apothecary-cabinet.js';
import { stage06DutchWindmill } from './stage06-dutch-windmill.js';
import { stage07RotundaLibrary } from './stage07-rotunda-library.js';
import { stage08NeonRamenCorner } from './stage08-neon-ramen-corner.js';
import { stage09HarborShipyard } from './stage09-harbor-shipyard.js';
import { stage10MasterHorology } from './stage10-master-horology.js';

/**
 * 10 high-density realistic procedural stages (91 handcrafted differences total)
 * grouped into Apprentice (1–3), Detective (4–6), Master (7–9), and Grandmaster (10).
 */
export const CHAPTER_SCENES = [
  stage01KyotoAlley,
  stage02AlpineStation,
  stage03MuseumHall,
  stage04VeniceCanal,
  stage05ApothecaryCabinet,
  stage06DutchWindmill,
  stage07RotundaLibrary,
  stage08NeonRamenCorner,
  stage09HarborShipyard,
  stage10MasterHorology,
];

export function createEndlessRemixScene(roundIndex = 1) {
  const base = CHAPTER_SCENES[(roundIndex - 1) % CHAPTER_SCENES.length];
  const rng = createRng(20261217 + roundIndex * 7919);
  const shuffled = [...base.differences];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const subsetCount = Math.max(6, Math.min(shuffled.length, 6 + (roundIndex % 5)));
  const picked = shuffled.slice(0, subsetCount);

  return {
    id: `remix-${roundIndex}`,
    number: `R${roundIndex}`,
    tier: 'Remix',
    title: `${base.title}`,
    subtitle: `${base.subtitle} · 混洗挑战 #${roundIndex}`,
    timeLimit: Math.max(85, base.timeLimit - 15),
    differences: picked,
    render(ctx, activeDiffs) {
      base.render(ctx, activeDiffs);
    },
  };
}

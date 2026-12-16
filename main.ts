/**
 * Twin Atelier — make.fun Spot the Difference entry packager (Node 22+, stdlib only).
 * Copies static game/ and screenshots/ into MAKEFUN_OUTPUT_DIR (or /output) and
 * writes /output/dossier.json using the unchanged kit library vendor/makefun-game.ts.
 */
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function ensureReadableModes(dirPath: string): void {
  for (const entry of readdirSync(dirPath, { withFileTypes: true })) {
    const full = join(dirPath, entry.name);
    if (entry.isDirectory()) {
      chmodSync(full, 0o755);
      ensureReadableModes(full);
    } else if (entry.isFile()) {
      chmodSync(full, 0o644);
    }
  }
}

function packageEntry(): void {
  mkdirSync(outDir, { recursive: true });

  const gameOut = join(outDir, 'game');
  cpSync(join(repoRoot, 'game'), gameOut, { recursive: true });
  ensureReadableModes(gameOut);

  const shotsOut = join(outDir, 'screenshots');
  mkdirSync(shotsOut, { recursive: true });
  const shotsSrc = join(repoRoot, 'screenshots');
  if (existsSync(shotsSrc) && statSync(shotsSrc).isDirectory()) {
    cpSync(shotsSrc, shotsOut, { recursive: true });
    ensureReadableModes(shotsOut);
  }

  try {
    const dossier = buildDossier(outDir, CAPS);
    const dossierPath = join(outDir, 'dossier.json');
    writeFileSync(dossierPath, dossier);
    chmodSync(dossierPath, 0o644);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`main.ts: buildDossier refused entry: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

packageEntry();

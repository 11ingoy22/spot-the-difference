# spot-the-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/11ingoy22/spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/11ingoy22/spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Twin Atelier (Collector's Edition)** is an offline, original HTML5 Spot the Difference game featuring **10 high-density realistic procedural scenes (91 handcrafted micro-differences + Endless Remix mode)** rendered at `840×560` HD, an **automatic pixel-diff contour hit-mask engine** (`src/pixel-diff.js`) for surgical click accuracy and fitted marker rings, a **scroll-zoomable `1.8×–4.0×` synchronized optical magnifying loupe**, smart compass hints, frame-edge time pressure, Web Audio foley, and full keyboard + mouse controls.

## 10 Curated Stages (91 Differences)

1. **Kyoto Rainy Izakaya Alley** (Apprentice · 7 differences)
2. **Alpine Lake Viaduct & Station** (Apprentice · 7 differences)
3. **Victorian Natural History Hall** (Apprentice · 8 differences)
4. **Venetian Canal at Golden Hour** (Detective · 8 differences)
5. **The Grand Apothecary Cabinet** (Detective · 9 differences)
6. **Dutch Windmill & Tulip Polder** (Detective · 9 differences)
7. **Grand Rotunda Reading Room** (Master · 10 differences)
8. **Neon Ramen & Retro Arcade Corner** (Master · 10 differences)
9. **Cliffside Lighthouse & Shipyard** (Master · 11 differences)
10. **Grandmaster Horology & Astrolabe Studio** (Grandmaster · 12 differences)

## Run it

```sh
node serve.ts
# Open http://127.0.0.1:8080 in a desktop browser

# Package game/, screenshots/, and dossier.json:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Controls

- **Mouse / Touch**: Left-click either plate to inspect; **Right-click** to toggle the synchronized Optical Loupe; **Mouse Wheel** to zoom `1.8×–4.0×`
- **Keyboard**: `WASD` / `Arrow Keys` to aim (`Shift` for fine precision), `Space` / `Enter` to inspect, `Z` to toggle Loupe, `[` / `]` or `-` / `+` to adjust zoom, `H` for Hint, `C` for 10-Stage Archive, `P` / `Esc` to Pause, `M` to Mute, `1–9` & `0` to jump directly to Stages 1–10

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>

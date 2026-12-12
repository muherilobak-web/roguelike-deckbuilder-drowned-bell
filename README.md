# The Drowned Bell

[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/muherilobak-web/roguelike-deckbuilder-drowned-bell/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/muherilobak-web/roguelike-deckbuilder-drowned-bell/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder set in a harbour city that sank a hundred years ago.
You are the bell-diver — brass helmet, harpoon, and a deck built from salvage
and storm — descending through the flooded districts to ring the great bell
one last time. The Bell-Keeper, who guards the silence, is waiting at the end
of the route.

## How to play

- **Choose your route** on the branching map: battles, elites, rest alcoves,
  the drowned merchant's shop, and mystery events, across four flooded
  districts into the boss.
- **Combat is turn-based.** You have 3 Energy per turn and draw 5 cards.
  Click a card to play it; cards that target an enemy then ask you to click
  that enemy. Enemy **intent** (attack damage, defending, buffing, debuffing)
  is shown above each foe so every turn is a puzzle.
- **Build your deck**: after each victory choose 1 of 3 cards (or skip),
  collect gold, potions and relics, upgrade cards at rest sites, and remove
  weak cards at the shop.
- **Status effects**: Burn and Venom tick down each turn, Weak softens
  attacks, Vulnerable amplifies damage taken, Strength and Regen keep you
  swinging. The boss telegraphs its huge **FINAL TOLL** — block it or sink.

Keyboard: `1`–`5` play cards, `E`/`Enter` ends your turn, `M` views the map,
`Esc` closes overlays. Add `?seed=123` to the URL for a deterministic run.

## Features

- 25 cards (starter/common/uncommon/rare, each with an upgraded version),
  8 enemy types plus an elite and a multi-phase boss with summoning and a
  telegraphed 24-damage toll
- 9 relics with real effects, 5 potions, branching 14-room map, shop with
  card removal, rest sites (heal or upgrade), and story events
- All art hand-drawn as inline SVG; all sound synthesized with WebAudio —
  no external assets, no network requests, no dependencies
- Deterministic screenshot scenes via `?shot=combat|map|reward|boss&seed=7`

## Run it

Open `game/index.html` in any desktop browser, or serve the folder:

```sh
node serve.ts
```

## Layout

- `game/index.html` — page shell and styles
- `game/src/data.js` — cards, enemies, relics, potions, events
- `game/src/engine.js` — seeded RNG, map generation, combat rules
- `game/src/art.js` — SVG icons, hero, enemies, backdrop
- `game/src/audio.js` — synthesized sound effects
- `game/src/ui.js` — screens, input, screenshot modes
- `screenshots/` — captures from the real game at 1280×800

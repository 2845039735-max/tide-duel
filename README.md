# Tide Duel 潮汐对决

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/2845039735-max/tide-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/2845039735-max/tide-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

An original sea-beast card battler that plays offline in a desktop browser.
You face Captain Brine across a deep-sea table: 20 life each, a five-card
hand, and 3 energy a turn to spend on beasts that bite, shield, heal and
draw. Chain two cards of one suit — Tide ≋, Fang ▼, Shell ⬟ — to trigger a
combo surge, throw a card overboard for emergency energy, and bank unspent
energy as shield (walls crumble by half each dawn, and the rising tide
grants a fourth energy from turn 4, a fifth from turn 7). Brine telegraphs
his intent every turn, so every hand is
a decision: race him, wall up, or dig for the combo.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
npx serve game        # or any static file server
```

No network requests, no build step, no dependencies. Mouse or keyboard:
click a card (or keys 1–7) to play it, `D` discards for energy,
`Space` ends the turn, `M` mutes.

## Layout

- `game/index.html` + `game/style.css` — the table
- `game/src/cards.js` — the 18-card pool, three suits, deck recipe
- `game/src/art.js` — hand-drawn SVG sea beasts and captains
- `game/src/engine.js` — rules: damage, shield, combos, fatigue
- `game/src/ai.js` — Captain Brine's greedy brain and intent forecast
- `game/src/render.js` — DOM rendering and juice
- `game/src/audio.js` — synthesized sound effects
- `game/src/shots.js` — deterministic showcase states (`?shot=battle` etc.)
- `game/src/main.js` — boot, input, turn choreography
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`

## License

MIT — see `LICENSE`. `vendor/makefun-game.ts` is the make.fun kit library,
copied unchanged.

# Mission Foundry — BattleTech Core Rulebook v0.4

Responsive public web application for generating two-sided Standard Missions from the BattleTech Core Rulebook, with an adjacent mission browser for Hot Spots: Draconis Reach, Hot Spots: Hinterlands, Windsor from Shrapnel #22, and the ground scenarios of Jihad Hot Spots: 3070 at `dist/hot-spots/`. This repository contains the page-reference build only; the separate rules-included build is kept local and is not published here.

## Preview

Serve `dist/` with any static file server, then open the local URL. Example: `python3 -m http.server 4173 --directory dist` and visit `http://localhost:4173`.

Only the public page-reference build is included in this repository. The local rules build, `dist/local-rules/`, and `dist/rules-enhancements.js` are intentionally excluded.

## Hot Spots layout

Hot Spots has three steps: Choose (era, region, date, contract), Set up (track, side, Scale, battlefield, Command Complications, opposing force) and Play (pinned score, objectives, brief, rules). Progress is saved in the browser's local storage through `dist/hot-spots/saved-game.mjs`. Raise `SAVE_VERSION` there if a change makes older saves unusable.

Choose opens on ilClan and Draconis Reach, unless the last selected contract has a saved score. The contract list shows one era at a time, and for ilClan one region, which can be narrowed by date. The Hinterlands dates are the three-month windows of its printed timeline. Draconis Reach always shows all of its contracts. The Jihad and the Hinterlands open on their first date, or on the first date of the contract already selected there. Jihad scenarios are grouped by half-year in story order, because each is on a different world. The grouping is in `dist/hot-spots/contract-filter.mjs`.

A map beside the list shows the same contracts, with lines from a picked Jihad scenario to the ones it can lead to. For ilClan it zooms to the chosen region. When a date is picked, the worlds available then are highlighted in blue. It is drawn by `dist/hot-spots/inner-sphere-map.mjs`. World positions and owners come from the [Sarna Unified Cartography Kit](https://docs.google.com/spreadsheets/d/1uO6aZ20rfEcAZJ-nDRhCnaNUiCPemuoOOd67Zqi1MVM/), using its 3068 and 3152 columns. `tools/build-inner-sphere-borders.py` turns the kit into `dist/hot-spots/inner-sphere-borders.mjs`: each spot belongs to the owner of the nearest world, and small islands are merged, so the borders are approximate.

## Verification

[Draconis Reach interpretation register](docs/rules/draconis-reach-interpretations.md)

[Hinterlands interpretation register](docs/rules/hinterlands-interpretations.md)

[Jihad Hot Spots: 3070 interpretation register](docs/rules/chaos-unleashed-interpretations.md)

Run `node tests/mission-data.test.mjs` for the Core Rulebook data smoke test and `node tests/hot-spots.test.mjs` for the Hot Spots browser data and interaction-structure smoke test. Run `node tests/hinterlands.test.mjs` for the Hinterlands contracts and `node tests/chaos-unleashed.test.mjs` for the Jihad Hot Spots: 3070 scenarios. `tests/hot-spots-contract-filter.test.mjs`, `tests/hot-spots-map.test.mjs` and `tests/hot-spots-saved-game.test.mjs` cover the Choose screen, its maps and saved games. The apps intentionally do not build forces, select physical maps, place counters on a real board, or resolve player choices left to the rulebooks.


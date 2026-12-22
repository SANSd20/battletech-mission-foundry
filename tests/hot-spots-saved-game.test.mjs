import assert from "node:assert/strict";
import fs from "node:fs";
import { parseSavedGame, serializeGame } from "../dist/hot-spots/saved-game.mjs";

const defaults = { hotSpotId: "achernar", scale: 1, mode: "both", opforRoll: 1, takingOneForTeam: false, progress: {}, daharMission: null };
const played = { hotSpotId: "wotan", scale: 3, mode: "attacker", opforRoll: 6, takingOneForTeam: true, progress: { "wotan::2::orders": true }, daharMission: { finalized: false } };
const ui = { view: "play", panel: "brief" };

assert.deepEqual(parseSavedGame(serializeGame(played, ui), defaults), { state: played, ui }, "a saved game round-trips");
assert.deepEqual(parseSavedGame(serializeGame(defaults, { view: "choose", panel: "objectives" }), defaults).state.daharMission, undefined, "unset missions stay at their default");

for (const text of [null, "", "{", "[]", "null", '{"version":2,"state":{}}', '{"version":1}']) {
  assert.equal(parseSavedGame(text, defaults), null, "unusable save is ignored: " + text);
}

const damaged = JSON.stringify({ version: 1, state: { hotSpotId: 4, scale: 9, mode: "x", opforRoll: "2", progress: [], daharMission: "no", unknown: 1, takingOneForTeam: true }, ui: { view: "nowhere", panel: 3 } });
assert.deepEqual(parseSavedGame(damaged, defaults), { state: { takingOneForTeam: true }, ui: {} }, "only entries with the expected shape are restored");
const app = fs.readFileSync(new URL("../dist/hot-spots/app.mjs", import.meta.url), "utf8");
assert.match(app, /composedPath\(\)[^\n]*saveGame\(\)/, "button clicks save even when the button was re-rendered");
console.log("Hot Spots saved-game tests passed.");

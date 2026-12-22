import assert from "node:assert/strict";
import fs from "node:fs";
import { HOT_SPOTS, PLAYER_VISIBLE_HOT_SPOT_IDS } from "../dist/hot-spots/data.mjs";
import { CONTRACT_BOOKS, CONTRACT_ERAS, contractBook, filterContracts, terrainGroups } from "../dist/hot-spots/contract-filter.mjs";

const visible = PLAYER_VISIBLE_HOT_SPOT_IDS.map(id => HOT_SPOTS.find(hotSpot => hotSpot.id === id));
const ids = filter => filterContracts(visible, filter).map(hotSpot => hotSpot.id);

assert.deepEqual(ids({}), PLAYER_VISIBLE_HOT_SPOT_IDS, "no filter keeps every contract in source order");
assert.equal(ids({ book: "draconis-reach" }).length, 15);
assert.equal(ids({ book: "hinterlands" }).length, 15);
assert.equal(ids({ book: "chaos-unleashed" }).length, 13);
assert.deepEqual(ids({ era: "jihad" }), ids({ book: "chaos-unleashed" }), "Jihad Hot Spots: 3070 is the Jihad era");
assert.equal(ids({ era: "ilclan" }).length, 30, "Draconis Reach, Hinterlands, and Windsor are the ilClan era");
assert.deepEqual(ids({ era: "jihad", book: "hinterlands" }), [], "era and book filters combine");
for (const book of CONTRACT_BOOKS) assert.ok(CONTRACT_ERAS.some(era => era.id === book.era), book.name + " has a listed era");
for (const hotSpot of visible) {
  assert.ok(CONTRACT_BOOKS.some(book => book.id === contractBook(hotSpot)), hotSpot.name + " belongs to a listed book");
}
assert.deepEqual(visible.filter(hotSpot => terrainGroups(hotSpot).includes("Varies")).map(hotSpot => hotSpot.id), ["act-of-piracy", "game-worlds", "hinterlands-act-of-piracy", "graveyard-shift", "panic-and-pain", "celestial-calamity", "grim-death"], "only random or selected battlefields have no terrain group");
assert.deepEqual(ids({ terrain: "Woods" }), ["achernar", "lucerne", "tigress", "xhosa-vii", "alyina", "mkuranga", "leading-edge", "binge-purge-flush"]);
assert.deepEqual(ids({ terrain: "Desert", book: "hinterlands" }), ["apostica", "esteros", "krievci"]);
assert.deepEqual(ids({ name: " mallory's " }), ["mallorys-world"], "a straight apostrophe matches the printed one");
assert.deepEqual(ids({ name: "oberon" }), ["wotan"], "force names are searchable");
assert.deepEqual(ids({ name: "zzz" }), []);

const app = fs.readFileSync(new URL("../dist/hot-spots/app.mjs", import.meta.url), "utf8");
assert.match(app, /composedPath\(\)[^\n]*saveGame\(\)/, "button clicks save even when the button was re-rendered");
console.log("Hot Spots contract-filter tests passed.");

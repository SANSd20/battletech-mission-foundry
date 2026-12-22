import assert from "node:assert/strict";
import fs from "node:fs";
import { HOT_SPOTS, PLAYER_VISIBLE_HOT_SPOT_IDS } from "../dist/hot-spots/data.mjs";
import { bookDates, CONTRACT_BOOKS, CONTRACT_DATES, CONTRACT_ERAS, contractBook, contractSetting, filterContracts, groupContracts, openingDate, terrainGroups } from "../dist/hot-spots/contract-filter.mjs";

const visible = PLAYER_VISIBLE_HOT_SPOT_IDS.map(id => HOT_SPOTS.find(hotSpot => hotSpot.id === id));
const ids = filter => filterContracts(visible, filter).map(hotSpot => hotSpot.id);

assert.deepEqual(ids({}), PLAYER_VISIBLE_HOT_SPOT_IDS, "no filter keeps every contract in source order");
assert.equal(ids({ book: "draconis-reach" }).length, 15);
assert.equal(ids({ book: "hinterlands" }).length, 15);
assert.equal(ids({ book: "chaos-unleashed" }).length, 13);
assert.deepEqual(ids({ era: "jihad" }), ids({ book: "chaos-unleashed" }), "Jihad Hot Spots: 3070 is the Jihad era");
assert.equal(ids({ era: "ilclan" }).length, 30, "Draconis Reach, Hinterlands, and Windsor are the ilClan era");
assert.deepEqual(ids({ era: "jihad", book: "hinterlands" }), [], "era and book filters combine");
const dates = era => CONTRACT_DATES.filter(date => date.era === era);
assert.deepEqual(dates("jihad").map(date => [date.id, ids({ date: date.id }).length]), [["3068", 3], ["3069", 5], ["3070", 5]], "every Jihad scenario has one year");
assert.deepEqual(dates("ilclan").map(date => [date.id, ids({ date: date.id, book: "draconis-reach" }).length, ids({ date: date.id, book: "hinterlands" }).length]),
  [["3151-2", 14, 4], ["3151-3", 14, 7], ["3151-4", 14, 10], ["3152-1", 14, 9], ["3152-2", 15, 7], ["3152-3", 1, 0]], "ilClan dates match the printed timelines");
for (const id of dates("ilclan").flatMap(date => date.hinterlands)) assert.ok(PLAYER_VISIBLE_HOT_SPOT_IDS.includes(id), id + " is a contract");
assert.deepEqual(ids({ book: "hinterlands" }).filter(id => !dates("ilclan").some(date => date.hinterlands.includes(id))), ["windsor"], "only Windsor has no printed date");
for (const book of CONTRACT_BOOKS) assert.ok(CONTRACT_ERAS.some(era => era.id === book.era), book.name + " has a listed era");
for (const hotSpot of visible) {
  assert.ok(CONTRACT_BOOKS.some(book => book.id === contractBook(hotSpot)), hotSpot.name + " belongs to a listed book");
}
assert.deepEqual(visible.filter(hotSpot => terrainGroups(hotSpot).includes("Varies")).map(hotSpot => hotSpot.id), ["act-of-piracy", "game-worlds", "hinterlands-act-of-piracy", "graveyard-shift", "panic-and-pain", "celestial-calamity", "grim-death"], "only random or selected battlefields have no terrain group");
assert.deepEqual(ids({ terrain: "Woods" }), ["achernar", "lucerne", "tigress", "xhosa-vii", "alyina", "mkuranga", "leading-edge", "binge-purge-flush"]);
assert.deepEqual(ids({ terrain: "Desert", book: "hinterlands" }), ["apostica", "esteros", "krievci"]);
assert.deepEqual(ids({ name: " mallory's " }), ["mallorys-world"], "a straight apostrophe matches the printed one");
assert.deepEqual(ids({ name: "oberon" }), ["wotan"], "force names are searchable");
assert.deepEqual(ids({ name: "sian" }), ["celestial-calamity"], "Jihad worlds are searchable");
assert.deepEqual(ids({ name: "chaos march" }), ["grim-death"], "Jihad realms are searchable");
assert.deepEqual(ids({ name: "zzz" }), []);

const groups = filter => groupContracts(filterContracts(visible, filter));
assert.deepEqual(groups({ book: "hinterlands" }).map(group => [group.name, group.contracts.length]), [[undefined, 15]], "a region is one group");
const opens = (book, id) => openingDate(visible, book, visible.find(hotSpot => hotSpot.id === id));
assert.deepEqual(["draconis-reach", "hinterlands", "chaos-unleashed"].map(book => opens(book, "achernar")), ["", "3151-2", "3068"], "the date each book opens on");
assert.deepEqual([opens("hinterlands", "wotan"), opens("hinterlands", "windsor"), opens("chaos-unleashed", "brew-ha-ha")], ["3152-1", "", "3069"], "a selected contract stays in view");
assert.equal(bookDates(visible, "draconis-reach").length, 6);
assert.equal(bookDates(visible, "hinterlands").at(-1).id, "3152-2", "dates with no contracts are left out");
assert.deepEqual(groups({ era: "jihad" }).map(group => [group.name, group.contracts.map(hotSpot => hotSpot.id)]), [
  ["Late 3068", ["one-for-the-money", "leading-edge", "graveyard-shift"]],
  ["Early 3069", ["my-bonnie", "brew-ha-ha"]],
  ["Late 3069", ["brute-force", "living-dead-men", "stirring-the-anthill"]],
  ["Early 3070", ["click-click-boom", "panic-and-pain"]],
  ["Late 3070", ["binge-purge-flush", "celestial-calamity", "grim-death"]]
], "Jihad scenarios are in story order");
const jihad = filterContracts(visible, { era: "jihad" });
const order = hotSpot => contractSetting(hotSpot).order;
for (const hotSpot of jihad) {
  assert.ok(hotSpot.realm, hotSpot.name + " names who holds its world");
  for (const id of hotSpot.contractReference.next || []) assert.ok(order(jihad.find(item => item.id === id)) >= order(hotSpot), hotSpot.name + " leads forward to " + id);
}

const app = fs.readFileSync(new URL("../dist/hot-spots/app.mjs", import.meta.url), "utf8");
assert.match(app, /composedPath\(\)[^\n]*saveGame\(\)/, "button clicks save even when the button was re-rendered");
console.log("Hot Spots contract-filter tests passed.");

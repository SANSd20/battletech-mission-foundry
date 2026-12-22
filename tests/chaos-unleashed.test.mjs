import assert from "node:assert/strict";
import fs from "node:fs";
import { FACTION_COLORS, HOT_SPOTS, OPPOSING_FORCE_TABLES, PLAYER_VISIBLE_HOT_SPOT_IDS, TRACKS } from "../dist/hot-spots/data.mjs";
import { CHAOS_UNLEASHED_UNIT_TABLES } from "../dist/hot-spots/chaos-unleashed-units.mjs";

const scenarios = HOT_SPOTS.filter(hotSpot => hotSpot.book === "chaos-unleashed");
const byId = id => scenarios.find(hotSpot => hotSpot.id === id);
const app = fs.readFileSync(new URL("../dist/hot-spots/app.mjs", import.meta.url), "utf8");
const tableStart = app.indexOf("const opforTableByFaction = ") + "const opforTableByFaction = ".length;
const opforTableByFaction = new Function("return " + app.slice(tableStart, app.indexOf("};", tableStart) + 1))();

assert.equal(scenarios.length, 13, "all thirteen ground scenarios are present");
assert.ok(!scenarios.some(scenario => /discontent/i.test(scenario.name)), "the space scenario is left out");

for (const table of Object.values(CHAOS_UNLEASHED_UNIT_TABLES)) {
  assert.deepEqual(table.rows.map(row => row[0]), ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], table.title + " covers every 2D6 result");
  for (const row of table.rows) assert.ok(row.length === 5 && row.every(cell => cell && !cell.includes("[") && !cell.includes("]")), table.title + " row " + row[0] + " is complete");
}

for (const scenario of scenarios) {
  assert.deepEqual(scenario.sides.map(side => side.id), ["command", "opposition"]);
  assert.ok(PLAYER_VISIBLE_HOT_SPOT_IDS.includes(scenario.id), scenario.name + " can be selected");
  for (const side of scenario.sides) {
    assert.ok(FACTION_COLORS[side.faction], scenario.name + " side faction has its own color");
    assert.ok(OPPOSING_FORCE_TABLES[opforTableByFaction[side.faction]], scenario.name + " can generate " + side.name);
  }
  for (const id of scenario.contractReference.next) assert.ok(byId(id), scenario.name + " leads to a scenario that exists");
  assert.match(scenario.contractReference.provisional.join(" "), /prints no contract terms/, scenario.name + " says its terms are not from the book");

  for (const step of scenario.tracks) {
    const label = scenario.name + " · " + step.label;
    const { variant } = step;
    const base = TRACKS.find(track => track.id === step.trackId);
    assert.deepEqual([step.attacker, step.defender].sort(), ["command", "opposition"], label + " assigns both sides");

    const merged = { ...base, ...variant };
    assert.equal(merged.special.filter(rule => rule.startsWith("Track End:")).length, 1, label + " has one track end");
    assert.equal(merged.special.filter(rule => rule.startsWith("Salvage:")).length, 1, label + " has one salvage rule");
    assert.equal(new Set(merged.objectives.map(objective => objective.id)).size, merged.objectives.length, label + " objective ids are unique");
    for (const side of ["attacker", "defender"]) {
      const orders = merged.objectives.filter(objective => [side, "both"].includes(objective.side) && objective.name === "Orders");
      assert.deepEqual(orders.map(objective => objective.vp), [50], label + " gives the " + side + " one Orders objective");
    }
    for (const objective of merged.objectives) assert.ok(objective.text && objective.vp > 0, label + " " + objective.id + " is complete");
    if (variant.objectives) assert.match(variant.provisionalRules.join(" "), /VP values are project values/, label + " discloses its VP values");

    const { rows, sideIds } = variant.commandComplications;
    assert.deepEqual(sideIds, ["command"], label + " applies options to the player only");
    assert.equal(rows[0].name, "No Complication", label + " can be played without an option");
    assert.ok(rows.length > 1 && rows.every(row => row.roll && row.name && row.text), label + " options are complete");
    if (/^House Command/.test(variant.commandComplications.note)) {
      assert.match(variant.commandComplications.note, /add 2 for House Command/, label);
      const covered = rows.flatMap(row => {
        const [low, high = low] = row.roll.endsWith("+") ? [parseInt(row.roll, 10), 8] : row.roll.split("–").map(Number);
        return Array.from({ length: high - low + 1 }, (_, index) => low + index);
      });
      assert.equal(rows[0].roll, "1–3", label);
      assert.deepEqual(covered, [1, 2, 3, 4, 5, 6, 7, 8], label + " solo roll covers every modified 1D6 result once");
    } else assert.match(variant.commandComplications.note, /^Liaison Command: you pick/, label);

    assert.ok(Array.isArray(variant.referenceTables), label + " lists its mapsheet tables");
    for (const table of variant.referenceTables) assert.equal(table.rows.length, 6, label + " " + table.title);
    if (!variant.referenceTables.length) assert.match(variant.battlefieldRules[0].text, /Primary Terrain Table/, label + " says how to pick terrain");

    const { opposition } = variant;
    assert.ok([-1, 0, 1].includes(opposition.scaleShift), label);
    assert.ok(opposition.tables.length && opposition.tables.every(Boolean), label + " has a period ’Mech table");
    const borrowsList = ["Word of Blake", "Clan Nova Cat", "Magistracy of Canopus"].some(name => opposition.tables[0].title.includes(name.replace("Clan ", "")));
    assert.equal(opposition.tables.some(table => /vehicles/.test(table.title)), borrowsList, label + " replaces vehicles only when it borrows a list");
    const texts = [...merged.setup, ...merged.setupDetails, ...variant.special, ...opposition.rules, ...opposition.provisional, ...variant.battlefieldRules.map(rule => rule.text), ...rows.map(row => row.text)];
    for (const text of texts) assert.doesNotMatch(text, /undefined|object Object/, label);
    if (step.trackId !== "pushback") {
      const total = side => merged.objectives.filter(objective => [side, "both"].includes(objective.side)).reduce((sum, objective) => sum + objective.vp, 0);
      assert.ok(Math.abs(total("attacker") - total("defender")) <= 150, label + " offers both sides similar VP");
    }
  }
}

// The opposition's force type follows the role that Draconis Reach lists for the track, Defender first.
const listedType = {
  assault: ["Garrison", "Garrison"], breakthrough: ["Garrison", "Standard"], defend: ["Garrison", "Raiders"], flank: ["Standard", "Raiders"],
  "meeting-engagement": ["Standard", "Standard"], pursuit: ["Raiders", "Raiders"], pushback: ["Standard", "Standard"], retreat: ["Standard", "Standard"], strike: ["Garrison", "Raiders"]
};
for (const scenario of scenarios) for (const step of scenario.tracks) {
  const type = listedType[step.trackId][step.defender === "opposition" ? 0 : 1];
  assert.ok(step.variant.opposition.rules[0].includes(" " + type + ": add"), scenario.name + " " + step.label + " uses the track’s force type");
}

const shift = id => byId(id).tracks[0].variant.opposition.scaleShift;
assert.deepEqual(["living-dead-men", "stirring-the-anthill", "celestial-calamity"].map(shift), [1, 1, 1], "over 125% is one Scale higher");
assert.equal(shift("panic-and-pain"), -1, "under 75% is one Scale lower");
assert.deepEqual(["leading-edge", "graveyard-shift", "binge-purge-flush", "brew-ha-ha"].map(shift), [0, 0, 0, 0], "125% and 75% change assets, not Scale");
assert.deepEqual(byId("leading-edge").contractReference.next, ["brew-ha-ha"], "links to the space scenario are dropped");
assert.deepEqual(byId("grim-death").tracks.map(step => step.trackId), ["meeting-engagement", "pushback", "assault"]);
assert.deepEqual(byId("grim-death").contractReference.next, []);
assert.equal(TRACKS.find(track => track.id === "meeting-engagement").objectives.find(objective => objective.id === "make-acquaintance").vp, 200, "scenario changes do not leak into the shared track");

// The list used is one Scale higher or lower only for the printed opposition.
const scaleSource = app.slice(app.indexOf("function currentOppositionRules()"), app.indexOf("function currentOpForScale()"));
const makeScale = new Function("resolvedHotSpotStep", "generatedOpForConfiguration", "state", scaleSource + "\nreturn opForListScale();");
const listScale = (scale, scaleShift, sideId) => makeScale(
  () => ({ variant: { opposition: { sideId: "opposition", scaleShift } } }), () => ({ side: { id: sideId } }), { scale });
assert.deepEqual([listScale(1, 1, "opposition"), listScale(3, 1, "opposition"), listScale(2, -1, "opposition"), listScale(1, -1, "opposition")], [2, 3, 1, 1]);
assert.equal(listScale(2, 1, "command"), 2, "a generated player force keeps the track Scale");
const sourceText = id => JSON.stringify(HOT_SPOTS.find(hotSpot => hotSpot.id === id));
for (const [id, command] of [["brew-ha-ha", "Reed’s Brew"], ["living-dead-men", "Third Dismal Disinherited"], ["living-dead-men", "Burton’s Brigade"], ["grim-death", "Grim Determination"]]) {
  assert.ok(sourceText(id).includes('"' + command + ": "), command + " has a source reference");
}
assert.match(sourceText("living-dead-men"), /up to two ’Mechs may roll on Federated Suns column C or Lyran Alliance column C/);
assert.match(sourceText("living-dead-men"), /Lyran Alliance, column C/);

console.log("Jihad Hot Spots: 3070 tests passed.");

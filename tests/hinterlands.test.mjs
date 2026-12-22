import assert from "node:assert/strict";
import fs from "node:fs";
import { FACTION_COLORS, HOT_SPOTS, OPPOSING_FORCE_TABLES, SPECIAL_TRACKS, TRACKS } from "../dist/hot-spots/data.mjs";

const hinterlands = HOT_SPOTS.filter(hotSpot => hotSpot.book === "hinterlands");
const byId = id => hinterlands.find(hotSpot => hotSpot.id === id);
const allTracks = [...TRACKS, ...SPECIAL_TRACKS];
const outcomesOf = step => step.results || (step.outcomes ? Object.values(step.outcomes) : [step]);
const roles = (hotSpotId, sequence, key) => {
  const step = byId(hotSpotId).tracks.find(track => track.sequence === sequence);
  const outcome = key ? step.outcomes?.[key] || step.results.find(result => result.id === key) : step;
  return [outcome.trackId, outcome.attacker, outcome.defender];
};

assert.equal(hinterlands.length, 15, "all fourteen Hinterlands contracts and Windsor are present");
assert.equal(new Set(HOT_SPOTS.map(hotSpot => hotSpot.id)).size, HOT_SPOTS.length, "Hot Spot ids are unique across both books");

for (const hotSpot of hinterlands) {
  const sideIds = hotSpot.sides.map(side => side.id);
  assert.equal(new Set(hotSpot.tracks.map(track => track.sequence)).size, hotSpot.tracks.length, hotSpot.name + " sequences are unique");
  for (const side of hotSpot.sides) assert.ok(FACTION_COLORS[side.faction], hotSpot.name + " side faction has its own color");
  for (const step of hotSpot.tracks) {
    if (step.requires) assert.deepEqual(Object.keys(step.outcomes).sort(), step.previousOutcomeOptions.map(option => option.value).sort(), hotSpot.name + " " + step.label + " handles every earlier result");
    for (const outcome of outcomesOf(step)) {
      const label = hotSpot.name + " · " + step.label;
      const base = allTracks.find(track => track.id === outcome.trackId);
      assert.ok(base, label + " uses a known track");
      if (outcome.roleChoice) assert.ok(outcome.roleChoiceRequired, label + " waits for a role choice");
      else {
        assert.deepEqual([outcome.attacker, outcome.defender].sort(), [...sideIds].sort(), label + " assigns both sides");
      }
      const { variant } = outcome;
      for (const rule of base.special) assert.ok(variant.special.includes(rule), label + " keeps the current track rules");
      for (const rule of base.provisionalRules || []) assert.ok(variant.provisionalRules.includes(rule), label + " keeps the track’s provisional notes");
      assert.ok(variant.battlefieldRules.some(rule => rule.text.startsWith("BattleTech mapsheets:")), label + " says which mapsheets to use");
      if (outcome.trackId === "pursuit") assert.match(variant.provisionalRules.join(" "), outcome.roleChoice ? /neither side completed/ : /Pursuit roles:/, label + " discloses its Pursuit roles");
      for (const table of variant.referenceTables) for (const row of table.rows) assert.equal(row.length, table.headers.length, label + " table rows match their headers");
      for (const row of variant.commandComplications?.rows || []) assert.ok(row.roll && row.name && row.text, label + " complication rows are complete");
    }
  }
  for (const table of hotSpot.contractReference.tables || []) for (const row of table.rows) assert.equal(row.length, table.headers.length, hotSpot.name + " " + table.title + " rows match their headers");
}

// In Draconis Reach the Pursuit Attacker gives chase, so these follow the story.
assert.deepEqual(roles("apostica", 4, "ganshoren"), ["pursuit", "ganshoren", "leganes"], "the Apostica winner chases the loser");
assert.deepEqual(roles("summit", 2), ["pursuit", "summit-guards", "gold-thieves"], "the Summit Guards chase the Gold Thieves");
assert.deepEqual(roles("benfled", 2, "success"), ["pursuit", "hells-horses", "tamar"]);
assert.deepEqual(roles("evciler", 2), ["pursuit", "hells-horses", "mercenaries"]);
assert.deepEqual(roles("krievci", 2, "dukes-own"), ["objective-raid", "blue-martens", "dukes-own"]);
assert.deepEqual(roles("krievci", 5, "failed"), ["assault", "blue-martens", "dukes-own"]);
assert.deepEqual(roles("alyina", 1, "crossing"), ["defend", "lone-wolves", "night-owls"]);

const windsor = byId("windsor");
assert.deepEqual(windsor.tracks.map(track => track.trackId), ["strike", "objective-raid", "defend", "meeting-engagement", "defend", "objective-raid"]);
assert.ok(windsor.tracks.every(track => track.attacker === "espionage"), "Espionage attacks in every Windsor track");
assert.ok(windsor.tracks.every(track => track.variant.sourceRefs[0] === "Shrapnel #22 pp. 174–179" && !track.variant.sourceRefs.some(ref => ref.includes("v2.41"))), "Windsor cites its own source");

const rodeo = byId("evciler").tracks[0].variant.objectives;
assert.equal(rodeo.find(objective => objective.id === "rustle-horse").vpPerScale, 75);
assert.equal(rodeo.some(objective => objective.id === "grab-stuff"), false, "Rustle the Horse replaces Grab the Stuff");
assert.equal(byId("toland").tracks[0].variant.objectives.find(objective => objective.id === "grab-stuff").maxCount, 8);
assert.equal(TRACKS.find(track => track.id === "objective-raid").objectives.find(objective => objective.id === "grab-stuff").maxCount, undefined, "contract changes do not leak into the shared track");
assert.deepEqual(byId("benfled").tracks[0].variant.commandComplications.sideIds, ["tamar"], "only the mercenary player rolls on Benfled");

// Taking One for the Team uses the opposing force lists from the contract's own book.
const app = fs.readFileSync(new URL("../dist/hot-spots/app.mjs", import.meta.url), "utf8");
const configurationSource = app.slice(app.indexOf("function generatedOpForConfiguration()"), app.indexOf("function currentOpForTable()"));
const tableMap = new Function("return " + app.match(/const opforTableByFaction = (\{[^}]+\})/)[1])();
const configurationFor = (hotSpot, step, sideId) => new Function(
  "currentHotSpot", "currentHotSpotStep", "sideById", "state", "isHinterlands", "usesSimplifiedSetup", "actOfPiracyScenario",
  configurationSource + "\nreturn generatedOpForConfiguration;"
)(() => hotSpot, () => step, id => hotSpot.sides.find(side => side.id === id), { selectedSide: { [hotSpot.id]: sideId }, opforForceTypes: {} }, item => item?.book === "hinterlands", () => true, () => ({}))();
const hinterlandsTables = ["hinterlands-mercenary-pirate", "lyran", "jade-falcon", "hells-horses"];
for (const hotSpot of HOT_SPOTS) for (const step of hotSpot.tracks) for (const side of hotSpot.sides) {
  const configuration = configurationFor(hotSpot, step, side.id);
  const table = tableMap[configuration.faction];
  if (hotSpot.book === "hinterlands") assert.ok(table, hotSpot.name + " has an opposing force list");
  if (hotSpot.book === "chaos-unleashed") {
    // These scenarios name the opposing faction and borrow the closest list for it.
    assert.equal(configuration.faction, hotSpot.sides.find(other => other.id !== side.id).faction, hotSpot.name + " keeps its printed opposing faction");
    continue;
  }
  if (table) assert.equal(hinterlandsTables.includes(table), hotSpot.book === "hinterlands", hotSpot.name + " uses its own book’s opposing force list");
}
const alyinaConfiguration = configurationFor(byId("alyina"), byId("alyina").tracks[0], "lone-wolves");
assert.deepEqual([alyinaConfiguration.faction, alyinaConfiguration.choices], ["Mercenary (Hinterlands)", []], "Hinterlands mercenaries offer no Draconis Reach list");

// Errata v2.41 removes three units from this Alternate Force.
const mercenaryScaleTwo = OPPOSING_FORCE_TABLES["hinterlands-mercenary-pirate"].scales["2"].rows.find(row => row.roll === "2");
assert.equal(mercenaryScaleTwo.alternate, "Griffin IIC 2 (4/5) | NGS-4S Nightsky (4/5)");
assert.match(OPPOSING_FORCE_TABLES["hells-horses"].scales["3"].rows.find(row => row.roll === "4").alternate, /Thor \(Summoner\) Prime \(4\/5\)/);

// Hinterlands Update (2026).
const hireById = (hotSpotId, hireId) => byId(hotSpotId).tracks.flatMap(outcomesOf)[0].variant.temporaryHires.find(hire => hire.id === hireId);
assert.deepEqual(["edge", "handicap", "piloting"].map(key => hireById("evciler", "roberto")[key]), ["1", "4", "4"]);
assert.deepEqual(["edge", "handicap", "piloting"].map(key => hireById("mkuranga", "dhakiya")[key]), ["2", "18", "4"]);
assert.equal(hireById("benfled", "xenophon").abilities, "Patient.");
assert.equal(hireById("benfled", "edmund-loris").edge, "Not listed", "the Update has no card for Edmund Loris");
assert.equal(hireById("esteros", "abrax").bv, "400 per Asset", "the Update replaces the errata v2.41 cost");
const updateTables = hotSpotId => (byId(hotSpotId).contractReference.tables || []).filter(table => table.title.includes("Hinterlands Update")).map(table => table.rows.length);
assert.deepEqual(["alyina", "apostica", "benfled", "chahar", "evciler", "krievci", "mississauga", "mogyorod", "summit", "toland", "wotan", "hinterlands-act-of-piracy"].map(id => updateTables(id)[0]), [16, 14, 5, 1, 16, 12, 12, 12, 12, 15, 15, 16]);
assert.deepEqual([...updateTables("esteros"), ...updateTables("mkuranga"), ...updateTables("windsor")], [], "no Update purchases for these contracts");

// Audit corrections, 22 December 2026.
assert.match(byId("evciler").tracks[0].variant.commandComplications.rows.find(row => row.name === "Snow Storm").text, /only short-range attacks remain possible/);
assert.ok(byId("mississauga").tracks[0].variant.battlefieldRules.some(rule => rule.scales?.includes(1)), "Landing Zone says how many mapsheets to use");
assert.match(byId("mogyorod").tracks[2].variant.special.join(" "), /roll unmodified/);

console.log("Hinterlands contract data tests passed");

import assert from "node:assert/strict";
import { HOT_SPOTS } from "../dist/hot-spots/data.mjs";
import { contractEra, contractSetting } from "../dist/hot-spots/contract-filter.mjs";
import { realmAt, renderInnerSphereMap, WORLD_POSITIONS } from "../dist/hot-spots/inner-sphere-map.mjs";

const jihad = HOT_SPOTS.filter(hotSpot => contractEra(hotSpot) === "jihad");
const places = jihad.map(hotSpot => ({ id: hotSpot.id, name: hotSpot.name, world: contractSetting(hotSpot).world }));
const realmIds = { "Lyran Alliance": "lyran", "Draconis Combine": "combine", "Federated Suns": "suns", "Capellan Confederation": "capellan", "Free Worlds League": "league", "Chaos March": "blake" };
for (const hotSpot of jihad) {
  const { world } = contractSetting(hotSpot);
  assert.ok(WORLD_POSITIONS[world], world + " has a map position");
  // Sheratan was Chaos March until the Word of Blake Protectorate took it in.
  // Kalidasa left the Free Worlds League a month before its scenario.
  const expected = world === "Kalidasa" ? "league" : realmIds[hotSpot.realm];
  assert.equal(realmAt(WORLD_POSITIONS[world]), expected, world + " is drawn inside its realm");
}
for (const [name, position, realm] of [
  ["Terra", [0, 0], "blake"], ["Tharkad", [-213, 152], "lyran"], ["Hesperus II", [-124, 47], "lyran"], ["Skye", [-57, 51], "lyran"], ["Coventry", [-258, 221], "lyran"],
  ["Luthien", [168, 250], "combine"], ["Dieron", [12, 15], "blake"], ["Galedon V", [332, 174], "combine"],
  ["New Avalon", [266, -111], "suns"], ["Robinson", [233, -6], "suns"], ["New Syrtis", [231, -297], "suns"], ["Filtvelt", [507, -182], "suns"],
  ["St. Ives", [110, -214], "capellan"], ["Atreus", [-191, -164], "league"], ["Andurien", [-41, -315], "league"],
  ["Sudeten", [-83, 292], "falcon"], ["Tamar", [-15, 315], "wolf"], ["Alshain", [58, 279], "bear"], ["Rasalhague", [39, 390], "bear"]
]) assert.equal(realmAt(position), realm, name + " is drawn inside its realm");

for (const width of [280, 330, 640]) {
  for (const hotSpot of jihad) {
    const next = hotSpot.contractReference.next || [];
    const svg = renderInnerSphereMap({ places, selectedId: hotSpot.id, nextIds: next, width });
    assert.equal(svg.match(/class="map-line"/g)?.length || 0, next.length, hotSpot.name + " has a line to each next scenario");
    assert.equal(svg.match(/is-selected/g).length, 1);
    assert.equal(svg.match(/map-spot/g).length, 13);
    assert.equal(svg.match(/class="map-world"/g).length, next.length + 1, hotSpot.name + " names its world and each next world at " + width);
    assert.doesNotMatch(svg, /NaN|undefined/);
  }
}
console.log("Hot Spots map tests passed.");

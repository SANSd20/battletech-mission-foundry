// Filters for the Hot Spots contract cards.
export const CONTRACT_BOOKS = Object.freeze([
  { id: "draconis-reach", name: "Draconis Reach" },
  { id: "hinterlands", name: "Hinterlands" }
]);

// Printed terrain labels vary by contract, so similar ones share a filter.
const TERRAIN_GROUPS = [
  ["Woods", /wood/i],
  ["Hills", /hill/i],
  ["Urban", /urban/i],
  ["Desert", /desert/i],
  ["Grasslands", /grassland/i],
  ["Mountains", /mountain/i],
  ["Savannah", /savannah/i],
  ["Wetlands", /wetland/i],
  ["Alien", /alien/i]
];

export function contractBook(hotSpot) {
  return hotSpot.book || "draconis-reach";
}

export function terrainGroups(hotSpot) {
  const groups = TERRAIN_GROUPS.filter(([, pattern]) => pattern.test(hotSpot.terrain)).map(([name]) => name);
  return groups.length ? groups : ["Varies"];
}

export function filterContracts(hotSpots, { book = "all", terrain = "", name = "" } = {}) {
  const plain = value => value.toLowerCase().replaceAll("’", "'");
  const query = plain(name.trim());
  return hotSpots.filter(hotSpot =>
    (book === "all" || contractBook(hotSpot) === book)
    && (!terrain || terrainGroups(hotSpot).includes(terrain))
    && plain([hotSpot.name, ...hotSpot.sides.map(side => side.name)].join(" ")).includes(query));
}

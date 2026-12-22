// Filters for the Hot Spots contract cards.
export const CONTRACT_BOOKS = Object.freeze([
  { id: "draconis-reach", name: "Draconis Reach", era: "ilclan" },
  { id: "hinterlands", name: "Hinterlands", era: "ilclan" },
  { id: "chaos-unleashed", name: "Jihad Hot Spots: 3070", era: "jihad" }
]);

// In story order. Every contract in a book shares the book's era.
export const CONTRACT_ERAS = Object.freeze([
  { id: "jihad", name: "Jihad" },
  { id: "ilclan", name: "ilClan" }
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

export function contractEra(hotSpot) {
  return CONTRACT_BOOKS.find(book => book.id === contractBook(hotSpot))?.era;
}

export function terrainGroups(hotSpot) {
  const groups = TERRAIN_GROUPS.filter(([, pattern]) => pattern.test(hotSpot.terrain)).map(([name]) => name);
  return groups.length ? groups : ["Varies"];
}

export function filterContracts(hotSpots, { book = "all", era = "", terrain = "", name = "" } = {}) {
  const plain = value => value.toLowerCase().replaceAll("’", "'");
  const query = plain(name.trim());
  return hotSpots.filter(hotSpot =>
    (book === "all" || contractBook(hotSpot) === book)
    && (!era || contractEra(hotSpot) === era)
    && (!terrain || terrainGroups(hotSpot).includes(terrain))
    && plain([hotSpot.name, ...hotSpot.sides.map(side => side.name)].join(" ")).includes(query));
}

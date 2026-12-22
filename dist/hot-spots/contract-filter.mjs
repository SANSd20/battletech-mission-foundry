// Groups and filters for the Hot Spots contract cards.
export const CONTRACT_BOOKS = Object.freeze([
  { id: "draconis-reach", name: "Draconis Reach", era: "ilclan", where: "The border between the Federated Suns, the Draconis Combine and the Capellan Confederation" },
  { id: "hinterlands", name: "Hinterlands", era: "ilclan", where: "Space left behind by Clan Jade Falcon, on the far side of the Lyran Commonwealth" },
  { id: "chaos-unleashed", name: "Jihad Hot Spots: 3070", era: "jihad" }
]);

// In story order. Every contract in a book shares the book's era.
export const CONTRACT_ERAS = Object.freeze([
  { id: "jihad", name: "Jihad", years: "3068–3070", note: "One story from Jihad Hot Spots: 3070, on 13 worlds across the Inner Sphere. About 80 years before Draconis Reach and the Hinterlands." },
  { id: "ilclan", name: "ilClan", years: "3151–3152", note: "Two regions fought over at the same time." }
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

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Jihad scenarios print a world and month, such as "Kittery · October 3068".
export function contractSetting(hotSpot) {
  const [world, date] = hotSpot.region.split(" · ");
  const [month, year] = date.split(" ");
  const index = MONTHS.indexOf(month);
  return { world, date, order: Number(year) * 12 + index, part: (index < 6 ? "Early " : "Late ") + year };
}

// The ilClan books each cover a region. The Jihad scenarios are on scattered
// worlds, so they are grouped by half-year in story order.
export function groupContracts(hotSpots, era) {
  if (era !== "jihad") {
    return CONTRACT_BOOKS.filter(book => book.era === era)
      .map(book => ({ name: book.name, where: book.where, contracts: hotSpots.filter(hotSpot => contractBook(hotSpot) === book.id) }))
      .filter(group => group.contracts.length);
  }
  const groups = new Map();
  for (const hotSpot of [...hotSpots].sort((a, b) => contractSetting(a).order - contractSetting(b).order)) {
    const { part } = contractSetting(hotSpot);
    groups.set(part, [...(groups.get(part) || []), hotSpot]);
  }
  return [...groups].map(([name, contracts]) => ({ name, contracts }));
}

export function filterContracts(hotSpots, { book = "all", era = "", terrain = "", name = "" } = {}) {
  const plain = value => value.toLowerCase().replaceAll("’", "'");
  const query = plain(name.trim());
  return hotSpots.filter(hotSpot =>
    (book === "all" || contractBook(hotSpot) === book)
    && (!era || contractEra(hotSpot) === era)
    && (!terrain || terrainGroups(hotSpot).includes(terrain))
    && plain([hotSpot.name, hotSpot.region, hotSpot.realm || "", ...hotSpot.sides.map(side => side.name)].join(" ")).includes(query));
}

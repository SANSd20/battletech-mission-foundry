// Groups and filters for the Hot Spots contract cards.
export const CONTRACT_BOOKS = Object.freeze([
  { id: "draconis-reach", name: "Draconis Reach", era: "ilclan", where: "The border between the Federated Suns, the Draconis Combine and the Capellan Confederation" },
  { id: "hinterlands", name: "Hinterlands", era: "ilclan", where: "Space left behind by Clan Jade Falcon, on the far side of the Lyran Commonwealth" },
  { id: "chaos-unleashed", name: "Jihad Hot Spots: 3070", era: "jihad" }
]);

// In story order. Every contract in a book shares the book's era.
export const CONTRACT_ERAS = Object.freeze([
  { id: "jihad", name: "Jihad", years: "3068–3070" },
  { id: "ilclan", name: "ilClan", years: "3151–3152" }
]);

// The ilClan contracts print no dates, so they share one choice.
export const CONTRACT_YEARS = Object.freeze([
  { id: "3068", name: "3068", era: "jihad" },
  { id: "3069", name: "3069", era: "jihad" },
  { id: "3070", name: "3070", era: "jihad" },
  { id: "ilclan", name: "3151–3152", era: "ilclan" }
]);

// When contracts can be taken. "Time in the Hinterlands" (Hinterlands pp. 42–43)
// lists hot spots by quarter, with none before April 3151. Draconis Reach runs
// over the same months, except that Mallory's World starts in April or July 3152
// (End of Campaign, in its campaign rules). Windsor has no printed date.
export const CONTRACT_QUARTERS = Object.freeze([
  { id: "3151-2", name: "Apr–Jun 3151", hinterlands: ["hinterlands-act-of-piracy", "esteros", "mkuranga", "toland"] },
  { id: "3151-3", name: "Jul–Sep 3151", hinterlands: ["chahar", "esteros", "krievci", "mississauga", "mkuranga", "mogyorod", "toland"] },
  { id: "3151-4", name: "Oct–Dec 3151", hinterlands: ["hinterlands-act-of-piracy", "alyina", "apostica", "chahar", "esteros", "krievci", "mississauga", "mogyorod", "mkuranga", "summit"] },
  { id: "3152-1", name: "Jan–Mar 3152", hinterlands: ["hinterlands-act-of-piracy", "apostica", "chahar", "benfled", "evciler", "krievci", "mississauga", "summit", "wotan"] },
  { id: "3152-2", name: "Apr–Jun 3152", hinterlands: ["hinterlands-act-of-piracy", "apostica", "benfled", "chahar", "evciler", "krievci", "wotan"] },
  { id: "3152-3", name: "Jul 3152 on", hinterlands: [] }
]);

export function availableIn(hotSpot, quarterId) {
  if (contractBook(hotSpot) === "hinterlands") return CONTRACT_QUARTERS.find(quarter => quarter.id === quarterId).hinterlands.includes(hotSpot.id);
  if (contractBook(hotSpot) === "draconis-reach") return hotSpot.id === "mallorys-world" ? quarterId >= "3152-2" : quarterId <= "3152-2";
  return false;
}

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

export function contractYear(hotSpot) {
  return contractEra(hotSpot) === "jihad" ? contractSetting(hotSpot).date.split(" ")[1] : "ilclan";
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

export function filterContracts(hotSpots, { book = "all", era = "", year = "", quarter = "", terrain = "", name = "" } = {}) {
  const plain = value => value.toLowerCase().replaceAll("’", "'");
  const query = plain(name.trim());
  return hotSpots.filter(hotSpot =>
    (book === "all" || contractBook(hotSpot) === book)
    && (!era || contractEra(hotSpot) === era)
    && (!year || contractYear(hotSpot) === year)
    && (!quarter || availableIn(hotSpot, quarter))
    && (!terrain || terrainGroups(hotSpot).includes(terrain))
    && plain([hotSpot.name, hotSpot.region, hotSpot.realm || "", ...hotSpot.sides.map(side => side.name)].join(" ")).includes(query));
}

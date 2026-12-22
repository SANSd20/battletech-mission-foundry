import { BORDERS, REALM_RINGS } from "./inner-sphere-borders.mjs?v=3068";

// A map of the Inner Sphere for the Jihad scenarios. World positions are
// light-years from Terra, from the Sarna Unified Cartography Kit.
export const WORLD_POSITIONS = Object.freeze({
  Kittery: [82.2, -223.9], Gienah: [-183.1, -13], Benjamin: [124, 134.5], "Blue Hole": [-186.6, 348.7],
  Tohelet: [-292.9, -264], Caselton: [115.5, -32.7], Talitha: [-34.1, -34.7], Avon: [150.1, 250.8],
  Donegal: [-182.4, 159.3], "An Ting": [301.7, 109.8], Kalidasa: [-105.8, -23.1], Sian: [7.2, -229.7],
  Sheratan: [40.8, -21.5]
});

// Where each realm's name goes.
const REALMS = [
  { id: "lyran", name: "Lyran Alliance", at: [-300, 90] },
  { id: "combine", name: "Draconis Combine", at: [330, 215] },
  { id: "suns", name: "Federated Suns", at: [345, -165] },
  { id: "capellan", name: "Capellan Confederation", at: [50, -320] },
  { id: "league", name: "Free Worlds League", at: [-200, -200] },
  { id: "blake", name: "Word of Blake", at: [8, 36] },
  { id: "falcon", name: "Clan Jade Falcon", at: [-112, 425] },
  { id: "wolf", name: "Clan Wolf", at: [-22, 330] },
  { id: "bear", name: "Ghost Bear Dominion", at: [68, 430] },
  { id: "rasalhague", name: "" }
];

const BOUNDS = { left: -440, right: 572, top: 494, bottom: -440 };

// Rounds the corners but keeps both ends, so neighbors still meet.
function smooth(points, times = 2) {
  for (; times > 0; times -= 1) {
    const next = [points[0]];
    for (let i = 0; i < points.length - 1; i += 1) {
      const [a, b] = [points[i], points[i + 1]];
      next.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]);
    }
    points = [...next, points.at(-1)];
  }
  return points;
}

function realmRings(id) {
  return REALM_RINGS[id].map(ring => ring.flatMap(number => {
    const points = smooth(BORDERS[Math.abs(number) - 1]);
    return number < 0 ? points.reverse() : points;
  }));
}

export function realmAt([x, y]) {
  return REALMS.find(({ id }) => {
    let inside = false;
    for (const points of realmRings(id)) {
      for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
        const [[xi, yi], [xj, yj]] = [points[i], points[j]];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
      }
    }
    return inside;
  })?.id;
}

const escape = value => String(value).replace(/[&<>"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]);

// places: [{ id, name, world, quiet }]. A quiet place is only a dot unless it
// is selected or next. Lines run from the selected place to nextIds.
export function renderInnerSphereMap({ places, selectedId, nextIds, width }) {
  const scale = width / (BOUNDS.right - BOUNDS.left);
  const height = Math.round((BOUNDS.top - BOUNDS.bottom) * scale);
  const project = ([x, y]) => [(x - BOUNDS.left) * scale, (BOUNDS.top - y) * scale];
  const number = value => value.toFixed(1);
  const taken = [];
  // Lines and small dots may be crossed when a main label has no clear space.
  const free = (box, strict = true) => box[0] >= 2 && box[2] <= width - 2 && box[1] >= 2 && box[3] <= height - 2
    && !taken.some(other => (strict || !other.minor) && box[0] < other[2] && box[2] > other[0] && box[1] < other[3] && box[3] > other[1]);
  const spots = places.map(place => ({ ...place, at: project(WORLD_POSITIONS[place.world]), role: place.id === selectedId ? "selected" : nextIds.includes(place.id) ? "next" : "other" }));
  const selected = spots.find(spot => spot.role === "selected");
  const next = spots.filter(spot => spot.role === "next");
  for (const { at: [x, y], role } of spots) {
    const size = role === "other" ? 5 : 9;
    taken.push(Object.assign([x - size, y - size, x + size, y + size], { minor: role === "other" }));
  }

  const lines = next.map(({ at }) => {
    const [dx, dy] = [at[0] - selected.at[0], at[1] - selected.at[1]];
    const length = Math.hypot(dx, dy);
    const [ux, uy] = [dx / length, dy / length];
    for (let step = 12; step < length; step += 6) {
      const [x, y] = [selected.at[0] + ux * step, selected.at[1] + uy * step];
      taken.push(Object.assign([x - 2, y - 2, x + 2, y + 2], { minor: true }));
    }
    const [tipX, tipY] = [at[0] - ux * 9, at[1] - uy * 9];
    const [baseX, baseY] = [tipX - ux * 9, tipY - uy * 9];
    const arrow = [[tipX, tipY], [baseX - uy * 4.5, baseY + ux * 4.5], [baseX + uy * 4.5, baseY - ux * 4.5]];
    return '<path class="map-line" d="M' + number(selected.at[0] + ux * 11) + " " + number(selected.at[1] + uy * 11) + "L" + number(baseX) + " " + number(baseY) + '"/><path class="map-arrow" d="M' + arrow.map(point => point.map(number).join(" ")).join("L") + 'Z"/>';
  }).join("");

  const findPlace = spot => {
    const [x, y] = spot.at;
    const main = spot.role !== "other";
    const textWidth = Math.max(spot.name.length * 7.4, main ? spot.world.length * 6.6 : 0) + 4;
    const textHeight = main ? 32 : 16;
    const around = gap => {
      const [centerX, centerY] = [x - textWidth / 2, y - textHeight / 2];
      const clampedX = Math.min(Math.max(centerX, 3), width - textWidth - 3);
      return [
        [x + gap, centerY], [x - gap - textWidth, centerY], [centerX, y + gap], [centerX, y - gap - textHeight],
        [x + gap, y - textHeight], [x + gap, y], [x - gap - textWidth, y - textHeight], [x - gap - textWidth, y],
        [clampedX, y + gap], [clampedX, y - gap - textHeight],
        [x, y + gap], [x, y - gap - textHeight], [x - textWidth, y + gap], [x - textWidth, y - gap - textHeight]
      ];
    };
    const box = ([left, top]) => [left, top, left + textWidth, top + textHeight];
    for (const gap of main ? [12, 20, 30] : [8]) {
      const option = around(gap).find(item => free(box(item)));
      if (option) return { box: box(option), cost: gap };
    }
    for (const gap of main ? [12, 20, 30, 44, 60] : []) {
      const option = around(gap).find(item => free(box(item), false));
      if (option) return { box: box(option), cost: gap + 20 };
    }
    return null;
  };

  // Try the main labels in every order and keep the set that sits closest.
  const orders = items => items.length < 2 ? [items] : items.flatMap(item => orders(items.filter(other => other !== item)).map(rest => [item, ...rest]));
  const labels = new Map();
  let best = Infinity;
  const fixed = taken.length;
  for (const order of orders([selected, ...next])) {
    const found = order.map(spot => {
      const place = findPlace(spot);
      if (place) taken.push(place.box);
      return [spot, place];
    });
    taken.length = fixed;
    const cost = found.reduce((sum, [, place]) => sum + (place ? place.cost ** 2 : 1e6), 0);
    if (cost >= best) continue;
    best = cost;
    for (const [spot, place] of found) labels.set(spot, place);
  }
  for (const place of labels.values()) if (place) taken.push(place.box);

  const label = spot => {
    const main = spot.role !== "other";
    const place = main ? labels.get(spot) : findPlace(spot);
    if (!place) return "";
    if (!main) taken.push(place.box);
    const x = spot.at[0];
    const [left, top, right] = place.box;
    const textWidth = right - left;
    const anchor = left >= x ? "start" : left + textWidth <= x ? "end" : "middle";
    const textX = number(anchor === "start" ? left + 2 : anchor === "end" ? left + textWidth - 2 : left + textWidth / 2);
    return '<text text-anchor="' + anchor + '" x="' + textX + '" y="' + number(top + 13) + '">' + escape(spot.name)
      + (main ? '<tspan class="map-world" x="' + textX + '" dy="15">' + escape(spot.world) + "</tspan>" : "") + "</text>";
  };
  const drawn = [selected, ...next, ...spots.filter(spot => spot.role === "other")].map(spot => {
    const [x, y] = spot.at.map(number);
    return '<g class="map-spot is-' + spot.role + '" data-map-contract="' + escape(spot.id) + '"><title>' + escape(spot.name + ", " + spot.world) + '</title><circle class="map-hit" cx="' + x + '" cy="' + y + '" r="16"/><circle class="map-dot" cx="' + x + '" cy="' + y + '" r="' + ({ selected: 8, next: 6, other: 3.5 })[spot.role] + '"/>' + (spot.role === "other" && spot.quiet ? "" : label(spot)) + "</g>";
  });

  const realmNames = REALMS.filter(realm => realm.name).map(realm => {
    const [x, y] = project(realm.at);
    const words = width < 560 ? realm.name.split(" ") : [realm.name];
    const half = Math.max(...words.map(word => word.length)) * 3.4;
    const box = [x - half, y - 12, x + half, y + 4 + (words.length - 1) * 14];
    if (!free(box)) return "";
    taken.push(box);
    return '<text class="map-realm-name" text-anchor="middle" y="' + number(y) + '">' + words.map((word, index) => '<tspan x="' + number(x) + '"' + (index ? ' dy="14"' : "") + ">" + word + "</tspan>").join("") + "</text>";
  }).join("");
  const [terraX, terraY] = project([0, 0]).map(number);

  return '<svg width="' + width + '" height="' + height + '" role="img" aria-label="' + escape("Map of the Inner Sphere. " + selected.name + " on " + selected.world + (next.length ? " can lead to " + next.map(spot => spot.name + " on " + spot.world).join("; ") : " is the end of the series") + ".") + '">'
    + REALMS.map(realm => '<path class="map-realm map-' + realm.id + '" fill-rule="evenodd" d="' + realmRings(realm.id).map(points => "M" + points.map(point => project(point).map(number).join(" ")).join("L") + "Z").join("") + '"/>').join("")
    + realmNames + '<path class="map-terra" d="M' + terraX + " " + terraY + 'm-4 0h8m-4 -4v8"><title>Terra</title></path>' + lines + drawn.reverse().join("") + "</svg>";
}

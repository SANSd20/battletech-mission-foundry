import { BORDER_MAPS } from "./inner-sphere-borders.mjs?v=3152";

// Maps of the Inner Sphere for the Choose screen. World positions are
// light-years from Terra, from the Sarna Unified Cartography Kit.
export const WORLD_POSITIONS = Object.freeze({
  Kittery: [82.2, -223.9], Gienah: [-183.1, -13], Benjamin: [124, 134.5], "Blue Hole": [-186.6, 348.7],
  Tohelet: [-292.9, -264], Caselton: [115.5, -32.7], Talitha: [-34.1, -34.7], Avon: [150.1, 250.8],
  Donegal: [-182.4, 159.3], "An Ting": [301.7, 109.8], Kalidasa: [-105.8, -23.1], Sian: [7.2, -229.7],
  Sheratan: [40.8, -21.5],
  Achernar: [77.3, -32.4], "Alta Vista": [506.6, 12.9], "Dahar IV": [279.4, 20.1], "Le Blanc": [207, 18.3], "Lucerne / PZH2": [231.9, 12.4],
  Melcher: [367.3, 38.5], "New Ivaarsen": [226.9, 34.6], Pascagoula: [429.6, 57.3], Protection: [451.8, 5.4], "Sun Prairie": [325.2, 28.9],
  Tigress: [74.7, -29.5], "Xhosa VII": [174, 14.4], "Mallory’s World": [111.4, 5.9],
  Alyina: [-134.9, 340.9], Apostica: [-59.7, 155.3], Benfled: [-72.9, 260.8], Chahar: [-198.5, 340.6], Esteros: [-157.7, 268.6],
  Evciler: [-95.1, 356.7], Krievci: [-225.4, 227.2], Mississauga: [-224.9, 294.6], Mkuranga: [-160.8, 317.4], Mogyorod: [-214, 377.1],
  Summit: [-116.9, 209.6], Toland: [-115.8, 431.4], Windsor: [-277.1, 275], Wotan: [-142.1, 408.4]
});

// Each view is a map year, the area it shows, and where realm names go.
const WHOLE = { left: -440, right: 572, top: 494, bottom: -440 };
const VIEWS = {
  jihad: { map: 3068, bounds: WHOLE, names: [
    ["Lyran Alliance", -300, 90], ["Draconis Combine", 330, 215], ["Federated Suns", 345, -165], ["Capellan Confederation", 50, -320],
    ["Free Worlds League", -200, -200], ["Word of Blake", 8, 36], ["Clan Jade Falcon", -112, 425], ["Clan Wolf", -22, 330], ["Ghost Bear Dominion", 68, 430]
  ] },
  ilclan: { map: 3152, bounds: WHOLE, names: [
    ["Lyran Commonwealth", -320, 120], ["Draconis Combine", 330, 215], ["Federated Suns", 345, -165], ["Capellan Confederation", 60, -230],
    ["Free Worlds League", -220, -200], ["Wolf Empire", -165, -35], ["Rasalhague Dominion", 25, 230], ["Raven Alliance", 490, 180], ["Clan Hell’s Horses", -60, 440]
  ] },
  "draconis-reach": { map: 3152, bounds: { left: 40, right: 560, top: 250, bottom: -190 }, names: [
    ["Draconis Combine", 250, 170], ["Federated Suns", 320, -110], ["Capellan Confederation", 78, -120], ["Raven Alliance", 490, 160]
  ] },
  hinterlands: { map: 3152, bounds: { left: -350, right: 10, top: 462, bottom: 130 }, names: [
    ["Lyran Commonwealth", -270, 180], ["Clan Hell’s Horses", -60, 400], ["Rasalhague Dominion", -25, 235], ["Tamar Pact", -68, 195],
    ["Vesper Marches", -240, 352], ["Alyina Mercantile League", -145, 360], ["Clan Jade Falcon", -88, 295], ["Arc-Royal Liberty Coalition", -190, 250]
  ] }
};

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

function realmRings(map, id) {
  return map.rings[id].map(ring => ring.flatMap(number => {
    const points = smooth(map.borders[Math.abs(number) - 1]);
    return number < 0 ? points.reverse() : points;
  }));
}

export function realmAt([x, y], year = 3068) {
  const map = BORDER_MAPS[year];
  return Object.keys(map.rings).find(id => {
    let inside = false;
    for (const points of realmRings(map, id)) {
      for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
        const [[xi, yi], [xj, yj]] = [points[i], points[j]];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
      }
    }
    return inside;
  });
}

const escape = value => String(value).replace(/[&<>"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]);

// places: [{ id, name, world, quiet }]. A quiet place is only a dot unless it
// is selected or next. Lines run from the selected place, if any, to nextIds.
export function renderInnerSphereMap({ view, places, selectedId, nextIds = [], width }) {
  const { map: year, bounds: BOUNDS, names } = VIEWS[view];
  const map = BORDER_MAPS[year];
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

  const findPlace = (spot, far = false) => {
    const [x, y] = spot.at;
    const main = spot.role !== "other";
    const worldLine = main && spot.world !== spot.name;
    const textWidth = Math.max(spot.name.length * 7.4, worldLine ? spot.world.length * 6.6 : 0) + 4;
    const textHeight = worldLine ? 32 : 16;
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
    // A small label must not look as if it belongs to a neighbouring dot.
    const clear = ([left, top, right, bottom]) => main || spots.every(other => other === spot
      || Math.hypot(Math.max(left - other.at[0], 0, other.at[0] - right), Math.max(top - other.at[1], 0, other.at[1] - bottom)) > 11);
    for (const gap of main ? [12, 20, 30] : [8]) {
      const option = around(gap).find(item => free(box(item)) && clear(box(item)));
      if (option) return { box: box(option), cost: gap };
    }
    for (const gap of main ? [12, 20, 30, 44, 60] : []) {
      const option = around(gap).find(item => free(box(item), false));
      if (option) return { box: box(option), cost: gap + 20 };
    }
    // In a crowded row, a small label stands off at the end of a thin line.
    for (const gap of main ? [] : [22, 38, 54]) {
      for (const up of [true, false]) {
        const leader = up ? [x - 1, y - gap, x + 1, y - 6] : [x - 1, y + 6, x + 1, y + gap];
        const left = [x - textWidth / 2, x - 8, x - textWidth + 8].find(item => far && free(box([item, up ? y - gap - textHeight : y + gap])) && free(leader));
        if (left !== undefined) return { box: box([left, up ? y - gap - textHeight : y + gap]), leader };
      }
    }
    return null;
  };

  // Try the main labels in every order and keep the set that sits closest.
  const orders = items => items.length < 2 ? [items] : items.flatMap(item => orders(items.filter(other => other !== item)).map(rest => [item, ...rest]));
  const labels = new Map();
  let best = Infinity;
  const fixed = taken.length;
  for (const order of orders([selected, ...next].filter(Boolean))) {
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

  for (const far of [false, true]) {
    for (const spot of spots.filter(item => item.role === "other" && !item.quiet && !labels.get(item))) {
      const place = findPlace(spot, far);
      labels.set(spot, place);
      if (place) taken.push(place.box, ...(place.leader ? [place.leader] : []));
    }
  }

  const label = spot => {
    const main = spot.role !== "other";
    const place = labels.get(spot);
    if (!place) return "";
    const x = spot.at[0];
    const [left, top, right] = place.box;
    const textWidth = right - left;
    const anchor = left >= x ? "start" : left + textWidth <= x ? "end" : "middle";
    const textX = number(anchor === "start" ? left + 2 : anchor === "end" ? left + textWidth - 2 : left + textWidth / 2);
    const leader = place.leader ? '<path class="map-leader" d="M' + number(x) + " " + number(place.leader[1]) + "V" + number(place.leader[3]) + '"/>' : "";
    return leader + '<text text-anchor="' + anchor + '" x="' + textX + '" y="' + number(top + 13) + '">' + escape(spot.name)
      + (main && spot.world !== spot.name ? '<tspan class="map-world" x="' + textX + '" dy="15">' + escape(spot.world) + "</tspan>" : "") + "</text>";
  };
  const drawn = [selected, ...next, ...spots.filter(spot => spot.role === "other")].filter(Boolean).map(spot => {
    const [x, y] = spot.at.map(number);
    return '<g class="map-spot is-' + spot.role + '" data-map-contract="' + escape(spot.id) + '"><title>' + escape(spot.world === spot.name ? spot.name : spot.name + ", " + spot.world) + '</title><circle class="map-hit" cx="' + x + '" cy="' + y + '" r="16"/><circle class="map-dot" cx="' + x + '" cy="' + y + '" r="' + ({ selected: 8, next: 6, other: 3.5 })[spot.role] + '"/>' + (spot.role === "other" && spot.quiet ? "" : label(spot)) + "</g>";
  });

  const realmNames = names.map(([name, ...at]) => {
    const [x, y] = project(at);
    const words = width < 560 ? name.split(" ") : [name];
    const half = Math.max(...words.map(word => word.length)) * 3.4;
    const box = [x - half, y - 12, x + half, y + 4 + (words.length - 1) * 14];
    if (!free(box)) return "";
    taken.push(box);
    return '<text class="map-realm-name" text-anchor="middle" y="' + number(y) + '">' + words.map((word, index) => '<tspan x="' + number(x) + '"' + (index ? ' dy="14"' : "") + ">" + word + "</tspan>").join("") + "</text>";
  }).join("");
  const [terraX, terraY] = project([0, 0]).map(number);

  const description = !selected ? "" : ". " + selected.name + (selected.world === selected.name ? "" : " on " + selected.world)
    + (next.length ? " can lead to " + next.map(spot => spot.name + " on " + spot.world).join("; ") : "");

  return '<svg width="' + width + '" height="' + height + '" role="img" aria-label="' + escape("Map of the Inner Sphere in " + year + description + ".") + '">'
    + Object.keys(map.rings).map(id => '<path class="map-realm map-' + id + '" fill-rule="evenodd" d="' + realmRings(map, id).map(points => "M" + points.map(point => project(point).map(number).join(" ")).join("L") + "Z").join("") + '"/>').join("")
    + realmNames + '<path class="map-terra" d="M' + terraX + " " + terraY + 'm-4 0h8m-4 -4v8"><title>Terra</title></path>' + lines + drawn.reverse().join("") + "</svg>";
}

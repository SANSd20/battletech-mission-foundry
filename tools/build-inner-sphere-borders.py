"""Builds dist/hot-spots/inner-sphere-borders.mjs from the Sarna Unified Cartography Kit.

Download the kit as .xlsx (the link is in README.md), then run:
    pip install numpy scipy openpyxl
    python tools/build-inner-sphere-borders.py kit.xlsx

Each spot on the map belongs to the owner of the nearest world in the
map's column of the kit. Small islands are merged into their surroundings and
the borders are simplified. Neighbors share each border, so no gaps open between them.
"""
import json
import sys
from collections import defaultdict
from pathlib import Path

import numpy as np
import openpyxl
from scipy import ndimage
from scipy.spatial import cKDTree

MAPS = {
    "3068": {
        "realms": {"LA": "lyran", "DC": "combine", "FS": "suns", "CC": "capellan", "FWL": "league", "WB": "blake",
                   "CJF": "falcon", "CWF": "wolf", "GBD": "bear", "FR": "rasalhague"},
        # Worlds the Word of Blake was attacking or had just taken, drawn with their
        # own realm. The Kittery scenario is printed as Federated Suns.
        "contested": {"Luthien": "DC", "New Avalon": "FS", "Tharkad": "LA", "Kittery": "FS"},
    },
    # Independent worlds are left blank, which is most of the Hinterlands.
    "3152": {
        "realms": {"LC": "lyran", "DC": "combine", "FS": "suns", "CC": "capellan", "FWL": "league", "3SL": "starleague",
                   "CHH": "horses", "WE": "wolf", "RD": "bear", "RA": "raven", "DA": "andurien", "TamP": "tamar",
                   "AML": "alyina", "VM": "vesper", "CJF": "falcon", "ALC": "arcroyal", "IoS": "skye", "NOC": "oberon"},
        "contested": {},
    },
}
LEFT, BOTTOM, STEP, COLUMNS, ROWS = -540, -530, 2, 610, 570
REACH = 26          # Light-years a realm extends past its outermost worlds.
SMALLEST = 700      # Square light-years; smaller islands are merged.
BLUR = 2.2          # Grid cells of smoothing.
TOLERANCE = 2.5     # Light-years a simplified border may move.


def read_worlds(rows, name, realms, contested):
    header, *rows = rows
    header = [str(cell) for cell in header]
    year = next(i for i, title in enumerate(header) if title.startswith(name))
    points, owners = [], []
    for row in rows:
        owner = str(row[year] or "").split("|")[0]
        owner = contested.get(str(row[1]).split(" [")[0], owner)
        if row[3] is None or owner in ("", "A", "U", "X") or owner.startswith("D("):
            continue
        points.append((row[3], row[4]))
        owners.append(list(realms).index(owner) + 1 if owner in realms else 0)
    return np.array(points, float), np.array(owners)


def paint(points, owners, realm_count):
    x = LEFT + STEP * (np.arange(COLUMNS) + .5)
    y = BOTTOM + STEP * (np.arange(ROWS) + .5)
    distance, nearest = cKDTree(points).query(np.stack(np.meshgrid(x, y), -1))
    grid = np.where(distance <= REACH, owners[nearest], 0)
    for _ in range(3):
        for realm in range(realm_count + 1):
            parts, count = ndimage.label(grid == realm)
            for part in range(1, count + 1):
                inside = parts == part
                if inside.sum() * STEP ** 2 < (SMALLEST if realm else 6 * SMALLEST):
                    around = grid[ndimage.binary_dilation(inside) & ~inside]
                    grid[inside] = np.bincount(around).argmax()
        shares = [ndimage.gaussian_filter((grid == realm).astype(float), BLUR) for realm in range(realm_count + 1)]
        grid = np.argmax(shares, 0)
    grid[[0, -1]] = 0
    grid[:, [0, -1]] = 0
    return grid


def simplify(line):
    a, b = np.array(line[0], float), np.array(line[-1], float)
    middle = np.array(line[1:-1], float)
    if not len(middle):
        return [line[0], line[-1]]
    length = np.hypot(*(b - a))
    offset = middle - a
    away = np.abs(offset[:, 0] * (b - a)[1] - offset[:, 1] * (b - a)[0]) / length if length else np.hypot(*offset.T)
    if away.max() <= TOLERANCE:
        return [line[0], line[-1]]
    cut = int(away.argmax()) + 1
    return simplify(line[:cut + 1])[:-1] + simplify(line[cut:])


def trace(grid):
    """Returns borders as (left realm, right realm, points)."""
    links = defaultdict(dict)  # corner -> {next corner: (left, right)}

    def link(a, b, left, right):
        links[a][b] = (left, right)
        links[b][a] = (right, left)

    for row, column in zip(*np.nonzero(grid[:, 1:] != grid[:, :-1])):
        link((column + 1, row), (column + 1, row + 1), int(grid[row, column]), int(grid[row, column + 1]))
    for row, column in zip(*np.nonzero(grid[1:] != grid[:-1])):
        link((column, row + 1), (column + 1, row + 1), int(grid[row + 1, column]), int(grid[row, column]))
    seen, borders = set(), []

    def walk(start, following):
        line, sides = [start, following], links[start][following]
        while len(links[line[-1]]) == 2 and line[-1] != start:
            line.append(next(corner for corner in links[line[-1]] if corner != line[-2]))
        for a, b in zip(line, line[1:]):
            seen.update([(a, b), (b, a)])
        borders.append((*sides, simplify([(int(LEFT + STEP * x), int(BOTTOM + STEP * y)) for x, y in line])))

    for wanted in (True, False):  # Borders between junctions first, then closed loops.
        for corner in list(links):
            if (len(links[corner]) != 2) == wanted:
                for following in list(links[corner]):
                    if (corner, following) not in seen:
                        walk(corner, following)
    return borders


def rings(borders, realm):
    """Borders are numbered from 1; a negative number is followed backwards."""
    ends = {}
    for number, (left, right, line) in enumerate(borders, 1):
        if left == realm:
            ends[number] = (line[0], line[-1])
        elif right == realm:
            ends[-number] = (line[-1], line[0])
    result = []
    while ends:
        number = next(iter(ends))
        start, end = ends.pop(number)
        ring = [number]
        while end != start:
            number = next(key for key, (first, _) in ends.items() if first == end)
            end = ends.pop(number)[1]
            ring.append(number)
        result.append(ring)
    return result


def compact(value):
    return json.dumps(value, separators=(",", ":"))


systems = openpyxl.load_workbook(sys.argv[1], read_only=True, data_only=True)["Systems"]
rows = list(systems.iter_rows(min_row=2, values_only=True))
maps = []
for name, settings in MAPS.items():
    realms = settings["realms"]
    points, owners = read_worlds(rows, name, **settings)
    borders = trace(paint(points, owners, len(realms)))
    maps.append(f"  {name}: {{\n    borders: [\n" + ",\n".join("      " + compact(line) for _, _, line in borders) + "\n    ],\n    rings: {\n"
                + ",\n".join(f"      {realm}: {compact(rings(borders, index))}" for index, realm in enumerate(realms.values(), 1)) + "\n    }\n  }")
output = Path(__file__).parent.parent / "dist/hot-spots/inner-sphere-borders.mjs"
output.write_text(
    "// Generated by tools/build-inner-sphere-borders.py from the Sarna Unified\n"
    "// Cartography Kit. Points are light-years from Terra. In rings, border numbers\n"
    "// start at 1, and a negative number follows the border backwards.\n"
    "export const BORDER_MAPS = {\n" + ",\n".join(maps) + "\n};\n")

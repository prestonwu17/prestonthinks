// Map builders. Each paints broad terrain first and places single cells last,
// so a region fill can never overwrite a door or puzzle stone.

import { TileGrid } from "./grid.js";

// Always called after the region fills.
function place(grid, cells) {
  for (const [x, y, type] of cells) grid.set(x, y, type);
}

export function buildForestMap() {
  const g = new TileGrid(44, 50, "tree");

  // Room 1: Entrance Clearing
  g.fill(16, 41, 28, 47, "grass");
  g.fill(21, 41, 22, 47, "path");
  g.fill(21, 48, 22, 49, "path");

  // Corridor: Room 1 to Room 2
  g.fill(21, 35, 22, 39, "path");
  g.fill(16, 34, 22, 35, "path");

  // Room 2: Puzzle Garden
  g.fill(4, 28, 14, 36, "grass");
  g.fill(9, 28, 10, 36, "path");
  g.fill(4, 32, 14, 32, "path");
  g.fill(5, 34, 7, 35, "water");

  // Corridor: Room 2 to Room 3
  g.fill(9, 24, 10, 27, "path");
  g.fill(10, 23, 27, 24, "path");

  // Room 3: Pond Clearing
  g.fill(29, 18, 40, 28, "grass");
  g.fill(33, 18, 34, 28, "path");
  g.fill(30, 21, 32, 24, "water");

  // Corridor: Room 3 to Room 4
  g.fill(33, 14, 34, 17, "path");
  g.fill(22, 13, 34, 14, "path");
  g.fill(21, 12, 22, 14, "path");

  // Room 4: Guardian's Gate
  g.fill(14, 3, 30, 11, "grass");
  g.fill(21, 3, 22, 11, "path");
  g.fill(16, 7, 28, 8, "path");

  // North exit to the Crystal Caves
  g.fill(21, 0, 22, 2, "path");

  place(g, [
    // Scattered trees inside the rooms
    [17, 43, "tree"], [27, 43, "tree"], [18, 46, "tree"], [26, 46, "tree"],
    [5, 29, "tree"], [13, 29, "tree"], [13, 35, "tree"], [11, 31, "tree"],
    [30, 19, "tree"], [39, 19, "tree"], [30, 27, "tree"], [39, 27, "tree"],
    [37, 22, "tree"],
    [16, 4, "tree"], [28, 4, "tree"], [16, 10, "tree"], [28, 10, "tree"],
    [19, 7, "tree"], [25, 7, "tree"],

    // Gate 1: north wall of Room 1
    [21, 40, "door"], [22, 40, "door"], [20, 41, "puzzle"],
    // Gate 2: east wall of Room 2
    [15, 34, "door"], [15, 35, "door"], [16, 35, "puzzle"],
    // Gate 3: west wall of Room 3
    [28, 23, "door"], [28, 24, "door"], [27, 23, "puzzle"],
    // Gate 4: south wall of Room 4
    [21, 12, "door"], [22, 12, "door"], [22, 13, "puzzle"],

    [21, 0, "transition"], [22, 0, "transition"],
  ]);

  return g;
}

export function buildCavesMap() {
  const g = new TileGrid(38, 48, "crystal");

  // Room 1: Entry Grotto (center-bottom)
  g.fill(12, 38, 25, 45, "stone");
  g.fill(18, 46, 19, 47, "stone");

  // Corridor: Room 1 north, then west to Room 2
  g.fill(18, 34, 19, 37, "stone");
  g.fill(8, 34, 19, 35, "stone");

  // Room 2: Crystal Gallery (left side)
  g.fill(2, 25, 15, 33, "stone");

  // Corridor: Room 2 north, then east to Room 3
  g.fill(8, 21, 9, 24, "stone");
  g.fill(8, 20, 28, 21, "stone");

  // Room 3: Underground Lake (right side)
  g.fill(22, 12, 35, 20, "stone");
  g.fill(26, 14, 31, 17, "water");

  // Corridor: Room 3 north, then west to Room 4
  g.fill(24, 8, 25, 11, "stone");
  g.fill(14, 8, 25, 9, "stone");

  // Room 4: Ancient Chamber (center-top)
  g.fill(8, 1, 23, 7, "stone");

  place(g, [
    // Room 1 crystals
    [13, 39, "crystal"], [24, 39, "crystal"],
    [13, 44, "crystal"], [24, 44, "crystal"],

    // Room 2 crystals
    [3, 26, "crystal"], [14, 26, "crystal"],
    [3, 32, "crystal"], [14, 32, "crystal"],
    [7, 29, "crystal"], [11, 30, "crystal"],

    // Room 3 crystals (around the lake)
    [23, 13, "crystal"], [34, 13, "crystal"],
    [23, 19, "crystal"], [34, 19, "crystal"],

    // Room 4 crystals
    [9, 2, "crystal"], [22, 2, "crystal"],
    [9, 6, "crystal"], [22, 6, "crystal"],
    [15, 4, "crystal"], [16, 4, "crystal"],

    // Gate 1: corridor into Room 2
    [8, 33, "door"], [9, 33, "door"], [10, 34, "puzzle"],
    [10, 33, "crystal"], [11, 33, "crystal"], [12, 33, "crystal"],
    [13, 33, "crystal"], [14, 33, "crystal"], [15, 33, "crystal"],
    // Gate 2: corridor into Room 3
    [22, 20, "door"], [22, 21, "door"], [21, 20, "puzzle"],
    // Gate 3: corridor into Room 4
    [14, 7, "door"], [15, 7, "door"], [14, 8, "puzzle"],
    [16, 7, "crystal"], [17, 7, "crystal"], [18, 7, "crystal"],
    [19, 7, "crystal"], [20, 7, "crystal"], [21, 7, "crystal"],
    [22, 7, "crystal"], [23, 7, "crystal"],

    // South entry transitions
    [18, 47, "transition"], [19, 47, "transition"],
  ]);

  return g;
}

export function buildBossMap() {
  const g = new TileGrid(28, 22, "tree");

  // Arena floor
  g.fill(2, 2, 25, 19, "grass");
  // The creature's shell, rows 5-12
  g.fill(9, 5, 18, 12, "bossWall");
  // Path from the south entrance up to the shell
  g.fill(13, 13, 14, 19, "path");
  g.fill(13, 20, 14, 21, "path");
  // Seal the north wall so no gap shows before the creature falls
  g.fill(0, 0, 27, 1, "tree");

  place(g, [
    // Gate on the south side of the shell
    [13, 12, "door"], [14, 12, "door"],
    // Puzzle stone beside the path
    [12, 13, "puzzle"],
    // Rocks for dodging cover
    [5, 4, "tree"], [22, 4, "tree"],
    [4, 10, "tree"], [23, 10, "tree"],
    [6, 16, "tree"], [21, 16, "tree"],
    [4, 8, "tree"], [23, 8, "tree"],
  ]);

  return g;
}

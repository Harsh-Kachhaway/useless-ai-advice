import { Booth } from "./booth.js";
import { spendScore } from "./score.js";
import { GAME_WIDTH, GAME_HEIGHT } from "./config.js";

export const booths = [];

import {
  GRID_COLS,
  GRID_ROWS,
  CELL_WIDTH,
  CELL_HEIGHT,
  GRID_OFFSET_X,
  GRID_OFFSET_Y,
} from "./grid.js";

let usedCells = [];

function getFreeGridPosition() {
  let allCells = [];

  for (let i = 0; i < GRID_COLS; i++) {
    for (let j = 0; j < GRID_ROWS; j++) {
      allCells.push({ i, j });
    }
  }

  let freeCells = allCells.filter(
    (cell) => !usedCells.some((u) => u.i === cell.i && u.j === cell.j),
  );

  if (freeCells.length === 0) return null;

  let chosen = freeCells[Math.floor(Math.random() * freeCells.length)];

  usedCells.push(chosen);

  let x = GRID_OFFSET_X + chosen.i * CELL_WIDTH + CELL_WIDTH / 2 - 40;
  let y = GRID_OFFSET_Y + chosen.j * CELL_HEIGHT + CELL_HEIGHT / 2 - 30;

  return {
    x,
    y,
    i: chosen.i,
    j: chosen.j
};
}

export function createBooth(x, y) {
  booths.push(new Booth(x, y));
}

export function drawBooths(ctx) {
  booths.forEach((b) => b.draw(ctx));
}

export function updateBooths() {
  // later
}

export function checkOverload() {
  for (let b of booths) {
    if (b.isOverloaded()) {
      return true;
    }
  }
  return false;
}

export function buyBooth() {
  let cost = 50;

  if (spendScore(cost)) {
    spawnBooth();
  }
}

export function spawnBooth() {
  let pos = getFreeGridPosition();

  if (pos) {
    let b = new Booth(pos.x,pos.y);
b.gridI = pos.i;
b.gridJ = pos.j;
booths.push(b);
  }
}

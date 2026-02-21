import { GAME_WIDTH, GAME_HEIGHT } from "./config.js";
const TILE = 40;

// grid must match booth grid
const GRID_COLS = 5;
const GRID_ROWS = 4;

const OFFSET_X = 100;
const OFFSET_Y = 80;

export function drawBackground(ctx) {
  // ===== FLOOR =====
  for (let x = 0; x < GAME_WIDTH; x += TILE) {
    for (let y = 0; y < GAME_HEIGHT; y += TILE) {
      ctx.strokeStyle = "#ccc";
      ctx.strokeRect(x, y, TILE, TILE);
    }
  }

  // ===== WALLS =====
  ctx.lineWidth = 4;
  ctx.strokeStyle = "black";
ctx.strokeRect(0,0,GAME_WIDTH,GAME_HEIGHT);
  // ===== RED CARPET PATHS =====
  ctx.lineWidth = 2;
  ctx.fillStyle = "#cc0000";

  for (let i = 0; i < GRID_COLS; i++) {
    for (let j = 0; j < GRID_ROWS; j++) {
      let x = OFFSET_X + i * 120;
      let y = OFFSET_Y + j * 100;

      // horizontal carpet
      ctx.fillRect(x - 20, y + 30, 120, 10);

      // vertical carpet
      ctx.fillRect(x + 40, y - 20, 10, 100);
    }
  }
}

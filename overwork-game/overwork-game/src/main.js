import { GAME_WIDTH, GAME_HEIGHT } from "./config.js";
import { startLoop } from "./loop.js";
import { setupInput } from "./input.js";
import { createBooth } from "./boothManager.js";
import { buyBooth } from "./boothManager.js";
import { spawnBooth } from "./boothManager.js";
import "./style.css";


export const canvas = document.getElementById("gameCanvas");
export const ctx = canvas.getContext("2d");

canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;

setupInput(canvas);

// initial booth
spawnBooth();
startLoop();
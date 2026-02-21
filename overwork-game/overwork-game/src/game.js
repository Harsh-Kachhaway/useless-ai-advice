import { ctx, canvas } from "./main.js";
import { drawBooths, booths } from "./boothManager.js";
import { mouse } from "./input.js";
import { updateBoss, drawBoss } from "./bossManager.js";
import { checkOverload } from "./boothManager.js";
import { gameState } from "./gameState.js";
import { addScore } from "./score.js";
import { buyBooth } from "./boothManager.js";
import { keys } from "./input.js";
import { score } from "./score.js";
import { drawBackground } from "./background.js";
import { drawOffice } from "./officeRoom.js";

export function update() {
  if (!gameState.running) return;

  // clicking booths
  if (mouse.clicked) {
    booths.forEach((b) => {
      if (b.isClicked(mouse.x, mouse.y)) {
        if (b.work > 0) {
          b.reduceWork();
          addScore(5);
        }
      }
    });
    mouse.clicked = false;
  }
  if(keys["b"]){
    buyBooth();
    keys["b"] = false;
}

  updateBoss();

  // overload check
  if (checkOverload()) {
    gameState.running = false;
  }
}

export function render(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    drawOffice(ctx);

    drawBooths(ctx);
    drawBoss(ctx);

    ctx.font = "20px monospace";
    ctx.fillText("Score: "+score, 20,30);
    ctx.fillText("Press B to Buy Booth (50)",20,60);

    if(!gameState.running){
        ctx.font = "40px monospace";
        ctx.fillText("GAME OVER", 250,300);
    }
}

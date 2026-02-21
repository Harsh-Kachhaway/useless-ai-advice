import { Boss } from "./boss.js";

export const boss = new Boss();

export function updateBoss(){
    boss.update();
}

export function drawBoss(ctx){
    boss.draw(ctx);
}


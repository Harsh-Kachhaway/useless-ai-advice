import { update, render } from "./game.js";

export function startLoop(){
    function gameLoop(){
        update();
        render();
        requestAnimationFrame(gameLoop);
    }
    gameLoop();
}
export const mouse = {
    x:0,
    y:0,
    clicked:false
};

export function setupInput(canvas){

    canvas.addEventListener("mousedown", e=>{
        mouse.clicked = true;
        mouse.x = e.offsetX;
        mouse.y = e.offsetY;
    });

    canvas.addEventListener("mouseup", ()=>{
        mouse.clicked = false;
    });
}

export const keys = {};

window.addEventListener("keydown", e=>{
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", e=>{
    keys[e.key.toLowerCase()] = false;
});
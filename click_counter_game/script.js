const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let count = 0;
let charSize = 50;
let characters = [{ x: 0, y: 0, timer: 10, target: Math.floor(Math.random() * 10) + 5, clicks: 0 }];
let computers = [{ x: 0, y: 0 }];

function drawComputer(x, y) {
    ctx.fillStyle = "blue";
    ctx.fillRect(x, y, charSize, charSize);
}

function drawCharacter(x, y, timer, target) {
    ctx.fillStyle = "red";
    ctx.fillRect(x, y, charSize, charSize);
    ctx.fillStyle = "black";
    ctx.font = "16px Arial";
    ctx.fillText(`Time: ${timer}`, x, y - 10);
    ctx.fillText(`Target: ${target}`, x, y + charSize + 15);
}

function resizeCanvas() {
    let width = window.innerWidth;
    let height = (width * 4) / 5;
    if (height > window.innerHeight) {
        height = window.innerHeight;
        width = (height * 5) / 4;
    }
    canvas.width = width;
    canvas.height = height;
    updatePositions();
    draw();
}

function updatePositions() {
    let centerX = canvas.width / 2 - charSize / 2;
    let centerY = canvas.height / 2 - charSize / 2;

    for (let i = 0; i < characters.length; i++) {
        characters[i].x = centerX + (i * 100) - ((characters.length - 1) * 50);
        characters[i].y = centerY + 50;
        computers[i].x = centerX + (i * 100) - ((characters.length - 1) * 50);
        computers[i].y = centerY - 100;
    }
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < computers.length; i++) {
        drawComputer(computers[i].x, computers[i].y);
        drawCharacter(characters[i].x, characters[i].y, characters[i].timer, characters[i].target);
    }

    ctx.fillStyle = "black";
    ctx.font = "24px Arial";
    ctx.fillText("Score: " + count, 20, 40);
}

function updateTimers() {
    for (let i = 0; i < characters.length; i++) {
        if (characters[i].timer > 0) {
            characters[i].timer--;
        } else {
            document.getElementById("gameOverScreen").style.display = "block";
            return;
        }
    }
    draw();
}

function resetGame() {
    document.getElementById("gameOverScreen").style.display = "none";
    count = 0;
    characters = [{ x: 0, y: 0, timer: 10, target: Math.floor(Math.random() * 10) + 5, clicks: 0 }];
    computers = [{ x: 0, y: 0 }];
    updatePositions();
    draw();
}

setInterval(updateTimers, 1000);

canvas.addEventListener("click", function(event) {
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    let validClick = false;

    for (let i = 0; i < characters.length; i++) {
        let charX = characters[i].x;
        let charY = characters[i].y;

        if (clickX >= charX && clickX <= charX + charSize && clickY >= charY && clickY <= charY + charSize) {
            count++;
            characters[i].clicks++;
            validClick = true;

            if (characters[i].clicks >= characters[i].target) {
                characters[i].timer += Math.floor(Math.random() * 5) + 1; // Increase time randomly between 1 and 5 seconds
                characters[i].clicks = 0;
                characters[i].target = Math.floor(Math.random() * 10) + 5;
            }
        }
    }

    if (validClick && count % 100 === 0) {
        characters.push({ x: 0, y: 0, timer: 10, target: Math.floor(Math.random() * 10) + 5, clicks: 0 });
        computers.push({ x: 0, y: 0 });
        updatePositions();
    }
    draw();
});

draw();

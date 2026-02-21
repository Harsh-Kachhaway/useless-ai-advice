import { booths } from "./boothManager.js";
import { findPath } from "./path.js";
import { CELL_WIDTH, CELL_HEIGHT } from "./grid.js";

export class Boss {
  constructor() {
    this.x = 50;
    this.y = 50;

    this.size = 20;
    this.speed = 1;

    this.target = null;
    this.assignCooldown = 0;

    this.assignTimer = 120;
    this.assignInterval = 120;
    this.minInterval = 30;

    this.baseSpeed = 0.8;
    this.speed = this.baseSpeed;

    this.timeScale = 0;
    this.maxTimeScale = 1.5;

    this.boothScale = 0;

    this.targetPoint = null;

    this.path = [];
this.pathIndex = 0;
  }

 pickBooth(){

    let targetBooth = booths[
        Math.floor(Math.random()*booths.length)
    ];

    let start = {
        i: Math.floor(this.x / CELL_WIDTH),
        j: Math.floor(this.y / CELL_HEIGHT)
    };

    let end = {
        i: targetBooth.gridI,
        j: targetBooth.gridJ
    };

    this.path = findPath(start,end);
    this.pathIndex = 0;
    this.target = targetBooth;
}

  move(){

    if(this.path.length === 0) return;

    let node = this.path[this.pathIndex];

    let tx = node.i * CELL_WIDTH + CELL_WIDTH/2;
    let ty = node.j * CELL_HEIGHT + CELL_HEIGHT/2;

    let dx = tx - this.x;
    let dy = ty - this.y;

    let dist = Math.hypot(dx,dy);

    if(dist > 2){

        this.x += dx/dist * this.speed;
        this.y += dy/dist * this.speed;

    } else {

        this.pathIndex++;

        if(this.pathIndex >= this.path.length){

            if(this.assignTimer<=0){

                this.target.work += 1;
                this.assignTimer = this.assignInterval;
            }

            this.pickBooth();
        }
    }
}

  assignWork() {
    if (this.assignTimer <= 0) {
      // work based on boss speed
      let speedFactor = Math.floor(this.speed);

      // randomness so not predictable
      let randomBonus = Math.floor(Math.random() * 2);

      let workGiven = speedFactor + randomBonus;

      if (workGiven < 1) {
        workGiven = 1;
      }

      this.target.work += workGiven;

      this.assignInterval *= 0.98;

      if (this.assignInterval < this.minInterval) {
        this.assignInterval = this.minInterval;
      }

      this.assignTimer = this.assignInterval;
    }
  }
  avoidBooths(){

    booths.forEach(b=>{

        let cx = b.x + 40;
        let cy = b.y + 30;

        let dx = this.x - cx;
        let dy = this.y - cy;

        let dist = Math.hypot(dx,dy);

        if(dist < 40){

            this.x += dx/dist * 2;
            this.y += dy/dist * 2;
        }

    });
}

  update() {
    this.updateDifficulty();
    if (!this.target) {
      this.pickBooth();
    }

    if (this.assignTimer > 0) {
      this.assignTimer--;
    }
    this.avoidBooths();
    this.move();
  }

  draw(ctx) {
    ctx.strokeRect(this.x, this.y, this.size, this.size);
  }

  updateDifficulty() {
    // gradual time difficulty
    this.timeScale += 0.0005;
    if (this.timeScale > this.maxTimeScale) {
      this.timeScale = this.maxTimeScale;
    }

    // booth based difficulty
    this.boothScale = booths.length * 0.08;

    // final speed
    this.speed = this.baseSpeed + this.timeScale + this.boothScale;
  }
}

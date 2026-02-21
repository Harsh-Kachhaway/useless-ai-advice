export class Booth {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 80;
    this.height = 60;

    this.work = 0;
    this.capacity = 10;

    this.gridI = 0;
this.gridJ = 0;
  }

  isOverloaded() {
    return this.work > this.capacity;
  }

  addWork() {
    this.work++;
  }

  reduceWork() {
    if (this.work > 0) {
      this.work--;
    }
  }

  getWorkPoint(){

    return {
        x: this.x + 40,
        y: this.y + 60
    };
}

  draw(ctx) {
    const x = this.x;
    const y = this.y;

    ctx.lineWidth = 2;
    ctx.strokeStyle = "black";

    // ===== BACK CUBICLE WALL =====
    ctx.strokeRect(x, y, 80, 10);

    // ===== SIDE WALL =====
    ctx.strokeRect(x, y, 10, 60);

    // ===== TABLE =====
    ctx.strokeRect(x + 10, y + 10, 70, 35);

    // ===== MONITOR =====
    ctx.strokeRect(x + 30, y + 15, 20, 10);

    // monitor stand
    ctx.beginPath();
    ctx.moveTo(x + 40, y + 25);
    ctx.lineTo(x + 40, y + 30);
    ctx.stroke();

    // ===== KEYBOARD =====
    ctx.strokeRect(x + 30, y + 32, 20, 6);

    // ===== CPU =====
    ctx.strokeRect(x + 12, y + 15, 8, 20);

    // ===== PAPERS =====
    ctx.strokeRect(x + 55, y + 15, 10, 8);

    // ===== CHAIR =====
    ctx.strokeRect(x + 30, y + 45, 20, 12);

    // chair back
    ctx.beginPath();
    ctx.moveTo(x + 40, y + 45);
    ctx.lineTo(x + 40, y + 38);
    ctx.stroke();

    // ===== WORKLOAD TEXT =====
    ctx.font = "10px monospace";
    ctx.fillStyle = "black";
    ctx.fillText(this.work, x + 32, y + 58);
  }

  isClicked(mx, my) {
    return (
      mx > this.x &&
      mx < this.x + this.width &&
      my > this.y &&
      my < this.y + this.height
    );
  }
}

let fireworks = [];
let rainbowHue = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100);
  background(0);
}

function draw() {
  background(0, 0, 0, 25);

  for (let i = fireworks.length - 1; i >= 0; i--) {
    let p = fireworks[i];

    // Move it
    p.x = p.x + p.vx;
    p.y = p.y + p.vy;
    p.vy = p.vy + 0.05; // gravity
    p.vx = p.vx * 0.98;
    p.vy = p.vy * 0.98;
    p.life = p.life - 1.5;

    // Draw it
    fill(p.hue, 100, 100, p.life);
    noStroke();
    circle(p.x, p.y, p.size);

    // Remove it when faded
    if (p.life <= 0) {
      fireworks.splice(i, 1);
    }
  }

  rainbowHue = rainbowHue + 1;
  if (rainbowHue > 360) {
    rainbowHue = 0;
  }
}

function mousePressed() {
  for (let i = 0; i < 80; i++) {
    let angle = random(TWO_PI);
    let speed = random(2, 8);

    let newParticle = {
      x: mouseX,
      y: mouseY,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      size: random(4, 12),
      life: 100,
      hue: rainbowHue
    };

    fireworks.push(newParticle);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

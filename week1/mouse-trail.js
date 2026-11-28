let trail = [];
let rainbowHue = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100);
  background(0);
}

function draw() {
  background(0, 0, 0, 20);

  let trailDot = {
    x: mouseX,
    y: mouseY,
    size: 20
  };
  trail.push(trailDot);

  if (trail.length > 40) {
    trail.shift();
  }

  for (let i = 0; i < trail.length; i++) {
    let p = trail[i];
    let fadeAmount = map(i, 0, trail.length, 0, 100);
    fill(rainbowHue, 100, 100, fadeAmount);
    noStroke();
    circle(p.x, p.y, p.size);
  }

  rainbowHue = rainbowHue + 2;
  if (rainbowHue > 360) {
    rainbowHue = 0;
  }
}

function mousePressed() {
  trail = [];
  background(0);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

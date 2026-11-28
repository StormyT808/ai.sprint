let holeList = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(220); // light wall color so black holes pop
}

function draw() {
  background(220);

  // Draw every hole we've made so far
  for (let i = 0; i < holeList.length; i++) {
    let h = holeList[i];
    drawOneHole(h.x, h.y, h.cracks);
  }

  // Little instructions
  fill(80);
  noStroke();
  textSize(16);
  text("Click to shoot  •  Press C to clear the wall", 20, 30);
  text("Holes: " + holeList.length, 20, 55);
}

function mousePressed() {
  // Make 6-9 random cracks for this hole
  let newCracks = [];
  let numCracks = floor(random(6, 10));

  for (let i = 0; i < numCracks; i++) {
    let oneCrack = {
      angle: random(TWO_PI),
      len: random(12, 35)
    };
    newCracks.push(oneCrack);
  }

  let newHole = {
    x: mouseX,
    y: mouseY,
    cracks: newCracks
  };

  holeList.push(newHole);
}

function drawOneHole(x, y, cracks) {
  // Cracks first, behind the hole
  stroke(60);
  strokeWeight(1.5);
  for (let i = 0; i < cracks.length; i++) {
    let c = cracks[i];
    let endX = x + cos(c.angle) * c.len;
    let endY = y + sin(c.angle) * c.len;
    line(x, y, endX, endY);
  }

  // Outer ring - chipped paint
  noStroke();
  fill(140);
  circle(x, y, 22);

  // Inner dark hole
  fill(20);
  circle(x, y, 12);

  // Tiny highlight so it looks 3D
  fill(0);
  circle(x, y, 6);
}

function keyPressed() {
  if (key === 'c' || key === 'C') {
    holeList = [];
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(220);
}

let bugList = [];
let splatList = [];
let score = 0;
let timeLeft = 30;
let gameOver = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  // Start with 3 flies
  for (let i = 0; i < 3; i++) {
    spawnBug();
  }
  // Countdown timer - 1 second at a time
  setInterval(() => {
    if (!gameOver && timeLeft > 0) {
      timeLeft--;
      if (timeLeft <= 0) gameOver = true;
    }
  }, 1000);
}

function draw() {
  background(240, 235, 220); // kitchen wall color

  // Draw splats first (under everything)
  for (let i = 0; i < splatList.length; i++) {
    let s = splatList[i];
    // Dead bug - legs up, X eyes
    fill(80);
    noStroke();
    circle(s.x, s.y, 14);
    // Legs sticking up
    stroke(80);
    strokeWeight(1.5);
    line(s.x - 5, s.y - 5, s.x - 10, s.y - 12);
    line(s.x + 5, s.y - 5, s.x + 10, s.y - 12);
    line(s.x - 5, s.y + 5, s.x - 10, s.y + 12);
    line(s.x + 5, s.y + 5, s.x + 10, s.y + 12);
    // X eyes
    line(s.x - 4, s.y - 3, s.x - 1, s.y);
    line(s.x - 1, s.y - 3, s.x - 4, s.y);
    line(s.x + 1, s.y - 3, s.x + 4, s.y);
    line(s.x + 4, s.y - 3, s.x + 1, s.y);
    // Splat
    noStroke();
    fill(180, 40, 40, 120);
    circle(s.x, s.y, 30);
  }

  if (!gameOver) {
    // Move + draw live flies
    for (let i = 0; i < bugList.length; i++) {
      let b = bugList[i];
      // Random jittery fly movement
      b.x = b.x + b.vx + random(-2, 2);
      b.y = b.y + b.vy + random(-2, 2);

      // Bounce off walls
      if (b.x < 20 || b.x > width - 20) b.vx = b.vx * -1;
      if (b.y < 60 || b.y > height - 20) b.vy = b.vy * -1;

      // Wings flapping - size changes fast
      let wingSize = 10 + sin(frameCount * 0.8) * 4;

      // Wings
      fill(200, 220, 255, 150);
      noStroke();
      ellipse(b.x - 8, b.y - 5, wingSize, 8);
      ellipse(b.x + 8, b.y - 5, wingSize, 8);

      // Body
      fill(40);
      ellipse(b.x, b.y, 14, 10);
      // Head + eyes
      fill(200, 30, 30);
      circle(b.x + 7, b.y, 6);
    }

    // Draw the fly swatter at your mouse
    drawSwatter(mouseX, mouseY);

    // Score + timer
    fill(40);
    noStroke();
    textSize(20);
    text("Score: " + score, 20, 35);
    text("Time: " + timeLeft, 20, 60);
  } else {
    // Game over screen
    fill(40);
    textSize(48);
    textAlign(CENTER, CENTER);
    text("GAME OVER!", width / 2, height / 2 - 30);
    textSize(24);
    text("You squashed " + score + " flies!", width / 2, height / 2 + 20);
    text("Click to play again", width / 2, height / 2 + 60);
    textAlign(LEFT, TOP);
  }
}

function drawSwatter(x, y) {
  // Handle
  stroke(150, 80, 20);
  strokeWeight(6);
  line(x, y, x + 30, y + 30);
  // Swatter head - square mesh
  noStroke();
  fill(255, 100, 100, 180);
  rect(x - 30, y - 30, 45, 45, 5);
  stroke(255);
  strokeWeight(1);
  for (let i = 0; i < 4; i++) {
    line(x - 30 + i * 11, y - 30, x - 30 + i * 11, y + 15);
    line(x - 30, y - 30 + i * 11, x + 15, y - 30 + i * 11);
  }
}

function spawnBug() {
  let newBug = {
    x: random(50, width - 50),
    y: random(80, height - 50),
    vx: random(-2, 2),
    vy: random(-2, 2)
  };
  // Make sure it actually moves
  if (abs(newBug.vx) < 0.5) newBug.vx = 1;
  if (abs(newBug.vy) < 0.5) newBug.vy = 1;
  bugList.push(newBug);
}

function mousePressed() {
  if (gameOver) {
    // Restart
    bugList = [];
    splatList = [];
    score = 0;
    timeLeft = 30;
    gameOver = false;
    for (let i = 0; i < 3; i++) spawnBug();
    return;
  }

  // Check if we hit any fly - loop backwards
  for (let i = bugList.length - 1; i >= 0; i--) {
    let b = bugList[i];
    let d = dist(mouseX, mouseY, b.x, b.y);
    if (d < 30) {
      // SQUASHED!
      splatList.push({ x: b.x, y: b.y });
      bugList.splice(i, 1);
      score = score + 1;
      spawnBug(); // new one appears
      return; // only one per click
    }
  }

  // Missed - leave a little dent where you swatted
  splatList.push({ x: mouseX, y: mouseY });
  // Actually, let's NOT count a miss as a dead bug - remove that last one
  splatList.pop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

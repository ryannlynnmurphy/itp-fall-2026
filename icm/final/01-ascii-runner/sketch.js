const CELL = 16;
const START_Y = 15 * CELL;
const RUN_A = [" O ", "/|\\", "/ >"];
const RUN_B = [" O ", "/|\\", "< \\"];
const JUMP  = ["\\O/", " | ", "/ \\"];
const PLAYER_X = 100;

// player physics
const PLAYER_SIZE = 3 * CELL;
const GRAVITY = 0.5;
const JUMP_STRENGTH = -10;

let platforms;
let distance;
let scrollSpeed;
let playerY;
let velocityY;

function setup() {
  createCanvas(800, 400);
  textFont("monospace");
  textSize(CELL);
  textAlign(CENTER, CENTER);
  resetGame();
}

function draw() {
  background(0);
  fill(255);
  drawPlatforms();
  drawPlayer();

  if (isDead()) return;

  scrollWorld();
  applyGravity();
  landOnPlatform();
  spawnPlatforms();
}

function resetGame() {
  platforms = [{ x: 0, y: START_Y, cols: 30 }];
  distance = 0;
  scrollSpeed = 3;
  playerY = START_Y - PLAYER_SIZE;
  velocityY = 0;
}

function keyPressed(event) {
  if (event.code !== "Space") return;

  if (isDead()) {
    resetGame();
  } else if (isGrounded()) {
    velocityY = JUMP_STRENGTH;
  }
}

// player mechanics 

function playerFeet() {
  return playerY + PLAYER_SIZE;
}

function overlapsPlayer(p) {
  let left = PLAYER_X + 6;
  let right = PLAYER_X + PLAYER_SIZE - 6;
  return p.x < right && p.x + p.cols * CELL > left;
}

// where are the feet? is the player overlapping with platform? 
function isGrounded() {
  return platforms.find((p) => overlapsPlayer(p) && playerFeet() === p.y);
}

function hitsPlatformSide() {
  return platforms.some((p) => overlapsPlayer(p) && playerFeet() > p.y + 6);
}

function isDead() {
  return playerY > height || hitsPlatformSide();
}

function scrollWorld() {
  for (let p of platforms) {
    p.x -= scrollSpeed;
  }
  //get rid of the old platforms 
  platforms = platforms.filter((p) => p.x + p.cols * CELL > 0);
  distance += scrollSpeed;
}

//gravity, is working against meeee
function applyGravity() {
  velocityY += GRAVITY;
  playerY += velocityY;
}

// detect when the player's feet cross a platform from above.
function landOnPlatform() {
  let feetBefore = playerFeet() - velocityY;

  for (let i = 0; i < platforms.length; i++) {
    let p = platforms[i];
    p.x -= scrollSpeed;
    let crossedTop = feetBefore <= p.y && playerFeet() >= p.y;

    // only land while descending, not when jumping through a platform.
    if (velocityY >= 0 && overlapsPlayer(p) && crossedTop) {
      playerY = p.y - PLAYER_SIZE;
      velocityY = 0;
    }
  }
}

// keep platforms generated ahead of the player.
function spawnPlatforms() {
  let last = platforms[platforms.length - 1];

  while (last.x + last.cols * CELL < width + 200) {
    last = createPlatform(last);
  }
}

// generate a platform with a random gap, height, and width.
function createPlatform(last) {
  let gap = floor(random(3, 6)) * CELL;
  let rise = floor(random(-2, 3)) * CELL;

  let next = {
    x: last.x + last.cols * CELL + gap,
    y: constrain(last.y + rise, 10 * CELL, 20 * CELL),
    cols: floor(random(6, 16)),
  };

  platforms.push(next);
  return next;
}


// draw a character centered inside its grid cell.
function drawChar(ch, x, y) {
  text(ch, x + CELL / 2, y + CELL / 2);
}

// draw platforms down to the bottom of the screen.
function drawPlatforms() {
  for (let p of platforms) {
    for (let y = p.y; y < height; y += CELL) {
      for (let col = 0; col < p.cols; col++) {
        drawChar("=", p.x + col * CELL, y);
      }
    }
  }
}

// draw ASCII art cell by cell to keep spacing consistent

function drawSprite(lines, x, y) {
  for (let row = 0; row < lines.length; row++) {
    for (let col = 0; col < lines[row].length; col++) {
      if (lines[row][col] !== " ") {
        drawChar(lines[row][col], x + col * CELL, y + row * CELL);
      }
    }
  }
}

// switch between running poses and the airborne pose.
function getPlayerPose() {
  if (!isGrounded()) return JUMP;
  return floor(frameCount / 6) % 2 === 0 ? RUN_A : RUN_B;
}

function drawPlayer() {
  drawSprite(getPlayerPose(), PLAYER_X, playerY);
}

// i used Claude to help with physics and player mechanics

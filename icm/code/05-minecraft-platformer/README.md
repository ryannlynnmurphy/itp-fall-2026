# Minecraft-inspired platformer (beginnings)

Introduction to Computational Media (ICM), 2026-10-19

Code: [`sketch.js`](./sketch.js)

This week I made the begins of a platformer on p5.js that is heavily inspired by minecraft.

Here is the code.

```js
let grassY = 250;
let grassHeight = 30;

let dirtY = 280;
let dirtHeight = 60;

let stoneY = 340;
let stoneHeight = 60;

let trunkX = 450;
let trunkY = 190;
let trunkWidth = 30;
let trunkHeight = 60;

let leavesX = 420;
let leavesY = 120;
let leavesWidth = 90;
let leavesHeight = 70;

let sunX = 150;
let sunY = 100;
let sunWidth = 90;
let sunHeight = 90;

let playerX = 100
let playerY = 190
let playerWidth = 30
let playerHeight = 60;
let playerSpeed = 4;

let groundY = 250;
let velocityY = 0;
let gravity = 0.5;
let jumpStrength = -10;
let onGround = true;
let movingRight = false;
let movingLeft = false; 

function setup() {
  createCanvas(800, 400);
  noStroke();
}

function draw() {
  background(120, 160, 255);
  drawWorld ();
  drawPlayer();
  movePlayer();
  applyGravity();
}

function drawWorld (){
  drawGrass();
  drawDirt();
  drawStone();
  drawTree();
  drawSun();
}

function drawGrass (){
  fill(190, 255, 120);
  rect(0, grassY, width, grassHeight);
}

function drawDirt (){
  fill(160, 130, 120);
  rect(0, dirtY, width, dirtHeight);
}

function drawStone (){
  fill(160, 160, 160);
  rect(0, stoneY, width, stoneHeight);
}

function drawTree (){
  fill(160, 130, 100);
  rect(trunkX, trunkY, trunkWidth, trunkHeight);

  fill(50, 250, 50);
  rect(leavesX, leavesY, leavesWidth, leavesHeight);
}

function drawSun(){
  fill(255, 223, 34);
  ellipse(sunX, sunY, sunWidth, sunHeight)
}

function drawPlayer(){
  //player body
  fill(70, 90, 255);
  rect(playerX, playerY, playerWidth, playerHeight);
  //hair
  fill(0);
  rect(playerX, playerY - 15, playerWidth, playerHeight / 3);
  //face
  fill(180, 120, 120);
  rect(playerX, playerY - 0, playerWidth, playerHeight /3);
  //shoes
  fill(0);
  rect(playerX, playerY + 53, playerWidth, playerHeight /9);
  //left eye
  fill(0);
  rect(playerX + 3, playerY + 3, playerWidth / 4, playerHeight /9);
  //right eye
  fill(0);
  rect(playerX + 18, playerY + 3, playerWidth / 4, playerHeight /9);
  //buttons
  fill(0);
  rect(playerX + 11, playerY + 40, playerWidth / 4, playerHeight / 9);
  rect(playerX + 11, playerY + 30, playerWidth / 4, playerHeight / 9);
}

function movePlayer() {

  // when the player is moving left the player speed is decreasing the player's x value by the speed value (4)
  
  if (movingLeft) {
    playerX = playerX - playerSpeed;
  }

  // when the player is moving right the player speed is increasing the player's x value by the speed value (4)
  
  if (movingRight) {
    playerX = playerX + playerSpeed;
  }
}

function applyGravity() {
  
  // this keeps the character on the ground 
  velocityY = velocityY + gravity;
  playerY = playerY + velocityY;

  //this keeps the character from falling through the dirt
  if (playerY >= groundY - playerHeight) {
    playerY = groundY - playerHeight;
    velocityY = 0;
    onGround = true;
  }
}

function jumpPlayer() {
  if (onGround) {
    velocityY = jumpStrength;
    onGround = false;
  }
}

// these are the controls
function keyPressed(event) {
  if (event.code === "KeyA") {
    movingLeft = true;
  }

  if (event.code === "KeyD") {
    movingRight = true;
  }

  if (event.code === "Space") {
    jumpPlayer();
  }
}

function keyReleased(event) {
  if (event.code === "KeyA") {
    movingLeft = false;
  }

  if (event.code === "KeyD") {
    movingRight = false;
  }
}
```

The one thing that I needed to google was the specific functions of the controls and I’m not quite sure I really understand what the velocity metric is doing. I’m pretty sure it tracks where the jump is in the air, how far it is from the ground.

Overall functions were a beautiful way for me to express myself and organize my code.

## Notes

- A / D move, Space jumps.
- `velocityY` is vertical speed in pixels per frame. Negative is up, and gravity adds 0.5 each frame.
- This became the base for the Nov 2 tree project.

# Minecraft-inspired platformer (beginnings)

| | |
|---|---|
| **Course** | Introduction to Computational Media (ICM) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-10-19 |
| **Original post** | i made a fun sketch / beginnings of a game: i love platformers. (Substack, Oct 19, 2026) |

## Summary

The start of a side-scrolling platformer in p5.js, heavily inspired by Minecraft: a layered world (grass, dirt, stone), a tree, a sun, and a blocky player you can move and jump. This is the project that was later reused for the [Nov 2 tree-building assignment](../06-arrays-objects-build-a-tree).

- **Code:** [`sketch.js`](./sketch.js)

## How to run

Paste `sketch.js` into https://editor.p5js.org/ and press play. **A / D** move left and right; **Space** jumps.

## How it works

| Part | Behavior |
|------|----------|
| World | `drawWorld()` calls `drawGrass`, `drawDirt`, `drawStone`, `drawTree`, `drawSun`, each its own function drawing rectangles or an ellipse from positional variables. |
| Player | `drawPlayer()` builds the character from rectangles (body, hair, face, shoes, eyes, buttons) offset from `playerX`, `playerY`. |
| Horizontal movement | `keyPressed` / `keyReleased` set `movingLeft` / `movingRight`; `movePlayer()` shifts `playerX` by `playerSpeed` (4) per frame while a flag is on. |
| Jump | Pressing Space calls `jumpPlayer()`, which, only if `onGround`, sets `velocityY = jumpStrength` (-10). |
| Gravity | Every frame `applyGravity()` adds `gravity` (0.5) to `velocityY`, moves `playerY` by `velocityY`, and stops the player at `groundY - playerHeight`, resetting velocity and `onGround`. |

### About `velocityY` (a question from the post)

The post says it is not clear what the velocity value does and guesses it tracks how far the player is from the ground. It is actually the player's **vertical speed in pixels per frame**, not a distance:

- Negative means moving **up** (y grows downward in p5), so `jumpStrength = -10` launches the player upward at 10 px per frame.
- Each frame gravity adds 0.5, so the upward speed shrinks, reaches zero at the top of the jump, then turns positive and the player falls faster.
- The position then changes by that speed (`playerY = playerY + velocityY`), and landing sets the speed back to 0.

## Process

The only thing that needed Googling was the keyboard control functions. The post's takeaway: functions were "a beautiful way to express myself and organize my code."

## Notes

Here the jump only fires on Space. In the later Nov 2 version `jumpPlayer()` was also called from `draw()`, which caused the constant jumping bug.

---

## Original post (verbatim)

> Text and code below are reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

**i made a fun sketch / beginnings of a game**
*i love platformers.*

ryann, Oct 19, 2026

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

# Build a tree: objects, arrays, loops and functions

| | |
|---|---|
| **Course** | Introduction to Computational Media (ICM) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-11-02 |
| **Original post** | arrays & objects & midterms & pixels: turning over a new leaf (Substack, Nov 2, 2026) |

## Summary

Resubmission of the arrays assignment (the original was missed because of medical issues). It reuses the character and world from a 2D side-scroller in progress and repurposes them into a small interactive piece where **each mouse click places the next block of a tree**. The assignment goals were to use objects, arrays, loops, and functions.

- **Code:** [`sketch.js`](./sketch.js)

## How to run

1. Open https://editor.p5js.org/, new sketch, paste in `sketch.js`, press play.
2. **Click** to add the next tree block (leaves first, then the trunk).
3. **A / D** move the character left and right. **Space** jumps.

## How it works

| Concept | Where it is used |
|---------|------------------|
| **Objects** | `grass`, `dirt`, `stone`, `sun` are objects with `x, y, w, h, color`. |
| **Array of objects** | `tree` holds 8 block objects: 6 leaf squares (green) and 2 trunk blocks (brown). |
| **Loop** | `drawTree()` uses a `for` loop from `0` to `placedBlocks` and draws `tree[i]` each frame. |
| **State counter** | `placedBlocks` starts at 0. `mousePressed()` increments it up to `tree.length`, which reveals one more block per click. |
| **Functions** | `drawWorld`, `drawTree`, `drawPlayer`, `movePlayer`, `applyGravity`, `jumpPlayer`, plus the p5 handlers `keyPressed`, `keyReleased`, `mousePressed`. |
| **Physics** | `velocityY` increases by `gravity` (0.5) each frame; landing at `groundY - playerHeight` zeroes velocity and sets `onGround`. |
| **Input** | `keyPressed` / `keyReleased` set `movingLeft` / `movingRight` flags; `movePlayer` moves by `playerSpeed` (4). |

## Known bug: the character will not stop jumping

This is the open problem from the post, and the cause is visible in the code: **`draw()` calls `jumpPlayer()` on every frame**. `jumpPlayer()` launches a jump whenever `onGround` is true, and `applyGravity()` sets `onGround = true` on landing, so the character re-jumps the instant it lands.

The likely fix is to delete the `jumpPlayer();` line from `draw()`. The Space key already calls `jumpPlayer()` from `keyPressed`, so jumping would then happen only on demand. The code in this repo is left exactly as submitted.

## Next steps (from the post)

- Fix the jumping bug.
- Place tree blocks where the user clicks, instead of at fixed positions.
- Draw the player with arrays and objects.

## What was learned

Drawing with `for` loops: the previous sketch did not use loops for drawing.

---

## Original post (verbatim)

> Text and code below are reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

**arrays & objects & midterms & pixels**
*turning over a new leaf*

ryann, Nov 02, 2026

Last week I was having some medical issues, so I couldn’t turn in my arrays project.

This was my updated project. It took the elements of the 2D side scroller game that I was making and repurposed them to:

A.) Utilize objects, arrays, loops, and functions.

B.) Make an interactive experience where the user builds a tree.

The one problem I have is that I cannot get the character to stop jumping, and I don’t know what I’m doing wrong.

```js
let grass = { x: 0, y: 250, w: 800, h: 30, color: [190, 255, 120] };

let dirt = { x: 0, y: 280, w: 800, h: 60, color: [160, 130, 120] };

let stone = { x: 0, y: 340, w: 800, h: 60, color: [160, 160, 160] };

let sun = { x: 150, y: 100, w: 90, h: 90,color: [255, 223, 34] };

let tree = [
  // leaves
  { x: 420, y: 120, w: 30, h: 35, color: [50, 250, 50] },
  { x: 450, y: 120, w: 30, h: 35, color: [50, 250, 50] },
  { x: 480, y: 120, w: 30, h: 35, color: [50, 250, 50] },
  { x: 420, y: 155, w: 30, h: 35, color: [50, 250, 50] },
  { x: 450, y: 155, w: 30, h: 35, color: [50, 250, 50] },
  { x: 480, y: 155, w: 30, h: 35, color: [50, 250, 50] },
  //
  { x: 450, y: 190, w: 30, h: 30, color: [160, 130, 100] },
  { x: 450, y: 220, w: 30, h: 30, color: [160, 130, 100] },
];

let placedBlocks = 0;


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
  drawWorld();
  drawTree();
  drawPlayer();
  movePlayer();
  jumpPlayer();
  applyGravity();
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

// these are the keyboard controls
  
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

function drawWorld(){
  fill(grass.color)
  rect(grass.x, grass.y, grass.w, grass.h);
  fill(dirt.color)
  rect(dirt.x, dirt.y, dirt.w, dirt.h);
  fill(stone.color)
  rect(stone.x, stone.y, stone.w, stone.h);
  fill(sun.color);
  ellipse(sun.x, sun.y, sun.w, sun.h);
}

// draws the tree using a for loop and the list tree calling it through the variable treeBlocks when the mouse is pressed

function mousePressed() {
  if (placedBlocks < tree.length){
    placedBlocks = placedBlocks + 1;
  }
}

function drawTree(){
  for (let i = 0; i < placedBlocks; i++) {
    let treeBlocks = tree[i];
    fill(treeBlocks.color);
    rect(treeBlocks.x, treeBlocks.y, treeBlocks.w, treeBlocks.h);
  }
}
```

This project taught me a lot about drawing with for loops, as the last sketch did not use loops for drawing. If I had more time I would go back and fix that bug, make the objects draw depending on where I clicked vs. in deterministic positions, and draw the player with arrays and objects.

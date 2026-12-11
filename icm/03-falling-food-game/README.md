# Falling-food catch game (paired project)

| | |
|---|---|
| **Course** | Introduction to Computational Media (ICM) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-10-05 |
| **Original post** | [making fun games](https://ryannlynn.substack.com/p/making-fun-games) |

## Summary

Paired ICM project (with Kira): a catch game where random food images fall from the top of the canvas and the player moves a bowl with the mouse to catch them. The brief called for interactive elements and a slider.

- **Live sketch:** https://editor.p5js.org/ryannlynnmurphy/sketches/J5VaNUr7-
- **Code:** [`sketch.js`](./sketch.js)
- **Assets:** [`assets/`](./assets) (food images). `bowl.png` is **not** in this repo yet, see below.

## How to run

1. Open the live sketch link, **or**
2. In the p5.js web editor, paste `sketch.js` and upload `assets/*.png` plus a `bowl.png` (the sketch loads these by filename with `await loadImage(...)`, which needs p5.js 2.x).

## How it works

| Part | Behavior |
|------|----------|
| `setup()` (async) | Creates a 400×400 canvas, sets `imageMode(CENTER)`, loads the bowl and the 12 food images, then calls `resetFood()` and sets `ready = true`. |
| `resetFood()` | Picks a random food image and a random X position, and starts it just above the top of the canvas. |
| `draw()` | Shows "Loading food..." until the images are ready. Then draws the food and the bowl, moves the food down by `foodSpeed` each frame, and sets the bowl's X to `mouseX`. |
| Catch check | If the food's position overlaps the bowl's box, `score` increases and a new food drops. |
| Miss check | If `foodY > height`, a new food drops (no penalty). |
| Scoreboard | `Score: N` in the top-left. |

### Key variables

`foodX`, `foodY`, `foodSize` (50), `foodSpeed` (3), `plateX`, `plateY` (350), `plateWidth` (141), `plateHeight` (123), `score`.

## Process

- Worked in a pair; ideas and code shared through text and email, merged on Monday before class.
- Commenting out and labelling each section of code was the most useful way to understand what each part was doing.
- The game logic was the easier part; getting images loading and displayed on the front end was the harder part. Google was consulted for a little help.

## Known limitations (observations on the code as posted)

- The brief mentioned a **slider**; the posted code has no slider.
- The catch check compares against `plateX ± plateWidth` (a wider window than the bowl image), so catches can register slightly outside the bowl's drawn edges.
- The score never ends the game or speeds up.
- Two `fill()` calls before `image()` have no effect on images.

## Media

- `images/` has the photo from the post ("rocks for my grid").
- `assets/` has the 12 food cut-outs used by the sketch.

---

## Original post (verbatim)

> Text, code and images below are reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

This week we worked in pairs to make a code that has interactive elemetns and a slider. We were put into pairs. Kira and I had a fun time working together. We mostly shared ideas and code through text and email and on Monday before class we settled the score. What I found to most helpful was using the comment out function to label each of the sections of code to really breakdown what was going on. I also had a fun time playing with loading and adding images to p5.js! 

```
//food images variables
let foodImages = [];
let food;
let ready = false;
let bowlImage;

// food size variables
let foodX = 200;
let foodY = 0;
let foodSize = 50;
let foodSpeed = 3;

// plate size variables

let plateX = 200;
let plateY = 350;
let plateWidth = 141;
let plateHeight = 123;

//score board variable
let score = 0;

//setup function

async function setup() {
  createCanvas(400, 400);
  imageMode(CENTER);
  foodX = random(20, 380);

  bowlImage = await loadImage("bowl.png");

  foodImages = [
    await loadImage("01_popsicle.png"),
    await loadImage("02_burger.png"),
    await loadImage("03_toast.png"),
    await loadImage("04_strawberry_pancakes.png"),
    await loadImage("05_bubble_tea.png"),
    await loadImage("06_pizza.png"),
    await loadImage("07_ice_cream_cone.png"),
    await loadImage("08_cupcake.png"),
    await loadImage("09_cocoa_mug.png"),
    await loadImage("10_sandwich.png"),
    await loadImage("12_french_fries.png"),
    await loadImage("13_taco.png"),
  ];
  
  resetFood();
  ready = true;
}

//new food and starting position

function resetFood() {
  food = random(foodImages);
  foodX = random(foodSize / 2, width - foodSize / 2);
  foodY = -foodSize / 2;
}

//draw function

function draw() {
  // draw background 
  background(255, 180, 190);

  // Wait until the images have loaded
  if (!ready) {
    noStroke();
    fill(0);
    textSize(20);
    text("Loading food...", 20, 30);
    return;
  }
  
  //draw food
  fill(255, 150, 100);
  noStroke();
  image (food, foodX, foodY, foodSize, foodSize);

  //draw plate
  fill(100, 150, 255);
  image(bowlImage, plateX - plateWidth / 2, plateY, plateWidth, plateHeight);
  

  //food falls
  foodY = foodY + foodSpeed;
  
  //mouse follows the plate
  plateX = mouseX;

  if (
    (foodY > plateY - foodSize) &&
    (foodY < plateY + plateHeight) &&
    (foodX > plateX - plateWidth) &&
    (foodX < plateX + plateWidth)
  ) {
    score++;
    resetFood();
  }

  if (foodY > height) {
      resetFood();
  }

  //scoreboard
  noStroke();
  fill(0);
  textSize(20);
  text("Score: " + score, 20, 30);

}
```

The base of the game was easier to execute but finishing the front end with the images was a bit of a challenge. Together we figured it out we did ask Google for a bit of help but overall the experience was all us! 

here is the[ sketch](https://editor.p5js.org/ryannlynnmurphy/sketches/J5VaNUr7-)! 

Enjoy this picture of rocks for my grid! 

![](./images/6de4b66e-bf3d-45fd-9760-a045835f38e7_5712x4284.jpg)

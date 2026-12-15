# Falling-food catch game (paired project)

Introduction to Computational Media (ICM), 2026-10-05

Code: [`sketch.js`](./sketch.js)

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

## Notes

- Live sketch: https://editor.p5js.org/ryannlynnmurphy/sketches/J5VaNUr7-
- Food images are in `assets/`; `bowl.png` isn't in the repo yet.
- Known: no slider in the posted code, and the catch window is a little wider than the bowl.

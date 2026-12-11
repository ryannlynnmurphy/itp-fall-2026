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

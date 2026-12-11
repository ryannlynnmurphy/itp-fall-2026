let rainbow;
let circleSize;
let magicNumber = 255;
let colorChanger;

function setup() {
  
  //make the canvas
  createCanvas(400, 400);
  
  //make the background a random color
  background(color(random(250), random(250), random(250)));
  
  //the circles start small, okay?
  circleSize = 1;
  
  
}

function draw() {
  noStroke();

  // we're gonna draw circles! 
  for (let i = 0; i <= magicNumber; i++){
    
    //draw each with a 5 pixel offset
    let offset = i * 5;

    // we're gonna make random rgb values with the magic number (255) 
    // take a random number from 0 to 255 (i from the loop)
    //put it to the power of 3, 6, or 9 
    //then add a random number from 0-255 
    //then divide that by 256 
    //take the remainder 
    //and that's the actual rgb value 

    let r = (i ** 3 + colorChanger) % 256;

    let g = (i ** 6 + colorChanger) % 256;

    let b = (i ** 9 + colorChanger) % 256;

    //fill it with the random values we just made
    fill(r, g, b);

    // okay draw them
    circle(mouseX + offset, mouseY + offset, circleSize + offset);
  }

}

function mousePressed(){

  //clear the background and make it a random color
  
    background(color(random(255), random(255), random(255)));

  //when the mouse is pressed the color changer variable picks a random number from 0 to 255 to change the rgb value 
  
    colorChanger = random(255);
  
}

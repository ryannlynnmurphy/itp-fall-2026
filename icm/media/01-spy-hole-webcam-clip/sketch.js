let webcam;
let visible = false;
let holeX = 360;
let holeY = 360;
let holeSize = 500;

function setup(){
  // start collecting webcam data
  createCanvas(1280, 720);

  webcam = createCapture(VIDEO);

  webcam.size(1280, 720);

  webcam.hide();
  
}

function draw(){

  // the main background 
  
  background(0);

  // smoothly make the hole bigger 

  if(visible){
    holeSize = lerp(holeSize, 100, 0.1);

    //save the current Canvas
    
    push();

    // the clip function i did find with google (after a while) 
    // basically it creates a mask at a specific location by drawing a shape 
    // this draws a circle of the webcam footage when the mouse is clicked 
    
    clip(drawHole);
    image(webcam, 0, 0, width, height);
    
    // restore the Canvas
    
    pop();
  }
  
}

function drawHole(){

  // this is simple function that draws the hole
  noStroke();
  circle(holeX, holeY, holeSize);
}

function mousePressed(){

  // if the mouse is pressed the hole is drawn

  visible = !visible

  if(visible){

    // this creates the value to draw the hole that the specific mouseX, mouseY in the draw function
    
    holeX = mouseX;
    holeY = mouseY;
    holeSize = 500;
    
  }

}

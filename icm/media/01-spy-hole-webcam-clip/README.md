# Spy hole: webcam revealed through a clipped circle

Introduction to Computational Media (ICM), 2026-11-16

Code: [`sketch.js`](./sketch.js)

This week we messed around with loading and manipulating videos and images in p5.js. I made two projects over the last two weeks that are relatively simple but bring me a lot of joy. The first is an iteration on something we made in class which I will not bore you with, but it is my favorite thing I’ve made in p5.js like I literally made it my phone background.

The second thing I made is was in the spirit of the current fascination with spies in the tech industry. I wanted to create something that reminded me of the gun barrel sequence in James Bond movies.

Shaken and Stirred: Designing 007 Title Sequences - Network9

I came up with a interactive artwork that draws a gun barrel where ever you click revealing the webcam (seemingly behind it but not really in the code). The seemingly behind it part took me forever because for a while I was set on the webcam layer actually being behind the background.

At first I drew a rectangle on top of the webcam that you could drag around.

Then I tried using for loops of rectangles to create a mask which was not a good idea and really did not work. I looked up how to create a mask. I tried the mask tool, but it also was not working. Just when all hope was lost, I found the clip function which was actually pretty simple to use.

I present to you spy hole.

```js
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
```


## Media

![Gun-barrel still used as inspiration](./images/41487b1c-9eb9-4dda-af72-93251cf1591f_537x388.webp)

## Notes

- Click the canvas to open the hole, click again to close it. Allow camera access.
- The webcam is drawn on top of the black background and masked with `clip()`, so it looks like it's behind it.
- `lerp` shrinks the hole from 500 to 100 rather than growing it.

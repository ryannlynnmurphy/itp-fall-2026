# Spy hole: webcam revealed through a clipped circle

| | |
|---|---|
| **Course** | Introduction to Computational Media (ICM) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-11-16 |
| **Original post** | becoming a manipulator: messing around with videos and images in p5.js (Substack, Nov 16, 2026) |

## Summary

Unit on loading and manipulating video and images in p5.js. Two small projects came out of it. The documented one is **spy hole**: an interactive piece inspired by the James Bond gun-barrel title sequence. Click anywhere on the black canvas and a circle opens at that point, revealing the live webcam feed. Click again to close it.

- **Code:** [`sketch.js`](./sketch.js)

The other project (an iteration on an in-class exercise, used as a phone background) is not documented here; the original post does not include its code or a link.

## How to run

1. Open https://editor.p5js.org/, new sketch, paste in `sketch.js`.
2. Press play and **allow camera access** when the browser asks.
3. Click the canvas to open the spy hole at the cursor. Click again to close it.

## How it works

| Part | Behavior |
|------|----------|
| `setup()` | Creates a 1280×720 canvas, starts `createCapture(VIDEO)` at 1280×720, and hides the default video element so the feed is only drawn through the canvas. |
| `draw()` | Paints a black background every frame. If `visible` is true, it eases `holeSize` toward 100 with `lerp(holeSize, 100, 0.1)` (the hole shrinks from 500 down to 100, like the barrel closing in). |
| Clip step | Inside `push()` / `pop()`, `clip(drawHole)` restricts drawing to the circle, then `image(webcam, 0, 0, width, height)` draws the full webcam frame, so only the part inside the circle shows. `pop()` removes the clip for the next frame. |
| `drawHole()` | Draws the circle at `holeX, holeY` with diameter `holeSize`. This is the mask shape. |
| `mousePressed()` | Toggles `visible`. When turning on, it records the click position in `holeX, holeY` and resets `holeSize` to 500. |

The webcam appears to be *behind* the black background, but in the code it is drawn **on top** and masked. This is the key trick of the piece.

## Process and what did not work

| Attempt | Result |
|---------|--------|
| Put the webcam layer actually behind the background | Abandoned; this was the original goal and cost the most time. |
| Draw a draggable rectangle over the webcam | First version; worked but was not the effect wanted. |
| Build a mask from `for` loops of rectangles | "Did not work." |
| p5's mask tool | "Also not working." |
| `clip()` | Worked, and was simple to use. |

## Observations on the code as posted

- Clicking a second time hides the hole; there is no fade-out, it just disappears.
- Despite the post's comment "smoothly make the hole bigger", `lerp` here moves the size from 500 **down** to 100, so the hole shrinks onto the click point.
- `holeX` / `holeY` start at 360 but are always overwritten on the first click.

## Media

Inspiration: a still from the James Bond gun-barrel title sequence (from a Network9 article).

![Gun-barrel still used as inspiration](./images/41487b1c-9eb9-4dda-af72-93251cf1591f_537x388.webp)

---

## Original post (verbatim)

> Text and code below are reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

**becoming a manipulator**
*messing around with videos and images in p5.js*

ryann, Nov 16, 2026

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

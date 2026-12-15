# Cone brush, redone with for loops

Introduction to Computational Media (ICM), 2026-10-14

Code: [`sketch.js`](./sketch.js)

This week I remade one of my prior projects. Last week we learned about for loops and the age of old tenant of programmers never repeat themselves. I remembered that one assignment where I repeated myself a lot and this is what I came up with. Link to my homework.

It’s basically the big cone project that I had made before but this time I made it with loops instead of 1000 variables.

```js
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
```

This one problem is that p5.js get’s tired of calling this loop function. Like this code isn’t stable for some reason and it’ll crash. The console says it’s because the loop happens indefinitely. I thought that’s what loops do. But it works for my homework.

I only decided to redo this project after I accidentally deleted my homework that I had been working on throughout the week. Or I guess I just didn’t save it. I was using code that I wrote last class so I forgot how it worked and I couldn’t get it to work again. So I decided to make this! It was definitely a worthwhile learning experience considering my PComp midterm also has for loops.

## Notes

- Move the mouse to paint, click to reset and re-roll the colors.
- The canvas is never cleared, so circles pile up into a trail. 256 big circles a frame is heavy, which is likely why p5 struggles.
- `colorChanger` is undefined until the first click.

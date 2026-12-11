# Cone brush, redone with for loops

| | |
|---|---|
| **Course** | Introduction to Computational Media (ICM) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-10-14 |
| **Original post** | i accidentally deleted my homework this week: i redid it (Substack, Oct 14, 2026) |

## Summary

After accidentally losing the week's homework (it was never saved), the earlier "big cone" sketch was rebuilt using a **`for` loop** instead of ~1000 separate variables, following the week's lesson on loops and "never repeat yourself." Moving the mouse drags a diagonal trail of overlapping, randomly colored circles; clicking clears the canvas to a new random color and changes the color scheme.

- **Code:** [`sketch.js`](./sketch.js)

## How to run

Paste `sketch.js` into https://editor.p5js.org/ and press play. Move the mouse to paint; click to reset the background and re-roll the colors.

## How it works

| Part | Behavior |
|------|----------|
| `setup()` | 400×400 canvas, random background color, `circleSize = 1`. |
| `draw()` loop | `for i = 0 to 255` (`magicNumber`). Each pass draws one circle at `(mouseX + offset, mouseY + offset)` where `offset = i * 5`, with diameter `circleSize + offset`, so the circles grow larger and further out along a diagonal. |
| Color | For each `i`: `r = (i**3 + colorChanger) % 256`, `g = (i**6 + colorChanger) % 256`, `b = (i**9 + colorChanger) % 256`. Raising `i` to different powers and taking the remainder mod 256 gives a repeatable but chaotic-looking palette; `colorChanger` shifts the whole palette. |
| `mousePressed()` | Repaints the background a new random color and picks a new `colorChanger` (0 to 255). |

The canvas is never cleared inside `draw()`, so circles accumulate and the mouse leaves a painted trail.

## Known issues

- **Crashing / console warning about an endless loop.** The post reports that p5.js "gets tired" and the sketch is unstable. The sketch draws 256 large circles per frame with no clearing, which is a heavy workload, and the web editor's loop protection can complain about long-running loops. Reducing `magicNumber` or the circle count is the first thing to try. This has not been verified here.
- **`colorChanger` starts undefined.** It is declared but only assigned on the first click, so colors are undefined until then. Initialising it, e.g. `let colorChanger = 0;`, would fix that.
- The comments in the code describe the color math as "random," but the values come from `i` and `colorChanger`, with randomness only in `colorChanger`.

## Process

The original project was lost because it was not saved, and the code (written the previous class) was no longer understood. Rebuilding it from scratch was "a worthwhile learning experience," especially since the PComp midterm also uses `for` loops.

---

## Original post (verbatim)

> Text and code below are reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

**i accidentally deleted my homework this week**
*i redid it.*

ryann, Oct 14, 2026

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

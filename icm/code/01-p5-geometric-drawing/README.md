# Geometric drawing with p5.js primitives

| | |
|---|---|
| **Course** | Introduction to Computational Media (ICM) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-09-21 |
| **Original post** | [making a drawing with p5.js](https://ryannlynn.substack.com/p/making-a-drawing-with-p5js) |

## Summary

First ICM drawing assignment: a static 400×400 image built from p5.js shape primitives (`square`, `quad`, `rect`), written entirely by hand with no AI assistance.

- **Live sketch:** https://editor.p5js.org/ryannlynnmurphy/full/AxVftMbi4
- **Code:** [`sketch.js`](./sketch.js)

## How to run

1. Open https://editor.p5js.org/, create a new sketch, and paste in `sketch.js`, **or**
2. Open the live sketch link above.

## How it works

`setup()` creates a 400×400 canvas. `draw()` paints, back to front:

| Layer | Primitive | Purpose |
|-------|-----------|---------|
| 1 | `background(0)` | Black backdrop |
| 2 | `square(10, 10, 380)` | Outer frame |
| 3 | `quad(200, 390, 390, 200, 200, 10, 10, 200)` | Large diamond, vertices at the midpoints of the square's sides |
| 4 | `rect(120, 90, 160, 220)` | Central rectangle |
| 5 | `quad(200, 310, 280, 200, 200, 90, 120, 200)` | Inner diamond inscribed in the rectangle |
| 6 | `rect(150, 160, 100, 80)` | Small inner rectangle |
| 7 | `quad(150, 200, 250, 200, 200, 160, 200, 240)` | Final white cross / star shape |

Each shape sets its own `fill()` and `stroke()` first, because p5 applies the current style to the next shape drawn.

### Color note

The sketch passes three numbers to `fill()` and `stroke()`. p5's default color mode is RGB 0 to 255, so any channel value above 255 (the code uses 300 repeatedly) is clamped to 255. Visually `300` behaves like `255`. If you want the intended values to be explicit, replace the 300s with 255.

## Resources used

- Hex to RGB converter: https://htmlcolorcodes.com/hex-to-rgb/

## What was learned

- Constructing triangles/quads and rectangles with the p5.js library.
- Choosing three numbers to represent a tone is hard.
- Converting hex codes to RGB (done with an external converter).

---

## Original post (verbatim)

> Text, code and images below are reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

![](./images/72e493c9-584f-4b54-8cef-3dea4d3c0028_790x798.png)

```
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(0);
  fill(200, 0, 100);
  stroke(300, 300, 300);
  square(10, 10, 380);
  fill(300, 0, 100);
  stroke(300, 200, 200);
  quad(200, 390, 390, 200, 200, 10, 10, 200);
  fill(300, 150, 150);
  stroke(300, 200, 200);
  rect(120, 90, 160, 220);
  fill(300, 150, 175);
  stroke(300, 200, 200)
  quad(200, 310, 280, 200, 200, 90, 120, 200);
  fill(300, 200, 200);
  stroke(300, 0, 100);
  rect(150, 160, 100, 80);
  fill(300, 300, 300);
  stroke(300, 300, 300);
  quad(150, 200, 250, 200, 200, 160, 200, 240);
}
```

I made this image in p5.js. I did not use any AI which means I’m one step closer to defeating the big tech oligopoly. I learned a lot about creating triangles and rectangles with library. I also learned that picking three numbers to represent tones is hard. 

I couldn’t figure out how to transform hex codes into rgb so I used this resource nvm: [https://htmlcolorcodes.com/hex-to-rgb/](https://htmlcolorcodes.com/hex-to-rgb/)

Overall I’d consider the experience 10/10. It was also inspiring to know I could code something entirely by myself now.

[https://editor.p5js.org/ryannlynnmurphy/full/AxVftMbi4](https://editor.p5js.org/ryannlynnmurphy/full/AxVftMbi4)

# Geometric drawing with p5.js primitives

Introduction to Computational Media (ICM), 2026-09-21

Code: [`sketch.js`](./sketch.js)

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

## Notes

- Live sketch: https://editor.p5js.org/ryannlynnmurphy/full/AxVftMbi4
- Colors use values above 255 (300), which p5 clamps to 255.
- Hex to RGB converter: https://htmlcolorcodes.com/hex-to-rgb/

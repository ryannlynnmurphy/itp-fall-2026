# Interactive sketches: ryann paint, shaking text, cone brush, growing pac-man

| | |
|---|---|
| **Course** | Introduction to Computational Media (ICM) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-09-28 |
| **Original post** | [making interactive things is fun](https://ryannlynn.substack.com/p/making-interactive-things-is-fun) |

## Summary

Four p5.js sketches exploring interaction, text primitives, and motion. The sketches live in the p5.js web editor; their source was not pasted into the post, so this folder links to them.

## Sketches

| Sketch | What it does | Link |
|--------|--------------|------|
| **ryann paint** | One-line brush. Each press sets a new random background color and a new random brush color. Explores text primitives. Rainbow used as a variable. | https://github.com/lmccart/gswp5.js-code/blob/master/08_Motion/Ex_08_04.js (listed in the post as the linked source for this item; also cited as the reference used for conditionals) |
| **Expressive text** | Words and paragraphs that shake, using `sin()` to oscillate position between -1 and 1 on an axis. The text is a set of personal insecurities about imposter syndrome at ITP. | https://editor.p5js.org/ryannlynnmurphy/full/JOQXoJilw |
| **Random-color responsive cone brush** | Mouse-following brush that paints fractal-like images. Began as an attempt at a snake.io-style snake that follows the mouse. | https://editor.p5js.org/ryannlynnmurphy/sketches/gEJj9mVQr |
| **Growing pac-man** | A self-moving character that grows each time it leaves the canvas. Adapted from the Getting Started with p5.js motion example, using conditionals. | https://editor.p5js.org/ryannlynnmurphy/sketches/CKD-RytT0 |

## Techniques

- **Text primitives** (`text()`, `textSize()`, etc.)
- **`sin()` for shaking**: a value that continuously approaches a number between -1 and 1 can be added to a position to make something jitter or sway.
- **Conditionals** for edge detection (the pac-man grows when it goes off-canvas).
- **Mouse input** for the brushes.

## Reference

- Getting Started with p5.js example code, `08_Motion/Ex_08_04.js`: https://github.com/lmccart/gswp5.js-code/blob/master/08_Motion/Ex_08_04.js

## What was learned

Making something that moves by itself was the hardest part; the course videos and the example repository were the way in.

## Source code

The sketch source is not in this repository yet. To bring it in, open each sketch in the p5.js editor, copy `sketch.js`, and save it in this folder (for example `ryann-paint.js`, `shaking-text.js`, `cone-brush.js`, `growing-pacman.js`).

---

## Original post (verbatim)

> Text, code and images below are reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

There’s nothing like spending a rainy weekend in your childhood bedroom coding. As my parents and I brave the storm I took to p5.js to settle my nerves. I really do love coding. Ever since I realized that coding is kind of like writing and has tremendous political power, I was hooked. Truly the architecture in which things things are built is more immediately important than the way we govern them. Anyway. Another week closer to taking down the big tech oligopoly ushering in gay space communism with p5.js.

Things I made:

The first thing I’m really proud of. It’s kind of like microsoft paint, but it’s called “[ryann paint](https://github.com/lmccart/gswp5.js-code/blob/master/08_Motion/Ex_08_04.js).” Basically you get one line and every time you press you get a new background thats a random color and a new brush that a random color. I got to explore text primitives using the reference. I got the idea to use rainbow as a variable for the assigned videos. It was all and all a really good time.

The second thing I made was a couple of expressive words and paragraphs with the text primitives again. We talked about using sin() as a way to get things to shake (or like constantly approach a value between -1 and 1 on a respective axis.) So I took that to the next level and [wrote out](https://editor.p5js.org/ryannlynnmurphy/full/JOQXoJilw) some of my insecurities and imposter syndrome about being at ITP. And watching them shake made me feel better about them because it was like aaah I can actually do something. 

I made a[ random colored responsive cone brush](https://editor.p5js.org/ryannlynnmurphy/sketches/gEJj9mVQr) the paints like cool fractal images. To be honest I am trying to make a snake.io snake that follows my mouse but instead I got this.

The thing I had the most trouble with was make something that moved by itself, so I dug through the videos and the github for inspiration. 

This was the [github](https://github.com/lmccart/gswp5.js-code/blob/master/08_Motion/Ex_08_04.js) I used to figure out conditionals. I iterated on it [here.](https://editor.p5js.org/ryannlynnmurphy/sketches/CKD-RytT0) I made the little packman figure get bigger every time it goes off the canvas.

I had a lot of fun coding this week and I look forward to coding again his next week. 

![](./images/1dc59a5e-6e87-4d8c-ae53-1198123a5087_5712x4284.jpg)

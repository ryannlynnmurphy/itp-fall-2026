# Hand choir: control a sine-wave choir with your index finger

| | |
|---|---|
| **Course** | Introduction to Computational Media (ICM): Media |
| **Term** | Fall 2026, NYU ITP |
| **Unit** | Sound |
| **Date** | not recorded |
| **Original post** | none saved yet; this folder is documentation of the code you sent |

## Summary

An instrument you play in the air. The webcam tracks your hand with ml5's `handPose` model, and your **index fingertip** is the controller: its **height** picks one of six chords, and its **left-to-right position** sets the volume. Each chord is a triad played by three sine-wave oscillators (a small "choir").

- **Code:** [`sketch.js`](./sketch.js)
- **Built on:** the ml5 handPose example, https://editor.p5js.org/ml5/sketches/QGH3dwJ1A

## How to run

1. Open https://editor.p5js.org/ and create a new sketch.
2. Paste in `sketch.js`.
3. Make sure the page loads **p5.sound** (needed for `p5.Oscillator`) and **ml5** (needed for `ml5.handPose`). In the web editor, add the ml5 script tag to `index.html`; the ml5 handPose example sketch shows exactly how.
4. Press play and **allow camera access**.
5. Hold up a hand. Move your index finger up and down to change chord, and left and right to change volume.
6. If you hear nothing, click the canvas once. Browsers block audio until the page has a user interaction.

## Controls

| Index fingertip | Does |
|-----------------|------|
| Bottom of the frame | C major |
| Moving up | A minor, F major, G major, D minor |
| Top of the frame | E minor |
| Left edge | Quiet (amplitude 0.05) |
| Right edge | Loud (amplitude 0.3) |

The canvas is split into six equal horizontal bands, one per chord. The chord order follows `chordMenu`, starting from the bottom.

## Chords

Triads taken from a note-frequency chart, as frequencies in Hz.

| # | Chord | Notes | Frequencies (Hz) |
|---|-------|-------|------------------|
| 0 | C major | C4 E4 G4 | 261.63, 329.63, 392.00 |
| 1 | A minor | A3 C4 E4 | 220.00, 261.63, 329.63 |
| 2 | F major | F3 A3 C4 | 174.61, 220.00, 261.63 |
| 3 | G major | G3 B3 D4 | 196.00, 246.94, 293.66 |
| 4 | D minor | D4 F4 A4 | 293.66, 349.23, 440.00 |
| 5 | E minor | E4 G4 B4 | 329.63, 392.00, 493.88 |

## How it works

| Part | Behavior |
|------|----------|
| `setup()` (async) | Creates a 640×480 canvas, awaits `ml5.handPose()` so the model has loaded, starts the webcam at the canvas size and hides the HTML video element, and starts `handPose.detectStart(video, gotHands)` for continuous detection. Then creates three `p5.Oscillator('sine')` objects at amplitude 0, tuned to the first chord and started, and stores them in `choir`. |
| `gotHands(results)` | The ml5 callback. Stores the latest detections in `hands`. |
| `draw()` | Draws the webcam image, then a dot on every keypoint. If a hand is found, takes keypoint **8** (the index fingertip, called `pointer`), sets `currentChord` from `pickChord(pointer)`, gets `getLoudness(pointer)`, and calls `playChord(loudness)`. |
| `drawHandDots()` | Green circle on every tracked keypoint of every hand (from the ml5 example). |
| `pickChord(pointer)` | Maps the fingertip's y from the bottom (`height`) to the top (`0`) onto 0 to 6, constrains it to just under 6, and takes the integer part. That integer is the chord index. |
| `getLoudness(pointer)` | Maps the fingertip's x from 0 to `width` onto 0.05 to 0.3. |
| `playChord(loudness)` | For each of the three oscillators, sets its frequency to that note of the current chord and its amplitude to the loudness. |

## Observations on the code as written

- **Sound keeps playing when the hand leaves.** The oscillators are only updated inside `if (hands.length > 0)`. There is no `else`, so when you drop your hand the choir holds the last chord at the last volume. Adding an `else` that ramps `amp(0)` would make it go silent.
- **`pickChord` always returns the same value.** Both branches return the chord the finger is pointing at (`int(heightPick)` or `currentChord`, which are equal in the else case), so the `if` is redundant and the function could just `return int(heightPick)`. It works either way.
- **Abrupt volume jumps.** `amp(loudness)` with no ramp time can click when the value changes fast. `amp(loudness, 0.05)` smooths it. (Untested here.)
- The comment says "make the chord zones with a loop", but the zones come from the single `map()` and `int()`, not a loop.
- Only the first detected hand is used (`hands[0]`).

## Attribution and AI use

- Structure and hand drawing are based on the **ml5 handPose example**: https://editor.p5js.org/ml5/sketches/QGH3dwJ1A
- Keypoint numbering: https://docs.ml5js.org/assets/handpose-keypoints-map.png
- Note frequencies: a note-frequency chart from Produce Like A Pro (link in the code comment).
- **Google Gemini** helped with the `pickChord` function. This is noted at the bottom of the code, as the course AI statement asks.

## Not recorded

Date, a screenshot or screen recording of it running, and any written reflection. Add them here, or send the Substack post and I will add it verbatim.

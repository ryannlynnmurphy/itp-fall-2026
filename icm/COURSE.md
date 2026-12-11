# Course info: Introduction to Computational Media, Fall 2026

| | |
|---|---|
| **School** | NYU Tisch, ITP Foundation course |
| **Tool** | p5.js (web editor: https://editor.p5js.org/) |
| **Format** | One 2.5-hour class per week, 14 weeks. Weeks 1 to 7 are **ICM: Code**, weeks 8 to 14 are **ICM: Media**. |
| **Syllabi** | [ICM-2026-Code](https://github.com/ITPNYU/ICM-2026-Code) and [ICM-2026-Media](https://github.com/ITPNYU/ICM-2026-media) |
| **Grading** | Pass/Fail: 40% participation, 50% assignments, 10% final project |
| **Documentation** | Assignments must be documented on the class website (description, screenshots, code, video as fits the assignment) |

## Weeks and where this repo covers them

### ICM: Code (weeks 1 to 7)

| Week | Topic | Projects here |
|------|-------|---------------|
| 1 | Introduction and drawing | [Geometric drawing](./code/01-p5-geometric-drawing) |
| 2 | Animation: variables | [Interactive sketches](./code/02-interactive-sketches) (self-moving pac-man) |
| 3 | Interaction: conditionals | [Interactive sketches](./code/02-interactive-sketches), [Falling-food game](./code/03-falling-food-game) |
| 4 | Repetition: loops | [Cone brush with for loops](./code/04-for-loops-cone-redo) |
| 5 | Organization: functions | [Minecraft-inspired platformer](./code/05-minecraft-platformer) |
| 6 | More repetition: objects and arrays | [Build a tree](./code/06-arrays-objects-build-a-tree) |
| 7 | The DOM, final project presentations | |

### ICM: Media (weeks 8 to 14)

| Week | Topic | Projects here |
|------|-------|---------------|
| 8 to 9 | Pixels: pixels as data, manipulating pixel data (`createCapture()`, the pixel array, video effects, computational color) | [Spy hole](./media/01-spy-hole-webcam-clip) |
| 10 to 11 | Sound | [Hand choir](./media/02-handpose-choir) |
| 12 | Text | |
| 13 | Data | |
| 14 | Final project presentations | |

Mapping is by topic, not exact date.

## AI statement (from the syllabus)

Treat AI tools like any other source: cite the source and note how it was used, and be ready to explain why it was the right tool without undercutting the learning objectives. Differentiate your work from the source's work clearly.

AI and outside-help use in this repo, as stated in the original posts:

| Project | Use |
|---------|-----|
| [Geometric drawing](./code/01-p5-geometric-drawing) | No AI. Hex-to-RGB converter at htmlcolorcodes.com. |
| [Falling-food game](./code/03-falling-food-game) | "Asked Google for a bit of help." |
| [Minecraft-inspired platformer](./code/05-minecraft-platformer) | Googled the keyboard control functions. |
| [Spy hole](./media/01-spy-hole-webcam-clip) | Found `clip()` through Google. |
| [Hand choir](./media/02-handpose-choir) | Google Gemini helped with `pickChord`; based on the ml5 handPose example. |

(The one AI mention in the PComp posts, Gemini during the Sep 22 upload debugging, is in [pcomp/02](../pcomp/week-03-digital-input-output/02-analog-input-led-dimmer).)

## Pixels references (relevant to the spy hole)

- Live video and `createCapture()`: https://thecodingtrain.com/tracks/pixels/pixels/createCapture
- p5 reference: [`createCapture()`](https://p5js.org/reference/#/p5/createCapture), [`pixels`](https://p5js.org/reference/#/p5/pixels), [`get()`](https://p5js.org/reference/#/p5/get), [`filter()`](https://p5js.org/reference/#/p5/filter)

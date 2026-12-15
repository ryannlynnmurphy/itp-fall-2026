# Serial communication, part 2: `map()`, noise and the demo

| | |
|---|---|
| **Course** | Physical Computing (PComp) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-11-10 |
| **Original post** | making texietalkies or duplex asynchronous communicators using an Arduino and p5.js and catching up on last weeks labs: this feels illegal (Substack, Nov 10, 2026). This is the second half of the post. |

## Summary

The second half of the make-up post: fixing a `map()` problem, seeing the incoming numbers turn into letters and symbols, and the finished Arduino and p5.js demo. The first half is in [part 1](../../week-08-serial-communication/05-serial-arduino-p5-part-1).

## What went wrong and what fixed it

| Symptom | Cause / fix |
|---------|-------------|
| `map()` not working | **Restarting the IDE** fixed it. I think I had uploaded the code wrong. |
| Console numbers sometimes turned into letters and symbols | Probably noise from the breadboard. Fixed by **checking my connections**. |
| Lag between devices | Expected; not fixed. |

## Media

![Serial monitor showing the string of comma-separated sensor values](./images/serial-monitor-numbers.webp)

[Video: serial monitor with the numbers turning into letters and symbols](./videos/serial-monitor-noise.mp4)

[Video: Arduino and p5.js talking to each other](./videos/arduino-talking-to-p5.mp4)


---

## Original post, second half (verbatim)

**making texietalkies or duplex asynchronous communicators using an Arduino and p5.js and catching up on last weeks labs**
*this feels illegal*

ryann, Nov 10, 2026

At first the map function was not working but after restarting the IDE is worked. I assume I just was uploading the code wrong.

This is from later in the lab when we were supposed to see the string of numbers in the console. Sometimes these numbers turned into letters and symbols which I assume was noise from the breadboard.

Here is proof I was able to get the Arduino and p5.js talking to each eventually with the other labs. Again there was a significant amount of noise and lag. The lag is expected. I fixed the noise by checking my connections.

[Back to week 7](../README.md) | [Back to PComp](../../README.md)

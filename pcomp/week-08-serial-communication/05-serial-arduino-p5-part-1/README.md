# Serial communication, part 1: getting the Arduino talking to p5.js

| | |
|---|---|
| **Course** | Physical Computing (PComp) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-11-10 |
| **Original post** | making texietalkies or duplex asynchronous communicators using an Arduino and p5.js and catching up on last weeks labs: this feels illegal (Substack, Nov 10, 2026). This is the first half of the post. |

## Summary

Make-up work after being sick: getting an Arduino and a p5.js sketch **talking to each other over serial**, including ASCII (text) communication, as the basis for a duplex, asynchronous "walkie-talkie" style communicator. The second half of the post, about `map()`, noise and the finished demo, is in [part 2](../../week-07-midterm/05-serial-arduino-p5-part-2).

## Key concepts

- **Serial port exclusivity:** only one program can hold a serial port at a time. If p5.js has the port open, the Arduino IDE cannot upload to it.
- **ASCII serial communication:** sending values as text.

## What went wrong and what fixed it

| Symptom | Cause / fix |
|---------|-------------|
| p5.js and Arduino would not talk | I had skipped the lab that explains only one port can be accessed at once. Going back through the earlier labs fixed it. |
| Arduino could not connect to the Arduino IDE | The port was **occupied by p5.js**. Close the p5.js serial connection before uploading. |

## Reflection

Going through the earlier labs made the principles click: "I went from not knowing what ground was to finding this stuff relatively easy."

## Media

![Breadboard with two potentiometers, a button and the Nano 33 IoT](./images/breadboard-two-pots-button.webp)

![Laptop with the lab open, the Arduino IDE and the breadboard](./images/setup-with-serial-monitor.webp)

![Arduino IDE serial monitor stuck on "Connecting to Arduino NANO 33 IoT on COM3"](./images/serial-monitor-connecting-com3.webp)

[Video: turning the potentiometers](./videos/turning-the-pots.mp4)


---

## Original post, first half (verbatim)

**making texietalkies or duplex asynchronous communicators using an Arduino and p5.js and catching up on last weeks labs**
*this feels illegal*

ryann, Nov 10, 2026

This week I spent time and making up the labs from the previous week, as I have been playing catch up after being sick.

At first I was struggling to get the Arduino talking to p5.js because I hadn’t done the last lab which made it clear that only one port could be accessed at once. After going back through the other labs I was able to get p5.js and the Arduino talking to each other. I was also able to get the ASCII communication to work without reviewing the other labs. So, at first I was a little bit lost but as I went through the principles in other labs it became simple. This semester in pcomp has been a trip. I went from not knowing what ground was to finding this stuff relatively easy.

The one error that I kept getting was my Arduino was unable to connect to the Ardunio IDE. Eventually I figured out that the port was being occupied by p5.js, but only after going through the other labs.

[Back to week 8](../README.md) | [Back to PComp](../../README.md)

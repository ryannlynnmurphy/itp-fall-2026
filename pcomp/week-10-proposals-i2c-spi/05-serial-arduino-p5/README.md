# Serial communication: Arduino talking to p5.js ("texietalkies")

| | |
|---|---|
| **Course** | Physical Computing (PComp) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-11-10 |
| **Original post** | making texietalkies or duplex asynchronous communicators using an Arduino and p5.js and catching up on last weeks labs: this feels illegal (Substack, Nov 10, 2026) |

## Summary

Make-up work for the previous week's serial communication labs after being sick. Goal: get an Arduino and a p5.js sketch **talking to each other over serial**, including ASCII (text) communication, as the basis for a duplex, asynchronous "walkie-talkie" style communicator.

## Key concepts

- **Serial port exclusivity:** only one program can hold a serial port at a time. If p5.js (through the serial connection) has the port open, the Arduino IDE cannot upload to it.
- **ASCII serial communication:** sending values as text, which shows up as a string of numbers in the console.
- **`map()`:** rescaling a sensor range to the range an output needs.
- **Asynchronous / lag:** some delay between devices is expected.

## Troubleshooting log

| Symptom | Cause / fix |
|---------|-------------|
| p5.js and Arduino would not talk | The previous lab (which explains that only one port can be accessed at once) had been skipped. Working back through the earlier labs fixed it. |
| Arduino could not connect to the Arduino IDE | The port was **occupied by p5.js**. Close or disconnect the p5.js serial connection before uploading. |
| `map()` not working | **Restarting the IDE** fixed it; the author's guess is that the code had been uploaded incorrectly. |
| Console numbers sometimes turned into letters and symbols | Probably electrical noise from the breadboard. Fixed by **checking the connections**. |
| Lag between devices | Expected; not fixed. |

## Reflection

Going through the earlier labs made the principles click: "I went from not knowing what ground was to finding this stuff relatively easy."

## Media

The saved copy of this post contained text only. The screenshots and the demo showing the Arduino and p5.js communicating are not in this repo yet. The post's code was not included, so no sketch files are added.

---

## Original post (verbatim)

> Text reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

**making texietalkies or duplex asynchronous communicators using an Arduino and p5.js and catching up on last weeks labs**
*this feels illegal*

ryann, Nov 10, 2026

This week I spent time and making up the labs from the previous week, as I have been playing catch up after being sick.

At first I was struggling to get the Arduino talking to p5.js because I hadn’t done the last lab which made it clear that only one port could be accessed at once. After going back through the other labs I was able to get p5.js and the Arduino talking to each other. I was also able to get the ASCII communication to work without reviewing the other labs. So, at first I was a little bit lost but as I went through the principles in other labs it became simple. This semester in pcomp has been a trip. I went from not knowing what ground was to finding this stuff relatively easy.

The one error that I kept getting was my Arduino was unable to connect to the Ardunio IDE. Eventually I figured out that the port was being occupied by p5.js, but only after going through the other labs.

At first the map function was not working but after restarting the IDE is worked. I assume I just was uploading the code wrong.

This is from later in the lab when we were supposed to see the string of numbers in the console. Sometimes these numbers turned into letters and symbols which I assume was noise from the breadboard.

Here is proof I was able to get the Arduino and p5.js talking to each eventually with the other labs. Again there was a significant amount of noise and lag. The lag is expected. I fixed the noise by checking my connections.

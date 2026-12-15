# Serial communication, part 1: getting the Arduino talking to p5.js

Physical Computing (PComp), 2026-11-10

This week I spent time and making up the labs from the previous week, as I have been playing catch up after being sick.

At first I was struggling to get the Arduino talking to p5.js because I hadn’t done the last lab which made it clear that only one port could be accessed at once. After going back through the other labs I was able to get p5.js and the Arduino talking to each other. I was also able to get the ASCII communication to work without reviewing the other labs. So, at first I was a little bit lost but as I went through the principles in other labs it became simple. This semester in pcomp has been a trip. I went from not knowing what ground was to finding this stuff relatively easy.

The one error that I kept getting was my Arduino was unable to connect to the Ardunio IDE. Eventually I figured out that the port was being occupied by p5.js, but only after going through the other labs.

## Media

![Breadboard with two potentiometers, a button and the Nano 33 IoT](./images/breadboard-two-pots-button.webp)

![Laptop with the lab open, the Arduino IDE and the breadboard](./images/setup-with-serial-monitor.webp)

![Arduino IDE serial monitor stuck on "Connecting to Arduino NANO 33 IoT on COM3"](./images/serial-monitor-connecting-com3.webp)

[Video: turning the potentiometers](./videos/turning-the-pots.mp4)

## Notes

- Only one program can hold a serial port at a time. p5.js had the port, so the Arduino IDE couldn't upload.
- Part 2 of this write-up is in [week 7](../../week-07-midterm/05-serial-arduino-p5-part-2).

[Back to week 8](../README.md) | [Back to PComp](../../README.md)

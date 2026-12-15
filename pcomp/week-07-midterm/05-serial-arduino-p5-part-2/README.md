# Serial communication, part 2: map(), noise and the demo

Physical Computing (PComp), 2026-11-10

At first the map function was not working but after restarting the IDE is worked. I assume I just was uploading the code wrong.

This is from later in the lab when we were supposed to see the string of numbers in the console. Sometimes these numbers turned into letters and symbols which I assume was noise from the breadboard.

Here is proof I was able to get the Arduino and p5.js talking to each eventually with the other labs. Again there was a significant amount of noise and lag. The lag is expected. I fixed the noise by checking my connections.

## Media

![Serial monitor showing the string of comma-separated sensor values](./images/serial-monitor-numbers.webp)

[Video: serial monitor with the numbers turning into letters and symbols](./videos/serial-monitor-noise.mp4)

[Video: Arduino and p5.js talking to each other](./videos/arduino-talking-to-p5.mp4)

## Notes

- Restarting the IDE fixed `map()`.
- The garbled characters were probably breadboard noise. Checking connections fixed it.
- Part 1 of this write-up is in [week 8](../../week-08-serial-communication/05-serial-arduino-p5-part-1).

[Back to week 7](../README.md) | [Back to PComp](../../README.md)

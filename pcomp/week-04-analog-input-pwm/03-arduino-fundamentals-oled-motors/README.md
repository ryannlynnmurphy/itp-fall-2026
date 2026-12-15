# Arduino fundamentals, OLED display, and the motor problem

| | |
|---|---|
| **Course** | Physical Computing (PComp) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-09-29 |
| **Original post** | [im a physician... i mean a physicist... i mean a computer scientist... i mean a playwright, performer, interactive designer, magician, model, your mom's best friend, and experimental artist.](https://ryannlynn.substack.com/p/im-a-physician-i-mean-a-physicist) |

## Summary

Breakthrough week for Physical Computing: the previous week's labs and this week's labs all worked on the breadboard and Arduino, **except motors**. Also got an OLED display running.

## Status by component

| Component | Status | Notes |
|-----------|--------|-------|
| Last week's labs | Working | |
| This week's labs | Working | |
| OLED display | Working | Initial trouble fixed by installing the required **libraries and dependencies** |
| Motors | **Not working** | Did not have the correct **motor board**; attempted to reprogram and work out the breakouts without success |

## What was learned

- Power, ground and resistance fundamentals (previously seen in high-school physics) are now being applied hands-on.
- Keeping the Arduino **pin diagram** stuck to the kit speeds up wiring.
- Library and dependency installation is the first thing to check when a display does not initialize.

## Troubleshooting log

| Symptom | Cause / fix |
|---------|-------------|
| OLED display not working | Install the display's libraries and their dependencies in the Arduino IDE, then it worked. |
| Motor not spinning | Wrong or missing motor driver board. Obtain the correct board and wire through it rather than driving the motor from the Arduino pin directly. |

## Next steps (from the post)

- Consider *Electronics for Inventors* (building my own microcontroller circuits)
- Take *Tiny ML*

## Media

![Breadboard with the Nano 33 IoT, the lab open on the laptop](./images/d5b5e42e-ad0c-4442-aa.jpg)

[Video: pressing the button to light the LED](./videos/button-led.mp4)

[Video: the LED lit on the breadboard](./videos/led-on-breadboard.mp4)

[Video: turning the potentiometer to dim the LED](./videos/pot-dimming-led.mp4)

[Video: the OLED showing seconds and the sensor value](./videos/oled-sensor-readout.mp4)

---

## Original post (verbatim)

> Text, code and images below are reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

Being an experimental artist means doing experiments! 

So, we’ve made a breakthrough. Having the diagram on the pins stuck to my Arduino kit has really helped me out. Also to be honest I’m just figuring out the very basics of circuitry like power, ground, resistance, etc. I remember it from high school physics, but it’s great to have some repetition on the subject considering we’re in a art-design-electrical-computer-software-engineering school. 

To be honest, I got everything working from last week, and everything working from this week. BESIDES MOTORS. I think it’s because I couldn’t get my hands on the correct motor board, so I was trying to reprogram and figure out the breakouts. It just wasn’t working. 

I also was having some trouble initially with the OLED display, but once I installed the libraries and dependencies, I figured it out. 

Also side note: being on the floor and having people come up to you asking what you’re working on does feel like I’m in RuPaul’s drag race. Hello, hello, hello. I live, don’t get me wrong.

Anyway here’s some joy fo r figuring out breadboard Arduino fundamentals and not-so-fundamental circuits!!!!!!

To be honest, last week I cried in the bathroom before class. Pcomp felt impossible, and I was way in over my head taking a class I have no business taking. Now I’m thinking about Arduinos when I sleep and I’m considering taking Electronics for Inventors to learn how to create my own microcontrollers. I know I wanna take Tiny ML. Hardware, physical computing, and circuitry are now above my head. I have a basic understanding of the concepts and I’m excited to dive deeper. 

Yay! 

![](./images/d5b5e42e-ad0c-4442-aa.jpg)

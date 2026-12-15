# First circuits: breadboard, voltage regulator, button

| | |
|---|---|
| **Course** | Physical Computing (PComp) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-09-15 |
| **Original post** | [wtf is an ohm or voltage or a transistor or a resistor or a ...](https://ryannlynn.substack.com/p/wtf-is-an-ohm-or-voltage-or-a-transistor) |

## Summary

First physical-computing lab: build basic breadboard circuits (LED, resistor, push button), learn to measure with a multimeter, and power the board correctly with a voltage regulator. Several later circuits (two LEDs, three buttons, potentiometer, motor) were attempted but not completed in the time available.

## What was built

| # | Circuit | Result |
|---|---------|--------|
| 1 | LED on the breadboard, powered from a supply | Worked once the **voltage regulator** was added |
| 2 | Same LED circuit, rebuilt with a **resistor** | Worked; LED was "perfect and luminous" |
| 3 | LED controlled by a **push button** | Took ~3 hours; failed until the voltage regulator was identified as the culprit, then worked |
| 4 | Two LEDs, three buttons, potentiometer, motor | **Not completed** (ran out of time) |

## Concepts practiced

- **Voltage regulator**: powering the circuit directly without one made the breadboard smoke. Adding it fixed circuit 1. In the button circuit the regulator was again the cause of the failure ("I think it was too strong").
- **Resistor**: current-limiting the LED made it behave properly.
- **Breadboard layout**: power and ground rails ("buses").
- **Multimeter**: measuring ohms and voltage.

## Troubleshooting log

| Symptom | Cause / fix |
|---------|-------------|
| Breadboard started smoking | LED circuit powered **without** the voltage regulator. Add the regulator. |
| Button circuit dead for 3 hours | Voltage regulator output suspected too strong. Replacing/re-checking it fixed the circuit, with help from three people on the Fab Lab floor. |

## Likely related course lab

The course's *Setting Up A Breadboard* lab uses a 9-12V supply through a **5V 7805 voltage regulator**. The 7805 has three legs (input, ground, output) and is easy to wire backwards or to mix up with a transistor, which looks similar; a wrongly wired regulator can overheat or give the wrong voltage. This is a suggestion for what to check, not a confirmed diagnosis of what happened.

## Open questions (from the original post)

1. Why do transistors and voltage regulators look the same? (Both commonly come in the three-legged TO-220 / TO-92 style packages, so they are easy to confuse. Check the part marking.)
2. What is a power and ground bus? Why are they called buses? (The long rails on a breadboard that distribute power/ground to many points, a "bus" being a shared conductor.)
3. What are the different settings on the multimeter?

## Reflection

Time management was the limiting factor: the lab was started late in the week. Lessons recorded: don't give up, and ask for help from people on the floor.

## Media

Photos are in `images/` and embedded in the post text below.

[Video: the power supply and voltage regulator](./videos/power-and-voltage-regulator.mp4)

[Video: the LED circuit with the multimeter](./videos/led-circuit-with-multimeter.mp4)

[Video: the button circuit](./videos/button-circuit.mp4)

[Video: the button circuit working](./videos/button-circuit-working.mp4)

---

## Original post (verbatim)

> Text, code and images below are reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

I started reading the labs on Friday. It was late in the week for me to start my homework. I completed as much as I could while I was at home, but I wasn’t able to get into the lab until Monday. I immediately knew what to do. I made my first circuits before my Intro to Computational Media class. After three hours of working before class, two hours of working after class, and three hours before class, I was able to get some circuits working. 

Some questions I have for the class:

Why do transistors and voltage regulators look the same? 

What is a power and ground bus? Why are they called buses? 

What are the different settings on the multimeter? I was working with ohms and voltage.

I had a very fun time playing with my breadboard. 

![](./images/c2832717-c1a9-42ea-8f2e-fead8c946964_5712x4284.jpg)

This is the first circuit I made. The light lit up. My first mistake making this was powering it with out the voltage regulator. The breadboard started smoking which was kind of scary, but the light lit up which was iconic. When I put the voltage regulator in, it worked like a charm.

![](./images/f2dc0c78-6125-47b6-bd9c-887ebb6c7320_4032x3024.jpg)

Then I did the second circuit. This one took a way shorter amount of time, and I was very happy. 

This is the same circuit, but I was really happy about it so I took a video. When I was doing these exercises the concepts became a bit more clear. Once I put the resistor into place the light was perfect and luminous. 

This is where my poor time management caught up with me. The morning of class I spent three hours on this circuit. It didn’t work for three hours, and I was very, very upset. I did everything. I tried to move on. I was going to solder the potentiometer to do the next circuits, but my inability to create a circuit with a button I found significantly curtailing. Eventually, I got a group of three other folks from the Fab Lab to help me out.

And just when all hope was lost…

The button worked! It was the voltage regulator. I think it was too strong.

This lab taught me to never give up and don’t be afraid to ask for help from my friend’s on the floor. Admittedly I couldn’t get the two lights to work, the three buttons to work, the potentiometer, or the motor to work, because I did not allocate enough time. 

I wish I was better at Pcomp.

# Magic bubble machine (midterm)

| | |
|---|---|
| **Course** | Physical Computing (PComp) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-10-20 |
| **Team** | Ryann, Hailey, Grace |
| **Original post** | we made a magic bubble machine: midterm physical computing project (Substack, Oct 20, 2026) |

## Summary

Midterm group project: a bubble machine triggered by sound, paired with a separate remote "magic wand," intended to create a surreal experience. A microphone sensor triggers a **servo motor** that operates the bubble machine.

## System

| Part | Role |
|------|------|
| Microphone sensor | Input. Its analog reading is compared against a threshold. |
| Capacitor | Part of the microphone circuit; working out how to use it was the first obstacle. |
| Servo motor | Output. Driven when the microphone passes the threshold; operates the bubble machine. |
| Bubble machine | Dispenses bubbles. |
| Remote magic wand | Separate trigger; the microphone-driven machine runs independently of it. |

The post does not record the exact microphone module, servo model, wand electronics, or pinout. Add them here if known.

## Challenges and how they were solved

| Problem | Resolution |
|---------|------------|
| Getting the microphone sensor to work at all | First had to figure out how to use a **capacitor** in the circuit. Once that was understood, the microphone turned on. |
| Microphone on, but bubbles would not dispense | Worked out how to **map a range of values** from the sensor (the post's sentence is cut off here), then found the right **threshold**. |
| Connecting a projector to the analog sensor | **Out of scope** for the midterm. Considered too ambitious. |

## Future work

Revisit for the finals and add **projections** for full thematic effect.

## Media

The saved copy of this post contained text only. Photos and video from the original post are not in this repo yet.

---

## Original post (verbatim)

> Text reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

**we made a magic bubble machine**
*midterm physical computing project*

ryann, Oct 20, 2026

This week with the help of Hailey and Grace our group made a bubble machine that is triggered by a remote magic wand. This project was hard. The things that tripped us up the most was getting the microphone sensor to work. First we needed to figure out how we were going to use a capacitor in the circuit. After we got the microphone to turn on we found a problem with getting it to dispense bubbles. We found after a while that mapping a range of values.

The microphone triggers a servo motor and bubble machine that is separate from the magic wand with the hopes of creating a surreal experience.

Eventually we figured out the threshold.

Our initial ambition of connecting the projector to the analog sensor proved to be a little bit too ambitious for our midterm project. As we approach finals we might revisit this project and add projections for full thematic effect.

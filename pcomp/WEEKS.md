# PComp, week by week

Class meets Tuesdays. Week 1 is counted as Sep 8, which matches my posts ("week two" on Sep 15, "week three" on Sep 22) and the Oct 20 midterm. The dates are counted from the first class, not taken from the instructor's calendar, and weeks 12 onward are the least certain. Each week's topic is the syllabus class of the same number. See [SUBMISSIONS.md](./SUBMISSIONS.md) for your tracking-sheet columns and [LABS.md](./LABS.md) for every lab.

| Week | Date | Syllabus topic | In this repo |
|------|------|----------------|--------------|
| 1 | Sep 8 | What does the user do? Breadboard layouts | Nothing |
| 2 | Sep 15 | Electricity and basic circuits | [First circuits](./week-02-electricity-and-basic-circuits/01-first-circuits) |
| 3 | Sep 22 | Digital input and output | [Analog input LED dimmer](./week-03-digital-input-output/02-analog-input-led-dimmer) |
| 4 | Sep 29 | Analog input and PWM | [Arduino fundamentals, OLED, motors](./week-04-analog-input-pwm/03-arduino-fundamentals-oled-motors) |
| 5 | Oct 6 | Soldering, connectors, enclosures | Nothing |
| 6 | Oct 13 | Motors | Nothing |
| 7 | Oct 20 | Midterm | [Bubble machine (midterm)](./week-07-midterm/04-bubble-machine-midterm), [Serial part 2](./week-07-midterm/05-serial-arduino-p5-part-2) |
| 8 | Oct 27 | Serial communication | [Serial part 1](./week-08-serial-communication/05-serial-arduino-p5-part-1) |
| 9 | Nov 3 | Serial: UART, `Serial` vs `Serial1` | Nothing |
| 10 | Nov 10 | Final proposals, I2C, SPI | [NeuroTone proposal](./week-10-proposals-i2c-spi/06-neurotone-proposal) |
| 11 | Nov 17 | USB HID: keyboard and mouse | Hypercinema video project, [NeuroTone final](./week-12-final-project/07-neurotone-final-week12) |
| 12 | Nov 24 | Final project | [NeuroTone final (Week 12)](./week-12-final-project/07-neurotone-final-week12) |
| 13 | Dec 1 | | Nothing |
| 14 | Dec 8 | | Nothing |

## Week 1 (Sep 8)

Syllabus: INPUT -> COMPUTATION -> OUTPUT, breadboard layouts, care of the Nano 33 IoT. No post.

## Week 2 (Sep 15): electricity and basic circuits

- **Post:** [First circuits](./week-02-electricity-and-basic-circuits/01-first-circuits) (Substack, 2026-09-15, "itp week two")
- **Labs:** Electronics (done), Setting Up A Breadboard (done), Switches and Pushbuttons (done), Components (question only), Digital Input and Output (partly done)
- **Outcome:** LED and resistor circuits worked; the button circuit took about 3 hours and was fixed by the voltage regulator. Two LEDs, three buttons, potentiometer and motor were not finished.

## Week 3 (Sep 22): digital input and output

- **Post:** [Analog input LED dimmer](./week-03-digital-input-output/02-analog-input-led-dimmer) (Substack, 2026-09-22, "physical computing week three")
- **Labs:** Analog In with an Arduino (upload failed at the time)
- **Note:** the syllabus covers digital I/O this week, but the post is the potentiometer and LED lab, which is the analog topic in week 4. The likely cause of the failed upload was the wrong board selected in the IDE (see the project README).

## Week 4 (Sep 29): analog input and PWM

- **Post:** [Arduino fundamentals, OLED, motors](./week-04-analog-input-pwm/03-arduino-fundamentals-oled-motors) (Substack, 2026-09-29)
- **Labs:** OLED Screen Display using I2C (done), motors (not working; the lab is not named)
- **Outcome:** previous labs working; OLED fixed by installing libraries; motors failed without the correct motor board.

## Week 5 (Oct 6): soldering, connectors, enclosures

No post.

## Week 6 (Oct 13): motors

No post.

## Week 7 (Oct 20): midterm

- **Post:** [Bubble machine (midterm)](./week-07-midterm/04-bubble-machine-midterm) (Substack, 2026-10-20, group project with Hailey and Grace)
- **Labs used:** Servo Motor Control, Sensor Change Detection
- **Also:** [Serial part 2](./week-07-midterm/05-serial-arduino-p5-part-2), the second half of the Nov 10 post.
- **Outcome:** microphone-triggered servo bubble machine plus a separate remote wand. Projector idea postponed.

## Week 8 (Oct 27): serial communication

Syllabus: midterm documentation and blog update due. Work: [Serial part 1](./week-08-serial-communication/05-serial-arduino-p5-part-1), the first half of the Nov 10 post. The tracking sheet also has a Feedback column (midterm feedback form), which is not in the repo.

## Week 9 (Nov 3): serial, UART

No post.

## Week 10 (Nov 10): final proposals, I2C, SPI

- **Proposal:** [NeuroTone proposal](./week-10-proposals-i2c-spi/06-neurotone-proposal). The Google Doc is undated; I placed it here because final proposals are this week in the syllabus.

## Week 11 (Nov 17): USB HID

Hypercinema video project, alongside the final: [NeuroTone final](./week-12-final-project/07-neurotone-final-week12).

## Week 12 (Nov 24): final project

- **Document:** [NeuroTone final (Week 12)](./week-12-final-project/07-neurotone-final-week12) (Google Doc, undated). It mentions a Dec 7 file, so it was written after the date I calculated for this week.

## Weeks 13 and 14

Nothing in the repo.

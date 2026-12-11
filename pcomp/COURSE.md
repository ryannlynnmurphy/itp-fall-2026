# Course info: ITP Physical Computing, Fall 2026

| | |
|---|---|
| **School** | NYU Tisch, Interactive Telecommunications Program (ITP) |
| **Instructor** | Pedro Oliveira |
| **Section** | 5, Tuesdays 12:20 to 2:50 PM, Room 412 |
| **Course site** | https://itp.nyu.edu/physcomp/itp/sections/pedro-oliveira/ |
| **Board** | Arduino **Nano 33 IoT** (the course page also lists the Nano R4) |
| **Core formula** | INPUT -> COMPUTATION -> OUTPUT |

## Documentation requirement

From the syllabus: document progress in a regular blog. At a minimum, summarize insights and questions from each week's lab, and thoroughly document production projects and technical research. This repository is that documentation, converted from the weekly Substack posts.

## Class-by-class topics and where this repo covers them

| Class | Topic | Projects here |
|-------|-------|---------------|
| 01 | What does the user do? Breadboard layouts, care of the Nano 33 IoT | |
| 02 | Electricity and basic circuits | [First circuits](./01-first-circuits) |
| 03 | Digital input/output: `pinMode()`, `digitalWrite()`, `digitalRead()` (LED, blink, button, toggle, timer) | [First circuits](./01-first-circuits) (button) |
| 04 | Analog input and PWM "analog output": `analogRead()`, `analogWrite()`, fade, dimmer, tone | [Analog input LED dimmer](./02-analog-input-led-dimmer) |
| 05 | Soldering, connectors, enclosures | |
| 06 | Motors: servo, DC, stepper; `map()` | [Arduino fundamentals, OLED, motors](./03-arduino-fundamentals-oled-motors), [Bubble machine](./04-bubble-machine-midterm) (servo) |
| 07 | Midterm: document the project and update the blog | [Bubble machine (midterm)](./04-bubble-machine-midterm) |
| 08 | Serial communication: `Serial.begin/write/print/println/read`; Arduino to p5.js | [Serial: Arduino and p5.js](./05-serial-arduino-p5) |
| 09 | Serial: UART, `Serial` (USB) vs `Serial1` (RX/TX pins) | [Serial: Arduino and p5.js](./05-serial-arduino-p5) |
| 10 | Final proposals; I2C and SPI | The OLED in [project 03](./03-arduino-fundamentals-oled-motors) is an I2C/SPI-style device |
| 11 | USB HID: keyboard and mouse | |

Mapping is by topic, not by exact date.

## Reference

- `analogWrite()` and `analogRead()`: the course notes say you do not need `pinMode()` for analog input or PWM output. PWM output works on the `~` pins.
- Serial note from the course: on boards like the Nano and MKR family, `Serial` talks to the computer over USB and `Serial1` talks to other devices on the RX/TX pins, so using those pins does not break uploads.
- USB HID note: including the Keyboard library changes the board's serial port number, so you may need to re-select the port.

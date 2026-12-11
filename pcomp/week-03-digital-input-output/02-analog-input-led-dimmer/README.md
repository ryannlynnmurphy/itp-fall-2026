# Analog input: potentiometer-controlled LED on an Arduino

| | |
|---|---|
| **Course** | Physical Computing (PComp) |
| **Term** | Fall 2026, NYU ITP |
| **Date** | 2026-09-22 |
| **Original post** | [microcontrollers are... cool](https://ryannlynn.substack.com/p/microcontrollers-are-cool) |

## Summary

Physical Computing lab: read a potentiometer on an Arduino analog pin and use it to set an LED's brightness with PWM, echoing the value to the Serial Monitor. The program was written from the lab handout, but **uploading to the board failed** and was never resolved in this post.

## Hardware

- Arduino board. The course uses the **Nano 33 IoT**, but the compile output in the post (30720 bytes of flash, 2048 bytes of RAM) describes a classic ATmega328-based board, which suggests the IDE had a different board selected (see the troubleshooting log)
- Potentiometer on analog pin **A0**
- LED on PWM pin **9**
- Breadboard, jumper wires (a current-limiting resistor for the LED is standard for this circuit; the post does not record the value)

## Code

[`analog_led_dimmer.ino`](./analog_led_dimmer.ino) is the sketch from the post, unchanged.

### How it works

1. `setup()` opens the serial port at 9600 baud and sets pin 9 as an output.
2. `loop()` reads the potentiometer with `analogRead(A0)`, which returns 0 to 1023.
3. Dividing by 4 maps that to 0 to 255, the range `analogWrite()` accepts for 8-bit PWM.
4. `analogWrite(ledPin, brightness)` sets the LED brightness, and the value is printed to Serial so it can be watched in the Serial Monitor.

(Note: the original inline comment on `brightness` says "PWM pin that the LED is on", which actually describes `ledPin`. Left as written.)

## Troubleshooting log

| Attempt | Console result | Interpretation |
|---------|----------------|----------------|
| 1 | Compiled OK (2230 bytes, 7% of flash). `Failed uploading: no upload port provided` | No serial port selected in the IDE. |
| 2 | `programmer is not responding`, `not in sync: resp=0x00` ×10, `unable to open port COM3 for programmer arduino` | IDE found COM3 but the board did not answer the bootloader. Common causes: wrong board or processor selected, wrong/missing USB driver, a charge-only USB cable, or another program holding the port. |
| 3 | Installed new drivers | No change. |

**Status: unresolved** at the time of writing.

**Likely cause, from the course syllabus:** the class board is the **Nano 33 IoT**, which has a different processor (SAMD21, 256 KB flash, 32 KB RAM) and uploads without avrdude. The post's compile output reports 30720 bytes of flash and 2048 bytes of RAM, which is an ATmega328 board such as a classic Nano or Uno, and `programmer is not responding` / `not in sync` are avrdude (AVR) messages. So the IDE was almost certainly set to the wrong board. In the Arduino IDE, choose *Tools > Board* and select **Arduino Nano 33 IoT** (install the *Arduino SAMD Boards* core if it is not listed), then pick its port. This is an inference from the output, not something confirmed on your machine.

Ideas to try next (not from the original post): swap the USB cable for a known data cable, confirm the board and processor under *Tools*, check Device Manager for the board's COM port appearing and disappearing when plugged in, and try a different USB port.

## Reflection

The post is frank that the lab was hard and that AI help (Gemini) was used for debugging but did not solve it.

---

## Original post (verbatim)

> Text, code and images below are reproduced as originally published on Substack. Only the page chrome (comments, recommendations, footer) was removed.

Listen, I’m not going to pretend like I’m good at this. That’s part of the reason I came to ITP. In my master’s degree I wanted to challenge myself to do things I’ve never thought I'd be good at. I want to reinvent myself. The one discipline I have never been good at is physics. Physics is also the field of science I find most relevant to both my daily life and the skills I’m trying to gain in game design and animation. So by in a quasi physics-electronics-engineering-design class is really intimidating. ITP is really intimidating. Being a woman in STEM, is really intimidating. 

I’m figuring out how to balance my work load, and it’s becoming increasingly clear that Physical Computing is going to be the class I need to zero in on. 

This lab was very difficult to me. All the labs are really difficult for me. I am not a person who likes to do things that do not come naturally to me. Just because I am in graduate school doesn’t mean this magically changes about myself. 

In the first lab I was not able to get the lights working. I was able to write the program from the lab because you basically gave it to us.

![](./images/cf5d4a9b-7de5-4147-aae4-8005794b872f_4032x3024.jpg)

```
const int ledPin = 9;       // pin that the LED is attached to
int analogValue = 0;        // value read from the pot
int brightness = 0;         // PWM pin that the LED is on.

void setup() {
  // put your setup code here, to run once:
  // initialize serial communications at 9600 bps:
    Serial.begin(9600);
    // declare the led pin as an output:
    pinMode(ledPin, OUTPUT);
}

void loop() {
  analogValue = analogRead(A0);    // read the pot value
  brightness = analogValue /4;       //divide by 4 to fit in a byte
  analogWrite(ledPin, brightness);   // PWM the LED with the brightness value
  Serial.println(brightness);        // print the brightness value back to the serial monitor
}

CONSOLE OUTPUT 
Sketch uses 2230 bytes (7%) of program storage space. Maximum is 30720 bytes.
Global variables use 190 bytes (9%) of dynamic memory, leaving 1858 bytes for local variables. Maximum is 2048 bytes.
Failed uploading: no upload port provided

```

So I’m trying to find the upload port. Without Gemini. Okay I used Gemini.

```
CONSOLE OUTPUT
Sketch uses 2230 bytes (7%) of program storage space. Maximum is 30720 bytes.
Global variables use 190 bytes (9%) of dynamic memory, leaving 1858 bytes for local variables. Maximum is 2048 bytes.
Error: unable to write: sorry no info avail
Error: unable to read: The I/O operation has been aborted because of either a thread exit or an application request.

Error: programmer is not responding
Warning: attempt 1 of 10: not in sync: resp=0x00
Error: unable to read: The device does not recognize the command.

Error: unable to write: sorry no info avail
Error: unable to read: The device does not recognize the command.

Error: programmer is not responding
Warning: attempt 2 of 10: not in sync: resp=0x00
Error: unable to read: The device does not recognize the command.

Error: unable to write: sorry no info avail
Error: unable to read: The device does not recognize the command.

Error: programmer is not responding
Warning: attempt 3 of 10: not in sync: resp=0x00
Error: unable to read: The device does not recognize the command.

Error: unable to write: sorry no info avail
Error: unable to read: The device does not recognize the command.

Error: programmer is not responding
Warning: attempt 4 of 10: not in sync: resp=0x00
Error: unable to read: The device does not recognize the command.

Error: unable to write: sorry no info avail
Error: unable to read: The device does not recognize the command.

Error: programmer is not responding
Warning: attempt 5 of 10: not in sync: resp=0x00
Error: unable to read: The device does not recognize the command.

Error: unable to write: sorry no info avail
Error: unable to read: The device does not recognize the command.

Error: programmer is not responding
Warning: attempt 6 of 10: not in sync: resp=0x00
Error: unable to read: The device does not recognize the command.

Error: unable to write: sorry no info avail
Error: unable to read: The device does not recognize the command.

Error: programmer is not responding
Warning: attempt 7 of 10: not in sync: resp=0x00
Error: unable to read: The device does not recognize the command.

Error: unable to write: sorry no info avail
Error: unable to read: The device does not recognize the command.

Error: programmer is not responding
Warning: attempt 8 of 10: not in sync: resp=0x00
Error: unable to read: The device does not recognize the command.

Error: unable to write: sorry no info avail
Error: unable to read: The device does not recognize the command.

Error: programmer is not responding
Warning: attempt 9 of 10: not in sync: resp=0x00
Error: unable to read: The device does not recognize the command.

Error: unable to write: sorry no info avail
Error: unable to read: The device does not recognize the command.

Error: programmer is not responding
Warning: attempt 10 of 10: not in sync: resp=0x00
Error: unable to read: The device does not recognize the command.

Error: unable to open port COM3 for programmer arduino
Failed uploading: uploading error: exit status 1
```

I could not debug the code with Gemini. I even tried to install new drivers onto my laptop. Nothing. Nah-da. I am not having a fun time. The joy of electronics is that after an hour of debugging eventually something cool happens. And I haven’t been able to make something cool happen.

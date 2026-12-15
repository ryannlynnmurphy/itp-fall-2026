# Analog input: potentiometer-controlled LED on an Arduino

Physical Computing (PComp), 2026-09-22

Code: [`analog_led_dimmer.ino`](./analog_led_dimmer.ino)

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

## Notes

- Potentiometer on A0, LED on PWM pin 9. Code: [`analog_led_dimmer.ino`](./analog_led_dimmer.ino).
- `analogRead` gives 0 to 1023, divided by 4 for `analogWrite`'s 0 to 255.
- The upload failed. The compile output (30720 bytes of flash) is an ATmega328 board, so the IDE was likely set to the wrong board instead of Nano 33 IoT.

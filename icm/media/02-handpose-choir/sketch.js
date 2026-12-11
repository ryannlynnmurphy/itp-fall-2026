let handPose;
let video;
let hands = [];
let choir = [];
let currentChord = 0;
// triads pulled from a note frequency chart: https://producelikeapro.com/blog/wp-content/uploads/2022/01/Understanding-Note-Frequency-Charts-And-Why-You-Should-Be-Using-One_2.jpg
let chordMenu = [
  [261.63, 329.63, 392.00], // C major  (c4, e4, g4)
  [220.00, 261.63, 329.63], // A minor  (a3, c4, e4)
  [174.61, 220.00, 261.63], // F major  (f3, a3, c4)
  [196.00, 246.94, 293.66], // G major  (g3, b3, d4)
  [293.66, 349.23, 440.00], // D minor  (d4, f4, a4)
  [329.63, 392.00, 493.88], // E minor  (e4, g4, b4)
];

// async so ml5.handPose can load
async function setup() {
  createCanvas(640, 480);
  handPose = await ml5.handPose();

  // webcam sized to the canvas
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide(); //html element hidden

  // continuous detection of hand position referencing the gotHands function
  handPose.detectStart(video, gotHands);

  // one sine oscillator for each tone in a triad
  for (let i = 0; i < 3; i++) {
    let singer = new p5.Oscillator('sine');

    // no sound at the beginning
    singer.amp(0);
    //find the first chord
    singer.freq(chordMenu[0][i]);

    singer.start();

    // lets save this for later...
    choir.push(singer);
  }
}

// i used lots of function to organize my draw function

function draw() {
  image(video, 0, 0, width, height);
  drawHandDots();

  if (hands.length > 0) {
    // spot 8 is the index fingertip: https://docs.ml5js.org/assets/handpose-keypoints-map.png
    // so let's just call the pointer
    let pointer = hands[0].keypoints[8];

    // the current chord is whatever index the pointer is returning to pickChord function
    currentChord = pickChord(pointer);

    // same idea for loudness
    let loudness = getLoudness(pointer);

    //play the chord with the loundness
    playChord(loudness);
  } 
}

// a dot on every tracked "keypoint" 
// this is from the example 

function drawHandDots() {
  for (let i = 0; i < hands.length; i++) {
    let hand = hands[i];
    for (let j = 0; j < hand.keypoints.length; j++) {
      let keypoint = hand.keypoints[j];
      fill(0, 255, 0);
      noStroke();
      circle(keypoint.x, keypoint.y, 10);
    }
  }
}


function pickChord(pointer) {
  // let's make the "chord zones" with a loop and have them respond to the y position of the pointer finger. 
  let heightPick = constrain(map(pointer.y, height, 0, 0, chordMenu.length), 0, chordMenu.length - 0.001);
  //if you take the integer of heightPick and it not equal to the current chord's index figure out what the integer of the heightPick is
  if (int(heightPick) !== currentChord) {
    return int(heightPick);
  }
  // otherwise just play the chord we had
  return currentChord;
}

// the x position of the finger tip is mapped to the amplitude of the sine waves
function getLoudness(pointer) {
  return map(pointer.x, 0, width, 0.05, 0.3);
}

// each singer takes one note of the current triad
// chordMenu finds the current chord's notes in its array
// the amplitude of the sine waves are affected by the loudness 
function playChord(loudness) {
  for (let i = 0; i < choir.length; i++) {
    choir[i].freq(chordMenu[currentChord][i]);
    choir[i].amp(loudness);
  }
}

// from the example
function gotHands(results) {
  hands = results;
}

// based on the ml5 handPose example
// https://editor.p5js.org/ml5/sketches/QGH3dwJ1A
// with some help from google gemini for the pickChord function

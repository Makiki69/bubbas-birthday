// FOR BUBBA, WITH LOVE | ASCII birthday story by Rosemary
// Requires p5.js and p5.sound in index.html.
// Place this file beside bubbas.png, Recording.wav and futari.mp3.

const density = '@%#MW&8B$Q0OZmwqpdbkhao*+=-;:,. ';
const MUSIC_START = 140;
const MUSIC_QUIET = 0.05;
const MUSIC_LOUD = 0.35;
const MUSIC_FADE_SECONDS = 12;
const PORTRAIT_COLUMNS = 125;

let music, narration, bubbaPhoto;
let stars = [], flowers = [], portrait = [];
let started = false, danceStarted = false, portraitReady = false;
let startTime = 0, danceStartTime = 0, elapsed = 0;
let audioError = '';

// Original spoken words, unchanged. Timing is approximate to the supplied transcript.
const captions = [
  [3, 16, "They say spider lilies represent death, but they also represent rebirth, the start of something new,"],
  [16, 21, "transformation. That's why I love these flowers."],
  [21, 27, "They also go hand in hand with one of our favorite anime, Demon Slayer."],
  [27, 33, "But in Demon Slayer, Muzan was looking for blue spider lilies instead of red spider lilies."],
  [33, 38, "Well, the blue spider lilies are very fictional."],
  [38, 44, "It's been four months, and I didn't even realize that it's been four months of you being my best"],
  [44, 50, "friend. And I hope you've also enjoyed these four months of being my best friend,"],
  [50, 57, "as I've enjoyed these four months being a best friend to you, from sending my"],
  [57, 65, "unexpected videos at times to seeing the nonsense that I do say, listening to you sing, listening to"],
  [65, 73, "you speak, and our love for alcohol, seeing you have fun and continue to live, although you"],
  [73, 80, "were sick a few times. You're healthy, and that I am happy about."],
  [80, 94, "As you turn your new year into 24 years of life, I do hope that your new year brings you so much joy,"],
  [94, 101, "more stuff to look forward to, more adventure. I don't know if I should say more drinking. I know"],
  [101, 105, "we both love drinking, but you also have to make sure you take good care of your blood pressure,"],
  [105, 115, "Tyrone. I do barely call you Tyrone, but Happy birthday, Tyrone! I love you lots,"],
  [115, 120, "and I'll continue being your best friend. I'm going to continue trying my best, and I do hope"],
  [120, 128, "you have some cake today, smile a lot more. I really love your smile. I know this is not the first"],
  [128, 134, "time I'm telling you that I really love your smile, but I genuinely love your smile. And this image"],
  [134, 141, "that I have in this video, I love this image from you the most, because"],
  [141, 150, "your smile is radiating. You are truly Jocose. You're truly, having fun and happy here. Happy birthday, my love!"]
];

function preload() {
  soundFormats('mp3', 'wav');
  music = loadSound('futari.mp3',
    () => console.log('Music loaded'),
    e => { audioError = 'Music could not load: futari.mp3'; console.error(e); });
  narration = loadSound('Recording.wav',
    () => console.log('Narration loaded'),
    e => { audioError = 'Narration could not load: Recording.wav'; console.error(e); });
  bubbaPhoto = loadImage('bubbas.png',
    () => console.log('Portrait loaded'),
    e => { console.error('Portrait could not load:', e); });
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  frameRate(30);
  textFont('monospace');
  textAlign(CENTER, CENTER);
  noStroke();
  makeStars();
  makeFlowers();
  makePortrait();
}

function draw() {
  background(4, 6, 18);
  if (started) {
    elapsed = narration.isPlaying() ? narration.currentTime() :
      (danceStarted ? narration.duration() : (millis() - startTime) / 1000);
  }
  drawStars();
  drawMoon();
  drawAtmosphere();
  if (!started) { drawOpening(); return; }
  drawFlowers();
  if (elapsed >= 130) drawPortrait();
  if (!danceStarted) {
    drawCaption();
  } else {
    const danceElapsed = (millis() - danceStartTime) / 1000;
    if (danceElapsed < 20) {
      drawWaltzingCouple();
      drawBirthdayEnding(danceElapsed);
    } else {
      drawEndCredits(danceElapsed - 20);
    }
  }
}

function makeStars() {
  stars = [];
  const count = constrain(floor(width * height / 5500), 35, 250);
  for (let i = 0; i < count; i++) stars.push({
    x: random(width), y: random(height * .75), size: random(9, 17),
    phase: random(TWO_PI), speed: random(.5, 2),
    symbol: random(['.', '+', '*', '·', "'"])
  });
}

function drawStars() {
  textAlign(CENTER, CENTER);
  for (const s of stars) {
    const glow = 130 + 100 * sin(frameCount * .025 * s.speed + s.phase);
    fill(190, 205, 255, constrain(glow, 45, 230));
    textSize(s.size);
    text(s.symbol, s.x, s.y);
  }
}

function drawMoon() {
  const moon = [
    "     .-''''-.     ",
    "   .'        '.   ",
    "  /            \\  ",
    " |    .    .    | ",
    " |       .      | ",
    "  \\            /  ",
    "   '.        .'   ",
    "     '-....-'     "
  ];
  const size = constrain(width / 90, 7, 13);
  textFont('monospace'); textAlign(CENTER, CENTER); textSize(size);
  for (let i = 0; i < moon.length; i++) {
    fill(245, 232, 187, 190 + 35 * sin(frameCount * .015));
    text(moon[i], width * .77, height * .10 + i * size);
  }
}

function drawAtmosphere() {
  textAlign(CENTER, CENTER); textSize(13); fill(125, 135, 190, 75);
  for (let i = 0; i < 12; i++) {
    text('~', (i * 137 + frameCount * .2) % width,
      height * .58 + sin(i * 3) * 25);
  }
}

function makeFlowers() {
  flowers = [];
  const count = constrain(floor(width / 85), 7, 20);
  for (let i = 0; i < count; i++) flowers.push({
    x: (i + .5) * width / count, height: random(95, 190),
    scale: random(.7, 1.3), phase: random(TWO_PI),
    speed: random(.6, 1.3), bloomDelay: random(0, 20)
  });
}

function drawFlowers() {
  const growth = constrain(elapsed / 34, 0, 1);
  for (const f of flowers) {
    const bloom = constrain((elapsed - f.bloomDelay) / 18, 0, 1);
    if (bloom > 0) drawSingleFlower(f, growth, bloom);
  }
}

function drawSingleFlower(f, growth, bloom) {
  textAlign(CENTER, CENTER);
  const wind = sin(frameCount * .018 * f.speed + f.phase) * 12;
  const baseX = f.x, baseY = height + 8;
  const stemHeight = f.height * growth;
  const topX = baseX + wind, topY = baseY - stemHeight;
  textSize(15 * f.scale);
  for (let i = 0; i <= 13; i++) {
    const t = i / 13;
    fill(63, 139, 84, 220);
    text(t < .45 ? '|' : '/', lerp(baseX, topX, t), lerp(baseY, topY, t));
  }
  fill(55, 133, 77, 210);
  text('/', baseX - 11, baseY - stemHeight * .3);
  text('\\', baseX + 12, baseY - stemHeight * .45);
  const flowerSize = 25 * f.scale * bloom;
  if (flowerSize < 4) return;
  for (let i = 0; i < 8; i++) {
    const angle = TWO_PI * i / 8;
    fill(240, 35 + i * 4, 70, 230);
    textSize(constrain(flowerSize * .7, 8, 24));
    text(i % 2 === 0 ? '~' : '*',
      topX + cos(angle) * flowerSize * .75,
      topY + sin(angle) * flowerSize * .45);
    fill(255, 95, 110, 215);
    textSize(constrain(flowerSize * .45, 7, 15));
    text(i % 2 === 0 ? "'" : '.',
      topX + cos(angle) * flowerSize * 1.3,
      topY + sin(angle) * flowerSize * .85);
  }
  fill(255, 60, 80); textSize(flowerSize * .8); text('*', topX, topY);
}

// Centered captions. Keep the exact spoken words, wrapping only for display.
function drawCaption() {
  const c = captions.find(item => elapsed >= item[0] && elapsed < item[1]);
  if (!c) return;
  const alpha = 255 * min(constrain((elapsed - c[0]) / .6, 0, 1),
    constrain((c[1] - elapsed) / .6, 0, 1));
  const fontSize = constrain(min(width / 55, height / 32), 12, 22);
  const lines = wrapText(c[2], width * .80, fontSize);
  const lineHeight = fontSize * 1.38;
  const boxHeight = max(height * .17, lines.length * lineHeight + 26);
  const boxY = min(height * .68, height - boxHeight - 12);
  noStroke(); fill(4, 6, 18, 215 * alpha / 255);
  rect(width * .05, boxY, width * .90, boxHeight, 12);
  textFont('monospace'); textSize(fontSize); textAlign(CENTER, CENTER);
  fill(255, 230, 235, alpha);
  const firstY = boxY + boxHeight / 2 - (lines.length - 1) * lineHeight / 2;
  lines.forEach((line, i) => text(line, width / 2, firstY + i * lineHeight));
}

function wrapText(value, maxWidth, fontSize) {
  textFont('monospace'); textSize(fontSize);
  const words = value.split(' '), lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? line + ' ' + word : word;
    if (line && textWidth(candidate) > maxWidth) {
      lines.push(line); line = word;
    } else line = candidate;
  }
  if (line) lines.push(line);
  return lines;
}

// Higher-resolution color ASCII portrait, with aspect ratio correction.
function makePortrait() {
  portrait = []; portraitReady = false;
  if (!bubbaPhoto || !bubbaPhoto.width) return;
  const cols = PORTRAIT_COLUMNS;
  const rows = max(25, floor(cols * bubbaPhoto.height / bubbaPhoto.width * .48));
  const img = bubbaPhoto.get();
  img.resize(cols, rows); img.loadPixels();
  for (let y = 0; y < rows; y++) {
    const row = [];
    for (let x = 0; x < cols; x++) {
      const k = 4 * (y * cols + x);
      const r = img.pixels[k], g = img.pixels[k + 1], b = img.pixels[k + 2];
      const luminance = constrain((.2126 * r + .7152 * g + .0722 * b - 128) * 1.25 + 128, 0, 255);
      const index = constrain(floor(map(luminance, 0, 255, 0, density.length - 1)), 0, density.length - 1);
      row.push({ char: density[index], r, g, b });
    }
    portrait.push(row);
  }
  portraitReady = true;
}

function drawPortrait() {
  if (!portraitReady || !portrait.length) return;
  const reveal = constrain((elapsed - 130) / 20, 0, 1);
  const cols = portrait[0].length, rows = portrait.length;
  const size = min(width * .78 / (cols * .60), height * .54 / (rows * 1.05), 12);
  const dx = size * .60, dy = size * 1.05;
  const left = width / 2 - cols * dx / 2, top = height * .07;
  textFont('monospace'); textSize(size); textAlign(LEFT, TOP);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if ((x + y) / (cols + rows) > reveal) continue;
      const p = portrait[y][x];
      fill(min(255, p.r * 1.08), min(255, p.g * 1.08), min(255, p.b * 1.08));
      text(p.char, left + x * dx, top + y * dy);
    }
  }
  textAlign(CENTER, CENTER);
}

// A single connected figure sways, turns and rises together in a close waltz.
function drawWaltzingCouple() {
  const t = (millis() - danceStartTime) / 1000;
  const fade = constrain(t / 3, 0, 1);
  push();
  translate(width / 2 + sin(t * 1.15) * 15, height * .53 + sin(t * 2.3) * 4);
  rotate(sin(t * .55) * .10);
  textFont('monospace'); textAlign(CENTER, CENTER);
  const size = constrain(min(width / 60, height / 30), 13, 22);
  textSize(size);
  const couple = [
    '   O     O   ',
    '  /|\\___/|\\  ',
    '   |  ♡  |   ',
    '  / \\   /#\\  ',
    ' /   \\ /###\\ '
  ];
  for (let i = 0; i < couple.length; i++) {
    if (i === 2) fill(255, 145, 175, 255 * fade);
    else fill(235, 205, 230, 255 * fade);
    text(couple[i], 0, i * size * 1.1);
  }
  fill(255, 105, 140, 255 * fade); textSize(size * 1.3);
  text('♡', 0, -size * 2 + sin(t * 1.4) * 6);
  pop();
}

function drawBirthdayEnding(danceElapsed) {
  const alpha = constrain(danceElapsed / 5, 0, 1) * 255;
  textAlign(CENTER, CENTER);
  textSize(constrain(width / 24, 22, 55)); fill(255, 120, 155, alpha);
  text('HAPPY 24TH BIRTHDAY', width / 2, height * .78, width * .94);
  textSize(constrain(width / 32, 20, 38)); fill(255, 225, 230, alpha);
  text('BUBBAS ♡', width / 2, height * .85);
}

// Film-style scrolling credits, with a final held birthday card.
const creditLines = [
  '', 'A LITTLE STORY BENEATH THE SPIDER LILIES', '',
  'For Tyrone', 'On your 24th birthday', '',
  'Four months of friendship.', 'And so many more memories to make.', '',
  "Here's to more laughter, more adventures,",
  'and all the little moments that make our friendship ours.', '',
  "One day, I can't wait to sit beside you,",
  'share a bottle of something we both love,',
  'and laugh about absolutely nothing.', '',
  'Until then, take care of that precious smile.',
  'And your blood pressure, mister!', '',
  'I love you lots, Tyrone.', '', 'Your best friend,', 'Rosemary ♡', '',
  'HAPPY 24TH BIRTHDAY, BUBBAS!', '', 'THE END ♡'
];

function drawEndCredits(seconds) {
  fill(4, 6, 18, 175); rect(0, 0, width, height);
  const size = constrain(min(width / 58, height / 32), 12, 21);
  const lineHeight = size * 1.8;
  const speed = 18;
  const fullHeight = creditLines.length * lineHeight;
  const duration = (height + fullHeight + 100) / speed;
  if (seconds > duration) {
    drawFinalCard(); return;
  }
  const firstY = height + 40 - seconds * speed;
  textFont('monospace'); textSize(size); textAlign(CENTER, CENTER);
  for (let i = 0; i < creditLines.length; i++) {
    const y = firstY + i * lineHeight;
    if (y < -40 || y > height + 40) continue;
    const alpha = min(constrain(y / 80, 0, 1), constrain((height - y) / 80, 0, 1)) * 255;
    const isAccent = creditLines[i].includes('HAPPY 24TH') || creditLines[i].includes('Rosemary');
    if (isAccent) fill(255, 145, 180, alpha);
    else fill(255, 225, 235, alpha);
    const wrapped = wrapText(creditLines[i], width * .86, size);
    wrapped.forEach((line, j) => text(line, width / 2, y + j * size * 1.12));
  }
}

function drawFinalCard() {
  textAlign(CENTER, CENTER); textFont('monospace');
  textSize(constrain(width / 22, 23, 52)); fill(255, 145, 180);
  text('HAPPY BIRTHDAY, BUBBAS ♡', width / 2, height * .44, width * .92);
  textSize(constrain(width / 65, 13, 21)); fill(255, 225, 235);
  text('With love, Rosemary', width / 2, height * .55);
}

function drawOpening() {
  push();

  // Always center everything, regardless of previous functions.
  textAlign(CENTER, CENTER);
  textFont("monospace");
  noStroke();

  const cx = width / 2;
  const cy = height / 2;

  const t = millis() / 1000;

  // Gentle breathing animation
  const breathe = sin(t * 1.8);

  // Soft glowing cake
  const cakeSize = constrain(
    min(width / 8, height / 5),
    55,
    105
  );

  const cakeY = cy - height * 0.17;

  // Multiple layers create a soft pink glow.
  drawingContext.shadowColor = "rgba(255, 110, 160, 0.9)";
  drawingContext.shadowBlur = 30 + breathe * 12;

  textSize(cakeSize);
  fill(255, 185, 205);

  text("🎂", cx, cakeY + breathe * 4);

  drawingContext.shadowBlur = 0;

  // Small sparkling characters around the cake
  const sparkles = [
    [-110, -35, "*"],
    [110, -25, "+"],
    [-85, 55, "✧"],
    [95, 60, "*"],
    [0, -95, "+"]
  ];

  for (let i = 0; i < sparkles.length; i++) {
    const s = sparkles[i];

    const twinkle =
      130 + 125 * sin(t * 2 + i * 1.4);

    fill(255, 195, 220, twinkle);

    textSize(17);

    text(
      s[2],
      cx + s[0],
      cakeY + s[1]
    );
  }

  // Main birthday greeting
  textAlign(CENTER, CENTER);

  const titleSize = constrain(
    min(width / 22, height / 14),
    24,
    48
  );

  textSize(titleSize);

  fill(255, 155, 185);

  text(
    "HAPPY BIRTHDAY ♡",
    cx,
    cy + height * 0.02,
    width * 0.9
  );

  // Subtitle
  textSize(
    constrain(width / 65, 13, 19)
  );

  fill(215, 205, 235);

  text(
    "A little story beneath the spider lilies",
    cx,
    cy + height * 0.12,
    width * 0.85
  );

  // Animated click invitation
  const pulse = 0.5 + 0.5 * sin(t * 2.5);

  const buttonY = cy + height * 0.25;

  const buttonWidth = min(width * 0.78, 330);
  const buttonHeight = 54;

  // Soft button glow
  drawingContext.shadowColor =
    "rgba(255, 120, 170, 0.65)";

  drawingContext.shadowBlur =
    12 + pulse * 15;

  fill(90, 35, 75, 175);

  stroke(255, 145, 185, 170 + pulse * 80);
  strokeWeight(1.5);

  rectMode(CENTER);

  rect(
    cx,
    buttonY,
    buttonWidth,
    buttonHeight,
    18
  );

  drawingContext.shadowBlur = 0;

  noStroke();

  textSize(
    constrain(width / 70, 14, 18)
  );

  fill(255, 225, 235);

  let buttonText = "Click to begin ♡";

  if (audioError) {
    buttonText = "Audio loading error";
  } else if (
    !music ||
    !narration ||
    !music.isLoaded() ||
    !narration.isLoaded()
  ) {
    buttonText = "Preparing your surprise...";
  }

  text(
    buttonText,
    cx,
    buttonY
  );

  rectMode(CORNER);

  pop();
}

function mousePressed() { startExperience(); }
function touchStarted() { startExperience(); return false; }

function startExperience() {
  if (started) return;
  if (!music || !narration || !music.isLoaded() || !narration.isLoaded()) {
    console.warn('Audio files are not ready yet.'); return;
  }
  userStartAudio();
  started = true;
  startTime = millis();
  narration.onended(() => {
    if (danceStarted) return;
    elapsed = narration.duration();
    music.setVolume(MUSIC_LOUD, MUSIC_FADE_SECONDS);
    danceStarted = true;
    danceStartTime = millis();
  });
  music.play(0, 1, MUSIC_QUIET, MUSIC_START);
  narration.setVolume(1);
  narration.play();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  makeStars(); makeFlowers();
}

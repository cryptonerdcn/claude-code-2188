import readline from 'node:readline';

import {
  buildBuddyView,
  createDemoCompanion,
  getRandomQuirk,
  spriteFrameCount,
} from './core.mjs';

let sessionSeed = 0;

function rerollCompanion() {
  sessionSeed += 1;
  return createDemoCompanion(`buddy-demo:${sessionSeed}`);
}

let companion = rerollCompanion();
let frame = 0;
let focused = false;
let reaction = '';
let petTick = null;
let tick = 0;
let showTeaser = false;
let statusLine = '';

function draw() {
  const width = process.stdout.columns || 80;
  const view = buildBuddyView({
    companion: showTeaser ? null : companion,
    frame,
    focused,
    reaction,
    petTick,
    tick,
    width,
    showTeaser,
    now: new Date(),
    enableColor: true,
    statusLine,
  });

  process.stdout.write('\u001b[2J\u001b[H');
  process.stdout.write(`${view}\n`);
}

function setStatus(text) {
  statusLine = text;
  draw();
}

function cleanupAndExit() {
  clearInterval(loop);
  if (process.stdin.isTTY) process.stdin.setRawMode(false);
  process.stdin.pause();
  process.stdout.write('\u001b[2J\u001b[H');
}

const loop = setInterval(() => {
  tick += 1;
  if (!showTeaser) {
    frame = (frame + 1) % spriteFrameCount(companion.species);
  }
  if (petTick !== null && tick - petTick >= 5) {
    petTick = null;
  }
  draw();
}, 500);

readline.emitKeypressEvents(process.stdin);
if (process.stdin.isTTY) process.stdin.setRawMode(true);

process.stdin.on('keypress', (_, key) => {
  if (!key) return;
  if (key.ctrl && key.name === 'c') {
    cleanupAndExit();
    process.exit(0);
  }

  switch (key.name) {
    case 'left':
      frame = (frame - 1 + spriteFrameCount(companion.species)) % spriteFrameCount(companion.species);
      setStatus('frame -1');
      return;
    case 'right':
      frame = (frame + 1) % spriteFrameCount(companion.species);
      setStatus('frame +1');
      return;
    case 's':
      reaction = getRandomQuirk(`${companion.name}:${tick}`);
      setStatus('reaction triggered');
      return;
    case 'p':
      petTick = tick;
      reaction = `${companion.name} accepts the pet.`;
      setStatus('pet burst active');
      return;
    case 'f':
      focused = !focused;
      setStatus(focused ? 'focus on' : 'focus off');
      return;
    case 'b':
      showTeaser = !showTeaser;
      setStatus(showTeaser ? 'teaser view' : 'sprite view');
      return;
    case 'n':
      companion = rerollCompanion();
      frame = 0;
      reaction = '';
      petTick = null;
      showTeaser = false;
      setStatus(`rerolled ${companion.name}`);
      return;
    case 'q':
      cleanupAndExit();
      process.exit(0);
      return;
    default:
      return;
  }
});

process.on('exit', cleanupAndExit);
draw();

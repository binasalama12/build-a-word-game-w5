// Wordkiln — boot: canvas, the fixed-step 60 Hz loop, input wiring and
// screenshot staging. Everything else lives in its own module.
import { createGame, tick } from './forge.js';
import { drawScene } from './render.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';
import { DEFAULT_SEED } from './config.js';

window.__errs = [];
window.addEventListener('error', (e) => window.__errs.push(String(e.message || e.error)));

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed')) || DEFAULT_SEED;
const state = createGame(seed);
stageShot(state);
attachInput(canvas, state);

const status = document.getElementById('status');
let last = performance.now();
let acc = 0;
const STEP = 1000 / 60;

function frame(now) {
  acc += Math.min(250, now - last);
  last = now;
  while (acc >= STEP) {
    tick(state, STEP / 1000);
    acc -= STEP;
  }
  drawScene(ctx, state);
  if (status) {
    status.textContent = state.screen === 'play'
      ? `Score ${state.score}, word ${state.chain[state.chain.length - 1]}, target ${state.puzzle ? state.puzzle.target : ''}`
      : `Wordkiln — ${state.screen}`;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

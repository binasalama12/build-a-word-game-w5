// Wordkiln — keyboard and mouse control: tile clicks choose the letter
// position, the A–Z board (or the keyboard) picks its replacement, ENTER or
// the FORGE button fires the step, SHIFT+P pauses.
import { boardLetterRect, currentTileRect, FORGE_BTN } from './render.js';
import { startRound, forgePending, currentWord } from './forge.js';
import { forgeSound, errorSound, solveSound, bellSound } from './audio.js';

function afterMove(state, wasTarget) {
  if (state.feedback.kind === 'bad') errorSound();
  else if (wasTarget) solveSound();
  else forgeSound();
  if (state.rush) bellSound();
}

export function attachInput(canvas, state) {
  window.addEventListener('keydown', (ev) => {
    if (ev.shiftKey && (ev.key === 'P' || ev.key === 'p')) {
      if (state.screen === 'play') state.paused = !state.paused;
      ev.preventDefault();
      return;
    }
    if (state.screen !== 'play') {
      if (ev.key === 'Enter') { startRound(state); }
      return;
    }
    if (state.paused) return;
    if (ev.key === 'Enter') {
      const target = state.puzzle.target;
      const ok = forgePending(state);
      afterMove(state, ok && currentWord(state) !== target && state.feedback.kind === 'good' && state.forged > 0);
    } else if (ev.key === 'Backspace') {
      state.pendingLetter = null;
      ev.preventDefault();
    } else if (ev.key === 'ArrowLeft') {
      state.selectedPos = Math.max(0, state.selectedPos - 1);
    } else if (ev.key === 'ArrowRight') {
      state.selectedPos = Math.min(currentWord(state).length - 1, state.selectedPos + 1);
    } else if (/^[a-zA-Z]$/.test(ev.key)) {
      state.pendingLetter = ev.key.toUpperCase();
    }
  });

  canvas.addEventListener('pointerdown', (ev) => {
    const rect = canvas.getBoundingClientRect();
    const x = (ev.clientX - rect.left) * (1280 / rect.width);
    const y = (ev.clientY - rect.top) * (720 / rect.height);
    if (state.screen !== 'play') { startRound(state); return; }
    if (state.paused) return;
    if (x >= FORGE_BTN.x && x <= FORGE_BTN.x + FORGE_BTN.w && y >= FORGE_BTN.y && y <= FORGE_BTN.y + FORGE_BTN.h) {
      forgePending(state);
      if (state.feedback.kind === 'bad') errorSound(); else forgeSound();
      return;
    }
    const len = currentWord(state).length;
    for (let i = 0; i < len; i++) {
      const r = currentTileRect(state, i);
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) { state.selectedPos = i; return; }
    }
    for (let i = 0; i < 26; i++) {
      const r = boardLetterRect(i);
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        state.pendingLetter = String.fromCharCode(65 + i);
        return;
      }
    }
  });
}

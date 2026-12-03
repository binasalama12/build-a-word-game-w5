// Wordkiln — deterministic screenshot staging. Each ?shot= scene is built
// by playing the real forge rules along real BFS paths, never by painting a
// fake state: ?shot=howto|play|rush|over&seed=35
import { startRound, applyWord, currentWord, isRushPuzzle } from './forge.js';
import { findPath } from './puzzles.js';

function completePuzzle(state) {
  const path = findPath(currentWord(state), state.puzzle.target);
  if (!path) return false;
  for (const word of path.slice(1)) applyWord(state, word);
  return true;
}

function applySteps(state, n) {
  const path = findPath(currentWord(state), state.puzzle.target);
  if (!path) return;
  for (const word of path.slice(1, 1 + n)) applyWord(state, word);
}

export function stageShot(state) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return;
  if (shot === 'howto') {
    state.screen = 'title';
    return;
  }
  startRound(state);
  if (shot === 'play') {
    applySteps(state, 3); // first journey, three words already forged
    return;
  }
  if (shot === 'rush') {
    // Finish journeys until a Rush Bell sprint with a long enough trail is
    // live, then forge four steps of it and run both clocks low.
    let guard = 0;
    while (guard++ < 24) {
      if (isRushPuzzle(state) && state.forged >= 2 && state.puzzle.par >= 5 && state.chain.length === 1) break;
      if (!completePuzzle(state)) break;
    }
    applySteps(state, 4);
    state.timeLeft = Math.min(state.timeLeft, 8.6);
    if (state.rush) state.rush.timeLeft = 8.6;
    return;
  }
  if (shot === 'over') {
    let guard = 0;
    while (state.score < 1150 && guard++ < 40) {
      if (!completePuzzle(state)) break;
    }
    state.timeLeft = 0;
    state.rush = null; // the sprint is done; the cooled forge shows no banner
    state.screen = 'over';
  }
}

// Wordkiln — the forge itself: game state, the one-letter morph rule,
// scoring, the round clock, and the Rush Bell (every 3rd puzzle is a
// separate 20-second sprint whose points are doubled).
import {
  LETTER_VALUES, ROUND_SECONDS, RUSH_EVERY, RUSH_SECONDS, RUSH_MULTIPLIER,
  SOLVE_BONUS, BONUS_PER_SECOND, MISTAKE_SECONDS,
} from './config.js';
import { isWord } from './words.js';
import { buildDeck } from './puzzles.js';
import { mulberry32 } from './random.js';
import { okStep, errNotWord, errOneLetter, solveLine, rushFailLine } from './feedback.js';

export function createGame(seed) {
  return {
    seed,
    screen: 'title', // title | play | over
    score: 0,
    forged: 0,
    timeLeft: ROUND_SECONDS,
    deck: [],
    puzzleIndex: 0,
    puzzle: null,
    chain: [],
    stepIndex: 0,
    selectedPos: 0,
    pendingLetter: null,
    feedback: { text: 'Pick a tile, tap a new letter, then FORGE.', kind: 'info' },
    paused: false,
    rush: null, // { timeLeft } while a Rush Bell sprint is live
    puzzlePoints: 0,
    bestChain: [],
    bestChainPoints: -1,
    lastVerdict: '',
    elapsed: 0,
  };
}

export function startRound(state) {
  const rng = mulberry32(state.seed);
  state.deck = buildDeck(rng);
  state.score = 0;
  state.forged = 0;
  state.timeLeft = ROUND_SECONDS;
  state.puzzleIndex = 0;
  state.bestChain = [];
  state.bestChainPoints = -1;
  state.lastVerdict = '';
  state.paused = false;
  state.screen = 'play';
  startPuzzle(state);
}

export function isRushPuzzle(state) {
  return (state.puzzleIndex + 1) % RUSH_EVERY === 0;
}

function startPuzzle(state) {
  state.puzzle = state.deck[state.puzzleIndex % state.deck.length];
  state.chain = [state.puzzle.start];
  state.stepIndex = 0;
  state.selectedPos = 0;
  state.pendingLetter = null;
  state.puzzlePoints = 0;
  state.rush = isRushPuzzle(state) ? { timeLeft: RUSH_SECONDS } : null;
  state.feedback = state.rush
    ? { text: 'RUSH BELL! Sprint — 20 seconds, every point DOUBLED.', kind: 'rush' }
    : { text: `New journey: ${state.puzzle.label}. One letter at a time.`, kind: 'info' };
}

export function currentWord(state) {
  return state.chain[state.chain.length - 1];
}

function activeClock(state) {
  return state.rush ? state.rush.timeLeft : state.timeLeft;
}

function punish(state) {
  if (state.rush) state.rush.timeLeft = Math.max(0, state.rush.timeLeft - MISTAKE_SECONDS);
  else state.timeLeft = Math.max(0, state.timeLeft - MISTAKE_SECONDS);
}

function finishPuzzle(state) {
  const steps = state.stepIndex;
  const par = state.puzzle.par;
  const clockLeft = Math.ceil(activeClock(state));
  let bonus = SOLVE_BONUS + clockLeft * BONUS_PER_SECOND;
  if (state.rush) bonus *= RUSH_MULTIPLIER;
  state.score += bonus;
  state.puzzlePoints += bonus;
  state.forged += 1;
  state.lastVerdict = steps < par ? 'FORGED ★' : steps === par ? 'CLEAN' : 'COMPLETE';
  state.feedback = {
    text: solveLine(state.puzzle.target, bonus, state.lastVerdict, par, steps),
    kind: 'good',
  };
  if (state.puzzlePoints > state.bestChainPoints) {
    state.bestChainPoints = state.puzzlePoints;
    state.bestChain = [...state.chain];
  }
  state.puzzleIndex += 1;
  const keepFeedback = state.feedback;
  startPuzzle(state);
  if (!state.rush) state.feedback = keepFeedback;
}

// Validate and apply one candidate word. Returns true when the step forged.
export function applyWord(state, candidate) {
  if (state.screen !== 'play' || state.paused || !state.puzzle) return false;
  const cur = currentWord(state);
  const next = candidate.toLowerCase();
  let diffs = 0;
  let diffPos = -1;
  if (next.length === cur.length) {
    for (let i = 0; i < cur.length; i++) {
      if (next[i] !== cur[i]) { diffs++; diffPos = i; }
    }
  }
  if (next.length !== cur.length || diffs !== 1) {
    punish(state);
    state.feedback = { text: errOneLetter(), kind: 'bad' };
    return false;
  }
  if (!isWord(next)) {
    punish(state);
    state.feedback = { text: errNotWord(next), kind: 'bad' };
    return false;
  }
  const newLetter = next[diffPos].toUpperCase();
  let points = LETTER_VALUES[newLetter] * (4 + state.stepIndex);
  if (state.rush) points *= RUSH_MULTIPLIER;
  state.score += points;
  state.puzzlePoints += points;
  state.chain.push(next);
  state.stepIndex += 1;
  state.pendingLetter = null;
  state.selectedPos = diffPos;
  state.feedback = { text: okStep(cur, next, diffPos, points, state.rush), kind: 'good' };
  if (next === state.puzzle.target) finishPuzzle(state);
  return true;
}

// Forge the pending letter at the selected position (the player's move).
export function forgePending(state) {
  if (state.pendingLetter === null) {
    state.feedback = { text: 'Choose a new letter first — click a tile, then a letter.', kind: 'info' };
    return false;
  }
  const cur = currentWord(state);
  const candidate = cur.slice(0, state.selectedPos)
    + state.pendingLetter.toLowerCase()
    + cur.slice(state.selectedPos + 1);
  if (candidate === cur) {
    punish(state);
    state.feedback = { text: errOneLetter(), kind: 'bad' };
    state.pendingLetter = null;
    return false;
  }
  return applyWord(state, candidate);
}

export function tick(state, dt) {
  if (state.screen !== 'play' || state.paused) return;
  state.elapsed += dt;
  if (state.rush) {
    state.rush.timeLeft -= dt;
    if (state.rush.timeLeft <= 0) {
      // The bell ends the sprint: no bonus, on to the next journey.
      state.feedback = { text: rushFailLine(state.puzzle.target), kind: 'bad' };
      const keep = state.feedback;
      state.puzzleIndex += 1;
      startPuzzle(state);
      if (!state.rush) state.feedback = keep;
      if (state.timeLeft <= 0) state.screen = 'over';
    }
    return;
  }
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.screen = 'over';
  }
}

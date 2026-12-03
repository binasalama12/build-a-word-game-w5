// Wordkiln — the journey deck: START -> TARGET pairs on a travel & maps
// theme, plus the BFS that proves each pair is walkable through the kiln's
// own word store and measures its par (the shortest chain length).
import { WORD_SET } from './words.js';
import { shuffle } from './random.js';

// [start, target, waypoint label shown on the map strip]
export const PUZZLE_PAIRS = [
  ['ROAD', 'MAPS', 'the highway atlas'],
  ['CAMP', 'FORT', 'the old trail fort'],
  ['PORT', 'DOCK', 'the harbour run'],
  ['SHIP', 'PORT', 'crossing to port'],
  ['SAIL', 'WIND', 'chasing the trade wind'],
  ['WIND', 'WAVE', 'wind over water'],
  ['SAND', 'SURF', 'the desert shore'],
  ['LAKE', 'POND', 'pond-hopping'],
  ['ROAD', 'CAMP', 'the road to camp'],
  ['HILL', 'VALE', 'over hill and vale'],
  ['BEACH', 'PLANE', 'beach to the airstrip'],
  ['PLANE', 'SHORE', 'the flight to shore'],
  ['SCOUT', 'SHORE', 'the scout finds shore'],
  ['COAST', 'BEACH', 'walking the coast'],
  ['TRAIL', 'CROWN', 'the trail to Crown Rock'],
  ['GUIDE', 'GRAPE', 'the vineyard detour'],
];

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

// Every store word exactly one letter away from `word`.
export function neighbours(word) {
  const out = [];
  for (let i = 0; i < word.length; i++) {
    for (const ch of ALPHABET) {
      if (ch === word[i]) continue;
      const next = word.slice(0, i) + ch + word.slice(i + 1);
      if (WORD_SET.has(next)) out.push(next);
    }
  }
  return out;
}

// Shortest one-letter path from start to target through the store, or null.
export function findPath(start, target) {
  const a = start.toLowerCase();
  const b = target.toLowerCase();
  if (a === b) return [a];
  if (!WORD_SET.has(a) || !WORD_SET.has(b) || a.length !== b.length) return null;
  const prev = new Map([[a, null]]);
  const queue = [a];
  while (queue.length > 0) {
    const cur = queue.shift();
    for (const next of neighbours(cur)) {
      if (prev.has(next)) continue;
      prev.set(next, cur);
      if (next === b) {
        const path = [b];
        let step = cur;
        while (step !== null) { path.unshift(step); step = prev.get(step); }
        return path;
      }
      queue.push(next);
    }
  }
  return null;
}

export function parOf(start, target) {
  const path = findPath(start, target);
  return path === null ? null : path.length - 1;
}

// A shuffled deck for one round: four-letter journeys first, five-letter
// journeys join once the traveller has found their feet.
export function buildDeck(rng) {
  const four = shuffle(PUZZLE_PAIRS.filter((p) => p[0].length === 4), rng);
  const five = shuffle(PUZZLE_PAIRS.filter((p) => p[0].length === 5), rng);
  const deck = [];
  let fi = 0;
  let vi = 0;
  while (fi < four.length || vi < five.length) {
    if (fi < four.length) deck.push(four[fi++]);
    if (deck.length >= 3 && vi < five.length) deck.push(five[vi++]);
    if (fi < four.length) deck.push(four[fi++]);
  }
  return deck.map(([start, target, label]) => ({
    start: start.toLowerCase(),
    target: target.toLowerCase(),
    label,
    par: parOf(start, target),
  }));
}

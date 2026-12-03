// Wordkiln — shared constants: identity, timing, the Rush Bell twist and the
// terracotta-and-sand kiln palette every other module paints with.
export const GAME_TITLE = 'Wordkiln';
export const GAME_SUBTITLE = 'One-Letter Forge — a travel & map word kiln';
export const DEFAULT_SEED = 35;
export const ROUND_SECONDS = 75;
export const RUSH_EVERY = 3;        // every 3rd puzzle is a Rush Bell sprint
export const RUSH_SECONDS = 20;     // its own separate clock
export const RUSH_MULTIPLIER = 2;   // sprint points are doubled
export const SOLVE_BONUS = 100;
export const BONUS_PER_SECOND = 5;
export const MISTAKE_SECONDS = 3;
export const CANVAS_W = 1280;
export const CANVAS_H = 720;

// Letter tile values, A=1 .. Z=26, like scrabble-ish clay tiles.
export const LETTER_VALUES = Object.fromEntries(
  [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((ch, i) => [ch, i + 1]),
);

export const PALETTE = {
  sand: '#f2e2c6',
  sandDeep: '#e7d0a8',
  parchment: '#f8efdb',
  clay: '#b5502a',
  clayDark: '#7c2d16',
  claySoft: '#d97b4a',
  kiln: '#8f3a1e',
  ink: '#3a2113',
  inkSoft: '#6d4a30',
  gold: '#d9903f',
  goldSoft: '#f0b269',
  good: '#4d7c3a',
  bad: '#a8232a',
  bellRed: '#b02020',
  cream: '#fff8ea',
};

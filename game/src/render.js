// Wordkiln — all canvas painting: the terracotta title kiln, the play field
// (trail of forged words on the left, current word + target + letter board
// on the right) and the cooled-forge game-over screen. Also owns the click
// geometry the input module hit-tests against.
import { PALETTE as P, LETTER_VALUES, ROUND_SECONDS, RUSH_SECONDS, GAME_TITLE } from './config.js';
import { currentWord, isRushPuzzle } from './forge.js';

export const BOARD_X = 500;
export const BOARD_Y = 542;
export const BOARD_CELL = 54;
export const BOARD_GAP = 4;
export const FORGE_BTN = { x: 1006, y: 478, w: 234, h: 50 };

export function boardLetterRect(i) {
  const col = i % 13;
  const row = Math.floor(i / 13);
  return {
    x: BOARD_X + col * (BOARD_CELL + BOARD_GAP),
    y: BOARD_Y + row * (BOARD_CELL + BOARD_GAP),
    w: BOARD_CELL, h: BOARD_CELL,
  };
}

export function currentTileRect(state, i) {
  const len = currentWord(state).length;
  const size = len === 5 ? 78 : 88;
  return { x: 500 + i * (size + 10), y: 182, w: size, h: size };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function tile(ctx, x, y, size, letter, opts = {}) {
  const fill = opts.fill || P.parchment;
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, size, size, 10);
  ctx.fill();
  ctx.lineWidth = opts.selected ? 4 : 2;
  ctx.strokeStyle = opts.selected ? P.gold : opts.hot ? P.clay : P.inkSoft;
  ctx.stroke();
  ctx.fillStyle = opts.hot ? P.clayDark : P.ink;
  ctx.font = `bold ${Math.round(size * 0.52)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter.toUpperCase(), x + size / 2, y + size / 2 - 2);
  ctx.fillStyle = P.inkSoft;
  ctx.font = `${Math.round(size * 0.2)}px Georgia, serif`;
  ctx.textAlign = 'right';
  ctx.fillText(String(LETTER_VALUES[letter.toUpperCase()] || ''), x + size - 5, y + size - 9);
  ctx.textAlign = 'left';
}

function drawWordTiles(ctx, word, x, y, size, opts = {}) {
  [...word].forEach((ch, i) => {
    tile(ctx, x + i * (size + 8), y, size, opts.pendingPos === i && opts.pendingLetter ? opts.pendingLetter : ch, {
      selected: opts.selectedPos === i,
      hot: opts.changedPos === i,
      fill: opts.target ? P.sandDeep : undefined,
      pendingPos: undefined,
    });
  });
}

function changedPos(a, b) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return i;
  return -1;
}

function text(ctx, str, x, y, size, color, align = 'left', bold = false) {
  ctx.fillStyle = color;
  ctx.font = `${bold ? 'bold ' : ''}${size}px Georgia, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(str, x, y);
  ctx.textAlign = 'left';
}

function drawBackground(ctx) {
  ctx.fillStyle = P.sand;
  ctx.fillRect(0, 0, 1280, 720);
  // Dotted map route wandering across the sand.
  ctx.strokeStyle = P.claySoft;
  ctx.lineWidth = 3;
  ctx.setLineDash([2, 12]);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, 690);
  ctx.bezierCurveTo(300, 620, 420, 700, 700, 655);
  ctx.bezierCurveTo(950, 615, 1080, 690, 1300, 640);
  ctx.stroke();
  ctx.setLineDash([]);
  for (const [x, y] of [[120, 668], [640, 662], [1150, 664]]) {
    ctx.fillStyle = P.clay;
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHud(ctx, state) {
  ctx.fillStyle = P.clayDark;
  ctx.fillRect(0, 0, 1280, 64);
  text(ctx, 'WORDKILN', 28, 42, 26, P.cream, 'left', true);
  text(ctx, `SCORE ${state.score}`, 250, 42, 24, P.goldSoft, 'left', true);
  text(ctx, `FORGED ${state.forged}`, 480, 42, 24, P.cream, 'left', true);
  text(ctx, `JOURNEY ${state.puzzleIndex + 1}${state.rush ? ' · RUSH' : ''}`, 660, 42, 24, P.cream, 'left', true);
  // Main clock bar.
  const frac = Math.max(0, state.timeLeft / ROUND_SECONDS);
  ctx.fillStyle = P.ink;
  ctx.fillRect(920, 18, 240, 28);
  ctx.fillStyle = state.timeLeft <= 10 ? P.bellRed : P.gold;
  ctx.fillRect(922, 20, 236 * frac, 24);
  text(ctx, `${Math.ceil(state.timeLeft)}s`, 1172, 42, 24, state.timeLeft <= 10 ? '#ffb3ab' : P.cream, 'left', true);
  if (state.rush && state.screen === 'play') {
    ctx.fillStyle = P.bellRed;
    ctx.fillRect(0, 64, 1280, 40);
    const rf = Math.max(0, state.rush.timeLeft / RUSH_SECONDS);
    ctx.fillStyle = '#ffd9d2';
    ctx.fillRect(0, 100, 1280 * rf, 4);
    text(ctx, `♪ RUSH BELL SPRINT — ${Math.ceil(state.rush.timeLeft)}s — EVERY POINT DOUBLED ♪`, 640, 92, 22, '#ffffff', 'center', true);
  }
}

function drawChain(ctx, state) {
  ctx.fillStyle = P.parchment;
  roundRect(ctx, 24, 124, 420, 520, 14);
  ctx.fill();
  ctx.strokeStyle = P.claySoft;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, 'THE TRAIL SO FAR', 44, 158, 20, P.clayDark, 'left', true);
  const rows = state.chain.slice(-9);
  const offset = state.chain.length - rows.length;
  rows.forEach((word, ri) => {
    const y = 176 + ri * 50;
    const hot = ri > 0 ? changedPos(rows[ri - 1], word) : -1;
    drawWordTiles(ctx, word, 44, y, 38, { changedPos: hot });
    if (ri > 0) text(ctx, '↓', 420, y + 28, 20, P.clay, 'center', true);
    if (offset + ri === 0) text(ctx, 'START', 268, y + 26, 15, P.inkSoft);
  });
  if (state.puzzle) {
    text(ctx, `goal: ${state.puzzle.target.toUpperCase()} · par ${state.puzzle.par}`, 44, 626, 16, P.inkSoft);
  }
}

function drawPlay(ctx, state) {
  drawBackground(ctx);
  drawHud(ctx, state);
  drawChain(ctx, state);
  const top = state.rush ? 118 : 96;
  text(ctx, state.puzzle.label.toUpperCase(), 500, top + 34, 19, P.clay, 'left', true);
  text(ctx, 'YOUR WORD — click a tile, pick its new letter', 500, 168, 17, P.inkSoft);
  const cur = currentWord(state);
  drawWordTiles(ctx, cur, 500, 182, cur.length === 5 ? 78 : 88, {
    selectedPos: state.selectedPos,
    pendingPos: state.selectedPos,
    pendingLetter: state.pendingLetter,
  });
  text(ctx, '▼  morphs into  ▼', 500, 306, 19, P.clayDark, 'left', true);
  text(ctx, `TARGET — par ${state.puzzle.par} steps`, 500, 340, 19, P.ink, 'left', true);
  drawWordTiles(ctx, state.puzzle.target, 500, 350, 54, { target: true });
  // Feedback kiln-shelf.
  ctx.fillStyle = state.feedback.kind === 'bad' ? '#f6d7d2' : state.feedback.kind === 'rush' ? '#fbe3c8' : P.parchment;
  roundRect(ctx, 500, 416, 740, 52, 10);
  ctx.fill();
  ctx.strokeStyle = P.claySoft;
  ctx.stroke();
  text(ctx, state.feedback.text, 516, 449, 19, state.feedback.kind === 'bad' ? P.bad : P.ink, 'left', true);
  text(ctx, `Tile ${state.selectedPos + 1} chosen — tap a letter, then forge:`, 500, 502, 17, P.inkSoft);
  ctx.fillStyle = P.clay;
  roundRect(ctx, FORGE_BTN.x, FORGE_BTN.y, FORGE_BTN.w, FORGE_BTN.h, 12);
  ctx.fill();
  text(ctx, '⚒ FORGE', FORGE_BTN.x + FORGE_BTN.w / 2, FORGE_BTN.y + 34, 24, P.cream, 'center', true);
  // Letter board.
  for (let i = 0; i < 26; i++) {
    const r = boardLetterRect(i);
    const ch = String.fromCharCode(65 + i);
    tile(ctx, r.x, r.y, r.w, ch, {
      fill: state.pendingLetter === ch ? P.goldSoft : P.parchment,
      selected: state.pendingLetter === ch,
    });
  }
  if (state.paused) {
    ctx.fillStyle = 'rgba(58,33,19,0.72)';
    ctx.fillRect(0, 0, 1280, 720);
    text(ctx, 'PAUSED — SHIFT+P to resume', 640, 370, 40, P.cream, 'center', true);
  }
}

function drawTitle(ctx, state) {
  drawBackground(ctx);
  // Kiln arch.
  ctx.strokeStyle = P.clay;
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.arc(640, 208, 92, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = P.kiln;
  ctx.beginPath();
  ctx.arc(640, 208, 46, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = P.gold;
  ctx.beginPath();
  ctx.moveTo(640, 128);
  ctx.quadraticCurveTo(664, 168, 640, 196);
  ctx.quadraticCurveTo(616, 168, 640, 128);
  ctx.fill();
  text(ctx, GAME_TITLE.toUpperCase(), 640, 268, 74, P.clayDark, 'center', true);
  text(ctx, 'One-Letter Forge · a travel & map word journey', 640, 306, 25, P.clay, 'center');
  ctx.fillStyle = P.parchment;
  roundRect(ctx, 240, 330, 800, 288, 16);
  ctx.fill();
  ctx.strokeStyle = P.claySoft;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, 'HOW TO PLAY', 640, 368, 26, P.clayDark, 'center', true);
  const lines = [
    'Morph START into TARGET by changing exactly ONE letter per step.',
    'Every step must be a real word in the kiln store.',
    'Click a tile, pick its new letter, then FORGE (or press ENTER).',
    'Step score = new letter value (A=1 … Z=26) × (4 + step number).',
    'Reach TARGET: +100 and +5 per second left. Under par = FORGED ★.',
    'A bad step — not a word, or not one letter — costs −3 seconds.',
    'RUSH BELL: every 3rd puzzle is a separate 20-second sprint',
    'with every point DOUBLED, while the main 75-second clock waits.',
    'Keys: A–Z type · ENTER forge · BACKSPACE undo pick · SHIFT+P pause.',
  ];
  lines.forEach((line, i) => text(ctx, line, 640, 402 + i * 24, 18, P.ink, 'center'));
  text(ctx, 'ENTER — START FORGING', 640, 650, 30, P.clayDark, 'center', true);
}

function drawOver(ctx, state) {
  drawBackground(ctx);
  drawHud(ctx, state);
  text(ctx, 'TIME! THE FORGE COOLS', 640, 190, 52, P.clayDark, 'center', true);
  text(ctx, `FINAL SCORE  ${state.score}`, 640, 268, 44, P.clay, 'center', true);
  text(ctx, `FORGED ${state.forged} journeys · last verdict: ${state.lastVerdict || '—'}`, 640, 316, 24, P.ink, 'center');
  text(ctx, 'BEST CHAIN', 640, 372, 22, P.clayDark, 'center', true);
  const chain = state.bestChain.length ? state.bestChain : [state.puzzle ? state.puzzle.start : 'road'];
  const label = chain.map((w) => w.toUpperCase()).join('  →  ');
  text(ctx, label, 640, 412, 26, P.ink, 'center', true);
  // Best chain as centred tile rows (two rows max), arrows between words.
  const perRow = 5;
  const tileSize = 30;
  for (let r = 0; r < Math.ceil(chain.length / perRow); r++) {
    const slice = chain.slice(r * perRow, (r + 1) * perRow);
    const wordW = (w) => w.length * (tileSize + 8) - 8;
    const totalW = slice.reduce((sum, w) => sum + wordW(w), 0) + (slice.length - 1) * 34;
    let cx = 640 - totalW / 2;
    slice.forEach((word, i) => {
      drawWordTiles(ctx, word, cx, 440 + r * 74, tileSize, {});
      cx += wordW(word);
      if (i < slice.length - 1) {
        text(ctx, '→', cx + 7, 440 + r * 74 + 22, 22, P.clay, 'left', true);
        cx += 34;
      }
    });
  }
  text(ctx, 'ENTER — PLAY AGAIN', 640, 656, 30, P.clayDark, 'center', true);
}

export function drawScene(ctx, state) {
  ctx.clearRect(0, 0, 1280, 720);
  if (state.screen === 'title') drawTitle(ctx, state);
  else if (state.screen === 'over') drawOver(ctx, state);
  else drawPlay(ctx, state);
}

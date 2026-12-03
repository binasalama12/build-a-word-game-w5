// Wordkiln — every line the kiln calls back at the player, kept in one place
// so the wording stays consistent between the game and its screenshots.
export function okStep(from, to, pos, points, rush) {
  const a = from[pos].toUpperCase();
  const b = to[pos].toUpperCase();
  const tag = rush ? ' RUSH ×2!' : '';
  return `+${points} · ${a}→${b} — ${from.toUpperCase()} becomes ${to.toUpperCase()}${tag}`;
}

export function errNotWord(word) {
  return `${word.toUpperCase()} — not a word here. −3 seconds.`;
}

export function errOneLetter() {
  return 'Change exactly ONE letter. −3 seconds.';
}

export function solveLine(target, bonus, verdict, par, steps) {
  return `${target.toUpperCase()} reached in ${steps} steps (par ${par}) — ${verdict}! Bonus +${bonus}.`;
}

export function rushFailLine(target) {
  return `The Rush Bell fades — ${target.toUpperCase()} escapes. No bonus; next journey!`;
}

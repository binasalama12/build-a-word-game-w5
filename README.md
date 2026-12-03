[![make.fun entry](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Live rank](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/binasalama12/build-a-word-game-w5/rank.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Live reward](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/binasalama12/build-a-word-game-w5/reward.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Wordkiln

**Wordkiln** is a One-Letter Forge word game fired in a terracotta-and-sand
kiln. Each puzzle is a leg of a travel & map journey: morph the START word
into the TARGET word by changing exactly **one letter per step**, and every
step must land on a real word in the kiln's own store (1,210 four-letter and
929 five-letter words, every puzzle pair BFS-verified at par 3–6).

A step scores the new letter's tile value (A=1 … Z=26) × (4 + step number);
reaching the target pays +100 plus +5 per second left, and finishing under
par earns a FORGED ★. A bad step costs −3 seconds. The round lasts 75
seconds — and every **3rd puzzle rings the RUSH BELL**: a separate
20-second sprint, run while the main clock waits, where **every point is
doubled**.

## How to play

Serve `game/` with any static server (or `node serve.ts`) and open
`index.html` in desktop Chrome. Click a tile of your word, pick its new
letter on the A–Z board (or type it), then press **FORGE** / ENTER.
BACKSPACE undoes a pick, SHIFT+P pauses, ENTER starts and restarts.

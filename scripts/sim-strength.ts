/**
 * Strength acceptance: AI-only games on the real engine. A plays dark in even games and
 * light in odd ones; draws count as non-wins. Gate: hard vs easy ≥ 85 %, medium vs easy
 * ≥ 65 %; hard vs medium is printed for information.
 *
 *   npm run sim:strength            # 40 games per pair
 *   npm run sim:strength -- 10      # fewer
 *   SIM_BUDGET=400 npm run sim:strength   # per-move budget in ms (default 400, as in the game)
 *
 * Not part of `npm run check`.
 */
import type { DuelDifficulty } from '../src/arcade';
import type { Side } from '../src/logic/board';
import { chooseMove } from '../src/logic/ai';
import { newGame, play } from '../src/logic/game';
import { seededRng } from '../src/logic/rng';

const GAMES = Math.max(2, Number(process.argv[2] ?? 40));
const BUDGET = Number(process.env.SIM_BUDGET ?? 400);
const PAIRS: [DuelDifficulty, DuelDifficulty, number | null][] = [
  ['hard', 'easy', 0.85],
  ['medium', 'easy', 0.65],
  ['hard', 'medium', null],
];

type Outcome = 'win' | 'loss' | 'draw';

function playGame(a: DuelDifficulty, b: DuelDifficulty, aSide: Side, seed: number): Outcome {
  const rng = seededRng(seed);
  let state = newGame();
  while (!state.result) {
    const level = state.toMove === aSide ? a : b;
    state = play(state, chooseMove(state, level, rng, BUDGET));
  }
  const winner = state.result.winner;
  return winner === null ? 'draw' : winner === aSide ? 'win' : 'loss';
}

let failed = false;
for (const [a, b, gate] of PAIRS) {
  const t0 = performance.now();
  const tally = { win: 0, loss: 0, draw: 0 };
  for (let g = 0; g < GAMES; g++) {
    tally[playGame(a, b, g % 2 === 0 ? 'dark' : 'light', 1000 + g)]++;
  }
  const rate = tally.win / GAMES;
  const ok = gate === null || rate >= gate;
  if (!ok) failed = true;
  const verdict = gate === null ? '(info)' : `(gate ${gate * 100} %) ${ok ? 'PASS' : 'FAIL'}`;
  console.log(
    `${a} vs ${b}: ${tally.win}W ${tally.draw}D ${tally.loss}L of ${GAMES}` +
      ` = ${(rate * 100).toFixed(1)} % ${verdict} [${((performance.now() - t0) / 1000).toFixed(1)} s]`,
  );
}
if (failed) process.exitCode = 1;

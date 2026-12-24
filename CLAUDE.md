# Reversi Game — CLAUDE.md

## Project Facts

* **Repository**: https://github.com/ZoliQua/Reversi-Game (package `reversi-game`)
* **Portal**: https://github.com/ZoliQua/Arcade-Game-Center — arcade id **`reversi`**; the same `src/` is mirrored into `Arcade-Game-Center/apps/reversi/`.
* **Stack**: React 18.3, Vite 5.4, TypeScript 5.6, CSS Modules on the shared arcade tokens. No other runtime dependencies.
* **Package manager**: npm. **Node**: >=20.
* **Scripts**: `dev`, `build` (`tsc -b && vite build`), `typecheck`, `lint`, `test` (Vitest, jsdom), `check` (lint → typecheck → test → build, same as CI).
* **Engine** (`src/logic/`, pure, no React): `board.ts` (`Side`, `Cell`, `Board` of 64 cells indexed `r * 8 + c`, `initialBoard`, `flipsFor`, `legalMoves`, `counts`), `game.ts` (`GameState`, `newGame`, `play`: flips, passes, game end). Dark moves first; a side without a legal move passes, and the game ends at once when neither side can move.
* **UI**: `ReversiGame.tsx` (board, setup, passes, AI turns, save/resume), `rules.tsx` (Rules dialog and flip diagram), `demo/ReversiDemo.tsx` (attract mode), `components/DiscView.tsx` (disc and tooth skins).
* **Languages**: en / hu / de through the kit's `useMessages`; dental mode via `useDental()`. Never colour-only meaning.
* **Communication**: respond to the user in **Hungarian** in chat, even though this file and the codebase are in English.

**Priority order**: correctness → truthfulness → verification → small diffs → maintainability → polish.

The vendored kit in `src/arcade/` is never edited here; change it in Arcade-Game-Center and sync.

---

## Git & Commit Rules

- Commit **only** as `Zoltán Dul <zoltan.dul@gmail.com>` (the global git identity).
- **Never** add `Co-Authored-By: Claude …`, "Generated with Claude Code" or any AI attribution
  to commit messages or pull-request descriptions.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).

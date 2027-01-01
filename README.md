# ⚫ Reversi

**English** · [Deutsch](README.de.md) · [Magyar](README.hu.md)

A type-safe Reversi built with **React 18**, **Vite** and **TypeScript**: flip your opponent's discs on an 8×8 board against three AI
levels or a friend. A side with no legal move passes, the game ends the moment neither side can move, and the engine is a pure, fully
tested rule module. The discs differ by pattern as well as colour. Runs on its own **and** as one of the games of
**[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Reversi-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Reversi-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Table of contents

- [The Zoltan's Arcade family](#%EF%B8%8F-the-zoltans-arcade-family)
- [Features](#-features)
- [Quick start](#-quick-start)
- [Rules](#-rules)
- [Controls](#%EF%B8%8F-controls)
- [Scoring & stats](#-scoring--stats)
- [Autosave & resume](#-autosave--resume)
- [Embedding in Arcade-Game-Center](#-embedding-in-arcade-game-center)
- [Scripts](#-scripts)
- [Architecture](#%EF%B8%8F-architecture)
- [Contributing](#-contributing)
- [License](#%EF%B8%8F-license)

## 🕹️ The Zoltan's Arcade family

Every game is a standalone repo that also plugs into the portal. They share one design system, one scoring model and one save format through the vendored [`src/arcade/`](./src/arcade) kit.

| Game | Repo | Genre |
| --- | --- | --- |
| 🏠 **Arcade portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | All games in one place, live demos, stats, leaderboard |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Maze |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategy |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duel |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Paddle |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duel |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sorting |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Cards |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logic |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Cards |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Cards |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Cards |
| ♟️ Checkers | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategy |
| 🔳 Sudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logic |
| 🖼️ Nonogram | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logic |
| 🌓 **Reversi** (this repo) | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Strategy |
| 🀫 Mahjong Solitaire | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Puzzle |
| 🔤 Word Guess | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Word |
| ⭕ Mill | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Strategy |
| 🎲 Dice Poker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Dice |
| 🚀 Missile Defence | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Shooter |

## ✨ Features

- ⚫ **Classic Reversi** on 8×8: place a disc so that it flips a straight line of opponent discs (row, column or diagonal), several lines at once
- ⚖️ **Honest end rules**: a side with no legal move passes and the other goes on; the game ends the moment neither side can move, even with empty squares left; the side with more discs wins
- 🤖 **Three AI levels** (easy: greedy with random slips; medium: depth-4 α-β search; hard: deeper search within a time budget and an exact endgame solver) or **two players** on one screen; the AI answers once per turn, also after a resume and after your pass
- 🎨 **Pick your colour** against the AI (dark moves first; if you are light, the AI opens)
- ↩️ **Undo** on Easy
- 👁️ **Colour-blind friendly**: dark discs carry rings, light discs are plain; legal moves are dots, the last move has corner brackets; a pass is announced in text
- 🖱️ **Click or tap** a square with a dot; every square is a real button
- 📱 **Phone-friendly**: the board fits 375 px wide without horizontal scroll
- 📖 **Rules** button: goal (with a diagram of one move flipping a row and a diagonal), how to play, the rules, scoring with every number, dental mode and, on phones, the touch controls
- 🏁 **Finish early**: ends the game after a confirm; it ranks the score shown (0 in practice)
- ⛶ **Full screen**: the game fills the screen (on iPhone a full-screen layout; Share → Add to Home Screen hides the browser bars)
- 🏆 **Unified arcade scoring**: a finished game against the AI is recorded once; Best, plays and wins are shared with the portal; two-player games are not ranked
- ⏸️ **Pause** (P / Esc, or automatically when the tab is hidden) freezes the game and the clock
- 💾 **Autosave & resume**: the position survives reloads and tab closes
- 🌗 **Dark / light theme** shared with every arcade game (press **T**)
- 🌍 **Three languages**: English, Hungarian and German; switch in the top bar or in the settings (also `?lang=en|hu|de` for link hand-off)
- 🦷 **Dental mode**: a „Fogas mód” / "Dental mode" / „Zahnmodus” toggle in the settings, off by default (or `?dental=1`), shared across the whole arcade: light discs are healthy teeth, dark discs decayed chipped teeth, the board turns clinic-blue; presentation only
- 🤖 **Attract-mode demo** (`<ReversiDemo />`): a few random opening moves, then the medium AI plays itself on the real engine
- ⌨️ **Keyboard-first and accessible**: arrow keys move a cursor over the board, every square has a label (`Row 3, column 4, empty, legal move`)
- 🧪 **Tested**: engine (flips, passes, game end), AI, scoring, the save validator, the pass banner, the demo and component behaviour; `npm run sim:strength` checks that harder levels really win more

## 🚀 Quick start

Requires **Node ≥ 20** and npm.

```bash
git clone https://github.com/ZoliQua/Reversi-Game.git
cd Reversi-Game
npm install
npm run dev          # http://localhost:5173
```

Production build: `npm run build && npm run preview`. The build uses relative asset paths, so `dist/` can be served from any sub-folder.

## ⚫ Rules

| | |
| --- | --- |
| Board | 8×8; each side starts with two discs in the centre |
| First move | dark; against the AI you pick your colour, and if you are light the AI opens |
| A move | place a disc on an empty square so that at least one straight line (row, column or diagonal) of opponent discs lies between it and one of your own discs; every such line flips |
| Legal squares | only those that flip something; they are marked with a dot |
| Pass | a side with no legal move passes, the other side plays on (a text line announces it) |
| End | the board is full, or neither side can move (also with empty squares left) |
| Result | more discs wins; equal counts are a draw |

Opponents: Easy (greedy, 35 % random moves, undo allowed), Medium (iterative deepening to depth 4), Hard (up to depth 8 within a
400 ms budget, exact solve at 12 or fewer empty squares); or Two players. The medium and hard AIs are deterministic.

## ⌨️ Controls

| Input | Action |
| --- | --- |
| 🖱️ Click / tap a square with a dot | Place a disc |
| **← → ↑ ↓** | Move the cursor over the board |
| **Space** / **Enter** | Place a disc on the cursor square · start · resume · play again |
| **Esc** / **P** | Pause / resume |
| **U** | Undo (Easy only) |
| **R** | New game (asks first during a game) |
| **T** | Toggle dark / light theme (standalone page) |

Hotkeys are ignored while you type in a form field or hold Cmd/Ctrl/Alt. **R** stays *New game*, so the **Rules** dialog opens
with its button only.

### 📱 On a phone

Tap a square with a dot to place a disc. **Full screen** in the Game panel hides everything but the game, and **Rules** has an
*On mobile* section with all of this.

## 🎯 Scoring & stats

Only games against the AI are ranked.

```
win   = round(base × (1 + 2 × (your discs − their discs) ÷ 64)), at most 1 500
draw  = round(base ÷ 4)
```

| Level | Base | Win (1-disc lead – 64–0) | Draw |
| --- | --- | --- | --- |
| Easy | 100 | 103 – 300 | 25 |
| Medium | 250 | 258 – 750 | 63 |
| Hard | 500 | 516 – 1 500 | 125 |

A loss, finishing early and two-player games score 0. The arcade-wide score cap for Reversi is 1 500 (a hard 64–0 win).
**Finish** ends the game after an in-page confirm (outcome `finished`); the result card says *Finished early* and the save is dropped.

The stat strip shows **Score**, **Best**, **Discs** (dark–light), **Moves** and **Time**. Every finished game is recorded by the
kit under `arcade.stats.reversi` (`best`, `plays`, `wins`, `totalScore`, `totalSeconds`, …).

## 💾 Autosave & resume

The session is the opponent, your colour, the position history and the play time (key `arcade.session.reversi`, schema-versioned).
A strict validator rejects anything inconsistent, including a running position in which the side to move has no legal move. It is
saved about once a second, whenever the page is hidden and when the game unmounts, but only once a move has been played.
Reloading shows **Welcome back** with the game paused; if the AI is to move it answers exactly once after you resume. A finished game
is never restored, so it can never be recorded twice; **Discard** next to the *Autosaved* badge drops the save. Your last opponent and
colour are remembered (`reversi.setup`).

## 🧩 Embedding in Arcade-Game-Center

```tsx
import { ReversiGame, ReversiDemo } from '@arcade/reversi';

<ReversiGame
  embedded                                   // hide the page title; the portal shows it
  onGameOver={(score, info) => submitScore('reversi', score, info)}  // runs with points > 0, and every Finish ({ finished: true }, even at 0)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // every finished game
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<ReversiDemo active={cardIsVisible} />  // landing-page attract mode
```

Both components follow the shared `ArcadeGameProps` / `ArcadeDemoProps` contract from `src/arcade/types.ts`.
Status mapping: `idle` before the first game of a visit (Start card), `running` while a game is played, `paused` while suspended
(or restored, or while the in-page confirmation or the Rules dialog is open), `gameOver` once the game has a result.

## 🧪 Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and production build |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logic + component tests) |
| `npm run check` | lint → typecheck → test → build (what CI runs) |
| `npm run sim:strength` | AI strength gate: hard beats easy ≥ 85 %, medium beats easy ≥ 65 % (not part of `check`) |

## 🏗️ Architecture

```
src/
  arcade/                 vendored Zoltan's Arcade kit — do not edit here (see its README)
  logic/                  pure game rules, no React
    board.ts              Side, Board (64 cells), initialBoard, flipsFor, legalMoves, counts
    game.ts               GameState, newGame, play: flips, passes, game end
    evaluate.ts ai.ts     static score; α-β search with an endgame solver (easy / medium / hard)
    scoring.ts            reversiScore, humanOutcome, MAX_SCORE
    session.ts            save shape and its strict validator
    play.ts rng.ts        the game reducer (moves, AI, undo, resign); seeded random numbers
  components/             Board, DiscView (disc and tooth skins), StaticBoard (demo), Setup, DentalToggle
  hooks/useAITurn.ts      the AI's move, once per turn, cancelled by pause or dialogs
  rules.tsx               Rules dialog sections and the flip diagram (numbers from the scoring helper)
  demo/ReversiDemo.tsx    landing-page attract mode
  ReversiGame.tsx         the embeddable game (ArcadeGameProps)
  i18n.ts                 en / hu / de strings
  App.tsx                 standalone page: <ArcadeShell><ReversiGame/></ArcadeShell>
  main.tsx                entry; loads the shared arcade.css once
  index.ts                package entry used by Arcade-Game-Center
```

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md), the [Code of Conduct](./CODE_OF_CONDUCT.md) and [SECURITY.md](./SECURITY.md).
Contributors are listed in [CONTRIBUTORS.md](./CONTRIBUTORS.md); changes in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ License

[MIT](./LICENSE) © 2026 Zoltán Dul

---

<p align="center">Made with ❤️ by Zoltán Dul · part of <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>

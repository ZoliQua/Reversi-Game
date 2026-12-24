# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.0] - 2026-12-24

First release.

### Added
- Reversi on an 8×8 board: every move flips the straight lines of opponent discs it closes; a side with no legal move passes
  and the game ends the moment neither side can move, also with empty squares left.
- Three AI levels (easy, medium, hard with an endgame solver) or two players; pick your colour; undo on easy.
- Unified arcade scoring (a hard 64–0 win is the cap, 1 500), Finish early, pause, autosave and resume (the AI moves exactly once
  after a resume or after your pass).
- Rules dialog with a diagram of one move flipping a row and a diagonal, and every scoring number.
- Dental mode: light discs are healthy teeth, dark discs decayed chipped teeth, clinic-blue board; discs also differ by pattern in
  the classic skin, so colour is never the only cue.
- Languages: English, Hungarian and German; switching mid-game keeps the position.
- `<ReversiDemo />` for the portal landing page: random opening moves, then the medium AI plays itself; no input, no stats, no
  saves, frozen while inactive.
- `README.md`, `README.hu.md`, `README.de.md`, community files and CI.

### Fixed
- The "passes" banner shows once per new pass: pausing, resuming or restoring a save of that position no longer shows it again.

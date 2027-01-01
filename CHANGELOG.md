# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.2] - 2027-01-01

### Changed
- Vendored kit (`src/arcade/`) updated: the registry knows the three new arcade games, Mill, Dice poker and Missile defence,
  with their accent colours and the new Dice tag.
- README (English, German, Hungarian): the Zoltan's Arcade family table lists all twenty-four games.

## [1.0.1] - 2026-12-28

### Fixed
- Hard AI: a timed-out endgame solve no longer leaves the shared search board corrupted, so the fallback search sees the real
  position; the fallback also stays within the original time budget instead of adding half of it again.
- The game-over status shows the result at once under the board instead of keeping the last "passes" banner until the result card appears.
  Only the pass banner is a live region, so screen readers hear the result once, from the result card, not first from the line
  under the board and then again from the card.
- Two-player games are recorded from the first player's side (dark), not from a leftover colour choice.
- German start card: "Du spielst Dunkel/Hell" (nouns capitalised); Hungarian subtitle reads naturally ("foglald el a táblát").
- Screen readers hear the side names with the disc counts ("Dark: 12 – Light: 20").
- Stat labels no longer clip at 375 px in Hungarian and German ("Korong", "Rekord").
- Vendored kit (`src/arcade/`) updated: on phones (up to 640 px) a long stat label wraps to two lines and its column widens to
  fit it, instead of being cut off with an ellipsis; the German “best” label is “Rekord” (“Bestwert” was cut off at 375 px).
- Enter did not confirm “Start over?” when it was opened with the keyboard from an opponent or colour button: the focused
  button stayed active and kept the key, so Enter only clicked it again. The setup buttons are now locked while the card
  waits, like the New game button, and a disabled button passes the key on to the card.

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

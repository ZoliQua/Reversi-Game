# ⚫ Reversi

[English](README.md) · **Deutsch** · [Magyar](README.hu.md)

Ein typsicheres Reversi mit **React 18**, **Vite** und **TypeScript**: wende die Steine deines Gegners auf dem 8×8-Brett, gegen drei
KI-Stufen oder einen Freund. Wer nicht ziehen kann, setzt aus; das Spiel endet, sobald keine Seite mehr ziehen kann; die Spiellogik ist
ein reines, vollständig getestetes Regelmodul. Die Steine unterscheiden sich im Muster, nicht nur in der Farbe. Läuft eigenständig
**und** als eines der Spiele von **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Reversi-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Reversi-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Inhalt

- [Die Zoltan's-Arcade-Familie](#%EF%B8%8F-die-zoltans-arcade-familie)
- [Funktionen](#-funktionen)
- [Schnellstart](#-schnellstart)
- [Regeln](#-regeln)
- [Steuerung](#%EF%B8%8F-steuerung)
- [Wertung und Statistik](#-wertung-und-statistik)
- [Automatisches Speichern und Fortsetzen](#-automatisches-speichern-und-fortsetzen)
- [Einbindung in Arcade-Game-Center](#-einbindung-in-arcade-game-center)
- [Skripte](#-skripte)
- [Aufbau](#%EF%B8%8F-aufbau)
- [Mitmachen](#-mitmachen)
- [Lizenz](#%EF%B8%8F-lizenz)

## 🕹️ Die Zoltan's-Arcade-Familie

Jedes Spiel ist ein eigenständiges Repository, das sich auch in das Portal einfügt. Alle teilen über das mitgelieferte Kit [`src/arcade/`](./src/arcade) ein Designsystem, ein Wertungsmodell und ein Speicherformat.

| Spiel | Repository | Genre |
| --- | --- | --- |
| 🏠 **Arcade-Portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Alle Spiele an einem Ort, Live-Demos, Statistik, Bestenliste |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reaktion |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labyrinth |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategie |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duell |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Schläger |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duell |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sortieren |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Karten |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logik |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Karten |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Karten |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Karten |
| ♟️ Dame | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategie |
| 🔳 Sudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logik |
| 🖼️ Nonogramm | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logik |
| 🌓 **Reversi** (dieses Repo) | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Strategie |
| 🀫 Mahjong-Solitär | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Puzzle |
| 🔤 Worträtsel | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Wortspiel |
| ⭕ Mühle | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Strategie |
| 🎲 Würfelpoker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Würfel |
| 🚀 Raketenabwehr | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Shooter |

## ✨ Funktionen

- ⚫ **Klassisches Reversi** auf 8×8: setze einen Stein so, dass eine gerade Linie gegnerischer Steine (Zeile, Spalte oder Diagonale) gewendet wird, auch mehrere Linien auf einmal
- ⚖️ **Saubere Endregeln**: wer keinen erlaubten Zug hat, setzt aus, und der andere zieht weiter; das Spiel endet, sobald keine Seite mehr ziehen kann, auch wenn noch Felder frei sind; wer mehr Steine hat, gewinnt
- 🤖 **Drei KI-Stufen** (leicht: gierig mit zufälligen Ausrutschern; mittel: α-β-Suche bis Tiefe 4; schwer: tiefere Suche mit Zeitbudget und exakter Endspiellösung) oder **zwei Spieler** an einem Bildschirm; die KI antwortet einmal pro Zug, auch nach dem Fortsetzen und nach deinem Aussetzen
- 🎨 **Farbwahl** gegen die KI (Dunkel beginnt; spielst du Hell, eröffnet die KI)
- ↩️ **Zurücknehmen** auf Leicht
- 👁️ **Farbenblind-freundlich**: dunkle Steine tragen Ringe, helle sind schlicht; erlaubte Züge sind Punkte, der letzte Zug trägt Eckmarken; ein Aussetzen wird als Text angesagt
- 🖱️ **Klicken oder Tippen** auf ein Feld mit Punkt; jedes Feld ist eine echte Schaltfläche
- 📱 **Handyfreundlich**: das Brett passt ohne horizontales Scrollen auf 375 px Breite
- 📖 **Regeln**-Taste: Ziel (mit einer Abbildung eines Zuges, der eine Zeile und eine Diagonale wendet), Spielweise, die Regeln, Wertung mit allen Zahlen, Zahnmodus und auf dem Handy die Touch-Bedienung
- 🏁 **Vorzeitig beenden**: beendet das Spiel nach einer Bestätigung; gewertet wird der angezeigte Punktestand (praktisch 0)
- ⛶ **Vollbild**: das Spiel füllt den Bildschirm (auf dem iPhone ein Vollbild-Layout; Teilen → Zum Home-Bildschirm blendet die Browserleisten aus)
- 🏆 **Einheitliche Arcade-Wertung**: ein beendetes Spiel gegen die KI wird einmal erfasst; Bestwert, Spiele und Siege teilt es mit dem Portal; Spiele zu zweit werden nicht gewertet
- ⏸️ **Pause** (P / Esc oder automatisch, wenn der Tab verborgen wird) hält Spiel und Uhr an
- 💾 **Automatisches Speichern und Fortsetzen**: die Stellung übersteht Neuladen und Schließen des Tabs
- 🌗 **Dunkles / helles Design**, für alle Arcade-Spiele gemeinsam (Taste **T**)
- 🌍 **Drei Sprachen**: Englisch, Ungarisch und Deutsch; umschalten in der oberen Leiste oder in den Einstellungen (auch `?lang=en|hu|de` für Links)
- 🦷 **Zahnmodus**: ein Schalter „Fogas mód“ / "Dental mode" / „Zahnmodus“ in den Einstellungen, standardmäßig aus (oder `?dental=1`), in der ganzen Arcade gemeinsam: helle Steine sind gesunde Zähne, dunkle kariöse, angeschlagene Zähne, das Brett wird praxisblau; nur Darstellung
- 🤖 **Demo-Modus** (`<ReversiDemo />`): nach einigen zufälligen Eröffnungszügen spielt die mittlere KI auf der echten Spiellogik gegen sich selbst
- ⌨️ **Tastatur zuerst und zugänglich**: die Pfeiltasten bewegen einen Cursor über das Brett, jedes Feld hat eine Beschriftung (`Reihe 3, Spalte 4, leer, erlaubter Zug`)
- 🧪 **Getestet**: Spiellogik (Wenden, Aussetzen, Spielende), KI, Wertung, der Validator fürs Speichern, die Aussetzen-Anzeige, die Demo und das Komponentenverhalten; `npm run sim:strength` prüft, dass stärkere Stufen wirklich öfter gewinnen

## 🚀 Schnellstart

Benötigt **Node ≥ 20** und npm.

```bash
git clone https://github.com/ZoliQua/Reversi-Game.git
cd Reversi-Game
npm install
npm run dev          # http://localhost:5173
```

Produktions-Build: `npm run build && npm run preview`. Der Build nutzt relative Asset-Pfade, daher kann `dist/` aus jedem Unterordner ausgeliefert werden.

## ⚫ Regeln

| | |
| --- | --- |
| Brett | 8×8; jede Seite beginnt mit zwei Steinen in der Mitte |
| Erster Zug | Dunkel; gegen die KI wählst du deine Farbe, und spielst du Hell, eröffnet die KI |
| Ein Zug | setze einen Stein auf ein leeres Feld so, dass mindestens eine gerade Linie (Zeile, Spalte oder Diagonale) gegnerischer Steine zwischen ihm und einem deiner Steine liegt; jede solche Linie wird gewendet |
| Erlaubte Felder | nur solche, die etwas wenden; sie tragen einen Punkt |
| Aussetzen | wer keinen erlaubten Zug hat, setzt aus, der andere spielt weiter (eine Textzeile sagt es an) |
| Ende | das Brett ist voll oder keine Seite kann ziehen (auch bei freien Feldern) |
| Ergebnis | wer mehr Steine hat, gewinnt; bei Gleichstand ist es Remis |

Gegner: Leicht (gierig, 35 % Zufallszüge, Zurücknehmen erlaubt), Mittel (iterative Vertiefung bis Tiefe 4), Schwer (bis Tiefe 8 in einem
Budget von 400 ms, exakte Lösung ab 12 oder weniger freien Feldern); oder Zwei Spieler. Mittel und Schwer sind deterministisch.

## ⌨️ Steuerung

| Eingabe | Aktion |
| --- | --- |
| 🖱️ Klick / Tipp auf ein Feld mit Punkt | Stein setzen |
| **← → ↑ ↓** | Den Cursor über das Brett bewegen |
| **Leertaste** / **Enter** | Stein auf das Cursorfeld setzen · starten · fortsetzen · nochmal spielen |
| **Esc** / **P** | Pause / Fortsetzen |
| **U** | Zurücknehmen (nur Leicht) |
| **R** | Neues Spiel (fragt während eines Spiels erst nach) |
| **T** | Dunkles / helles Design umschalten (eigenständige Seite) |

Tastenkürzel werden ignoriert, solange du in ein Formularfeld tippst oder Cmd/Strg/Alt hältst. **R** bleibt *Neues Spiel*, daher öffnet sich
der **Regeln**-Dialog nur über seine Taste.

### 📱 Auf dem Handy

Tippe auf ein Feld mit Punkt, um einen Stein zu setzen. **Vollbild** im Spiel-Panel blendet alles außer dem Spiel aus, und **Regeln**
hat einen Abschnitt *Auf dem Handy* mit alldem.

## 🎯 Wertung und Statistik

Nur Spiele gegen die KI werden gewertet.

```
Sieg  = round(Basis × (1 + 2 × (deine Steine − seine Steine) ÷ 64)), höchstens 1 500
Remis = round(Basis ÷ 4)
```

| Stufe | Basis | Sieg (1 Stein Vorsprung – 64:0) | Remis |
| --- | --- | --- | --- |
| Leicht | 100 | 103 – 300 | 25 |
| Mittel | 250 | 258 – 750 | 63 |
| Schwer | 500 | 516 – 1 500 | 125 |

Eine Niederlage, vorzeitiges Beenden und Spiele zu zweit zählen 0 Punkte. Die arcadeweite Punktgrenze für Reversi ist 1 500 (ein Sieg auf
Schwer mit 64:0). **Beenden** schließt das Spiel nach einer Bestätigung auf der Seite ab (Ergebnis `finished`); die Ergebniskarte
sagt *Vorzeitig beendet*, und der Spielstand wird verworfen.

Die Statistikleiste zeigt **Punkte**, **Bestwert**, **Steine** (dunkel–hell), **Züge** und **Zeit**. Jedes beendete Spiel erfasst das
Kit unter `arcade.stats.reversi` (`best`, `plays`, `wins`, `totalScore`, `totalSeconds`, …).

## 💾 Automatisches Speichern und Fortsetzen

Die Sitzung besteht aus Gegner, deiner Farbe, dem Stellungsverlauf und der Spielzeit (Schlüssel `arcade.session.reversi`,
schema-versioniert). Ein strenger Validator weist alles Widersprüchliche ab, auch eine laufende Stellung, in der der Zugberechtigte
keinen erlaubten Zug hat. Gespeichert wird etwa einmal pro Sekunde, wenn die Seite verborgen wird und wenn das Spiel entladen wird,
aber erst nach dem ersten Zug. Nach dem Neuladen erscheint **Willkommen zurück** mit pausiertem Spiel; ist die KI am Zug, zieht sie
nach dem Fortsetzen genau einmal. Ein beendetes Spiel wird nie wiederhergestellt, kann also nie doppelt erfasst werden; **Verwerfen**
neben dem Hinweis *Automatisch gespeichert* löscht den Spielstand. Dein letzter Gegner und deine Farbe werden gemerkt (`reversi.setup`).

## 🧩 Einbindung in Arcade-Game-Center

```tsx
import { ReversiGame, ReversiDemo } from '@arcade/reversi';

<ReversiGame
  embedded                                   // Seitentitel ausblenden; das Portal zeigt ihn
  onGameOver={(score, info) => submitScore('reversi', score, info)}  // läuft bei Punkten > 0 und bei jedem Beenden ({ finished: true }, auch bei 0)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // jedes beendete Spiel
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<ReversiDemo active={cardIsVisible} />  // Demo-Modus für die Startseite
```

Beide Komponenten folgen dem gemeinsamen Vertrag `ArcadeGameProps` / `ArcadeDemoProps` aus `src/arcade/types.ts`.
Statusabbildung: `idle` vor dem ersten Spiel eines Besuchs (Startkarte), `running` während gespielt wird, `paused` bei Unterbrechung
(oder nach dem Wiederherstellen, oder solange die Bestätigung auf der Seite oder der Regeln-Dialog offen ist), `gameOver`, sobald das
Spiel ein Ergebnis hat.

## 🧪 Skripte

| Skript | Zweck |
| --- | --- |
| `npm run dev` | Vite-Entwicklungsserver |
| `npm run build` | Typprüfung (`tsc -b`) und Produktions-Build |
| `npm run preview` | Den Produktions-Build ausliefern |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (Logik- und Komponententests) |
| `npm run check` | lint → typecheck → test → build (das führt die CI aus) |
| `npm run sim:strength` | Stärketest der KI: Schwer schlägt Leicht zu ≥ 85 %, Mittel schlägt Leicht zu ≥ 65 % (nicht Teil von `check`) |

## 🏗️ Aufbau

```
src/
  arcade/                 mitgeliefertes Zoltan's-Arcade-Kit — hier nicht ändern (siehe dessen README)
  logic/                  reine Spielregeln, ohne React
    board.ts              Side, Board (64 Felder), initialBoard, flipsFor, legalMoves, counts
    game.ts               GameState, newGame, play: Wenden, Aussetzen, Spielende
    evaluate.ts ai.ts     statische Bewertung; α-β-Suche mit Endspiellöser (leicht / mittel / schwer)
    scoring.ts            reversiScore, humanOutcome, MAX_SCORE
    session.ts            Form des Spielstands und sein strenger Validator
    play.ts rng.ts        der Spiel-Reducer (Züge, KI, Zurücknehmen, Aufgeben); Zufallszahlen aus einem Seed
  components/             Board, DiscView (Scheiben- und Zahn-Darstellung), StaticBoard (Demo), Setup, DentalToggle
  hooks/useAITurn.ts      der Zug der KI, einmal pro Zug; Pause oder Dialoge brechen ihn ab
  rules.tsx               Abschnitte des Regeln-Dialogs und die Wende-Abbildung (Zahlen aus der Wertungsfunktion)
  demo/ReversiDemo.tsx    Demo-Modus für die Startseite
  ReversiGame.tsx         das einbettbare Spiel (ArcadeGameProps)
  i18n.ts                 Texte en / hu / de
  App.tsx                 eigenständige Seite: <ArcadeShell><ReversiGame/></ArcadeShell>
  main.tsx                Einstieg; lädt die gemeinsame arcade.css einmal
  index.ts                Paket-Einstieg für Arcade-Game-Center
```

## 🤝 Mitmachen

Siehe [CONTRIBUTING.md](./CONTRIBUTING.md), den [Verhaltenskodex](./CODE_OF_CONDUCT.md) und [SECURITY.md](./SECURITY.md).
Mitwirkende stehen in [CONTRIBUTORS.md](./CONTRIBUTORS.md), Änderungen in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ Lizenz

[MIT](./LICENSE) © 2026 Zoltán Dul

---

<p align="center">Mit ❤️ gemacht von Zoltán Dul · Teil von <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>

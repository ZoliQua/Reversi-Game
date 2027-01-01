# ⚫ Reversi

[English](README.md) · [Deutsch](README.de.md) · **Magyar**

Típusbiztos Reversi **React 18**, **Vite** és **TypeScript** alapokon: fordítsd át az ellenfél korongjait a 8×8-as táblán, három gépi
szint ellen vagy egy barát ellen. Aki nem tud lépni, passzol; a játék véget ér, amint egyik fél sem tud lépni; a játékmotor pedig
tiszta, teljesen tesztelt szabálymodul. A korongokat nemcsak a színük, hanem a mintájuk is megkülönbözteti. Önállóan is fut,
**és** a **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)** egyik játéka.

[![CI](https://github.com/ZoliQua/Reversi-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Reversi-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Tartalom

- [A Zoltan's Arcade család](#%EF%B8%8F-a-zoltans-arcade-család)
- [Funkciók](#-funkciók)
- [Gyors kezdés](#-gyors-kezdés)
- [Szabályok](#-szabályok)
- [Irányítás](#%EF%B8%8F-irányítás)
- [Pontozás és statisztika](#-pontozás-és-statisztika)
- [Automatikus mentés és folytatás](#-automatikus-mentés-és-folytatás)
- [Beágyazás az Arcade-Game-Centerbe](#-beágyazás-az-arcade-game-centerbe)
- [Szkriptek](#-szkriptek)
- [Felépítés](#%EF%B8%8F-felépítés)
- [Közreműködés](#-közreműködés)
- [Licenc](#%EF%B8%8F-licenc)

## 🕹️ A Zoltan's Arcade család

Minden játék önálló repó, amely a portálba is beépül. A mellékelt [`src/arcade/`](./src/arcade) készleten keresztül közös a dizájnrendszerük, a pontozásuk és a mentési formátumuk.

| Játék | Repó | Műfaj |
| --- | --- | --- |
| 🏠 **Arcade-portál** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Minden játék egy helyen, élő demók, statisztika, ranglista |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Fejtörő |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labirintus |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Stratégia |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Párbaj |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Ütős |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Lövöldözős |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Párbaj |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Rendezős |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Kártya |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logikai |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Kártya |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Kártya |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Kártya |
| ♟️ Dáma | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Stratégia |
| 🔳 Szudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logikai |
| 🖼️ Nonogram | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logikai |
| 🌓 **Reversi** (ez a repó) | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Stratégia |
| 🀫 Mahjong pasziánsz | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Logikai |
| 🔤 Szókitaláló | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Szójáték |
| ⭕ Malom | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Stratégia |
| 🎲 Kockapóker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Kocka |
| 🚀 Rakétavédelem | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Lövöldözős |

## ✨ Funkciók

- ⚫ **Klasszikus Reversi** 8×8-on: úgy tedd le a korongot, hogy ellenfél-korongok egyenes vonala (sor, oszlop vagy átló) átforduljon, akár több vonal egyszerre
- ⚖️ **Tisztességes végszabályok**: aki nem tud szabályosan lépni, passzol, és a másik folytatja; a játék véget ér, amint egyik fél sem tud lépni, akkor is, ha maradt üres mező; több koronggal nyer, aki többet birtokol
- 🤖 **Három gépi szint** (könnyű: mohó, néha véletlen lépéssel; közepes: 4 mély α-β keresés; nehéz: mélyebb keresés időkerettel és pontos végjáték-megoldó) vagy **két játékos** egy képernyőn; a gép körönként egyszer lép, folytatás után és a te passzod után is
- 🎨 **Színválasztás** a gép ellen (a sötét kezd; ha világos vagy, a gép nyit)
- ↩️ **Visszavonás** könnyű szinten
- 👁️ **Színvak-barát**: a sötét korongokon gyűrűk vannak, a világosak simák; a szabályos lépések pontok, az utolsó lépést sarokjelek mutatják; a passzt szöveg jelzi
- 🖱️ **Kattintás vagy koppintás** egy ponttal jelölt mezőre; minden mező valódi gomb
- 📱 **Telefonbarát**: a tábla 375 px szélesen is elfér vízszintes görgetés nélkül
- 📖 **Szabályok** gomb: cél (egy sort és egy átlót átfordító lépés ábrájával), a játék menete, a szabályok, a pontozás minden számmal, a fogas mód és telefonon az érintős vezérlés
- 🏁 **Idő előtti befejezés**: megerősítés után lezárja a játékot; a látható pontszámot rangsorolja (gyakorlatilag 0)
- ⛶ **Teljes képernyő**: a játék kitölti a képernyőt (iPhone-on teljes képernyős elrendezés; Megosztás → Főképernyőre elrejti a böngészősávokat)
- 🏆 **Egységes arcade-pontozás**: a gép elleni befejezett játék egyszer kerül rögzítésre; a Rekord, a játékszám és a győzelmek közösek a portállal; a kétjátékos játszma nem rangsorolt
- ⏸️ **Szünet** (P / Esc, vagy automatikusan, ha a lap elrejtődik) megállítja a játékot és az órát
- 💾 **Automatikus mentés és folytatás**: az állás túléli az újratöltést és a lap bezárását
- 🌗 **Sötét / világos téma**, minden arcade-játékkal közös (**T** billentyű)
- 🌍 **Három nyelv**: angol, magyar és német; váltás a felső sávban vagy a beállításokban (linkátadáshoz `?lang=en|hu|de` is)
- 🦷 **Fogas mód**: „Fogas mód” / "Dental mode" / „Zahnmodus” kapcsoló a beállításokban, alapból kikapcsolva (vagy `?dental=1`), az egész arcade-ban közös: a világos korongok ép fogak, a sötétek szuvas, csorba fogak, a tábla klinikakék lesz; csak megjelenítés
- 🤖 **Bemutató mód** (`<ReversiDemo />`): néhány véletlen nyitólépés után a közepes gép játszik önmaga ellen a valódi motoron
- ⌨️ **Billentyűzet-első és akadálymentes**: a nyilak egy kurzort mozgatnak a táblán, minden mezőnek van felirata (`3. sor, 4. oszlop, üres, szabályos lépés`)
- 🧪 **Tesztelt**: a motor (átfordítás, passz, játékvég), a gép, a pontozás, a mentés ellenőrzője, a passz-felirat, a bemutató és a komponensek viselkedése; az `npm run sim:strength` ellenőrzi, hogy a magasabb szintek tényleg többet nyernek

## 🚀 Gyors kezdés

**Node ≥ 20** és npm szükséges.

```bash
git clone https://github.com/ZoliQua/Reversi-Game.git
cd Reversi-Game
npm install
npm run dev          # http://localhost:5173
```

Éles build: `npm run build && npm run preview`. A build relatív elérési utakat használ, ezért a `dist/` bármelyik almappából kiszolgálható.

## ⚫ Szabályok

| | |
| --- | --- |
| Tábla | 8×8; mindkét fél két koronggal indul a közepén |
| Első lépés | a sötét; a gép ellen te választod a színed, és ha világos vagy, a gép nyit |
| Egy lépés | tégy le egy korongot egy üres mezőre úgy, hogy közte és egy saját korongod között legalább egy egyenes vonalban (sor, oszlop vagy átló) ellenfél-korongok álljanak; minden ilyen sor átfordul |
| Szabályos mezők | csak azok, amelyek fordítanak valamit; ponttal vannak jelölve |
| Passz | aki nem tud szabályosan lépni, passzol, a másik folytatja (szövegsor jelzi) |
| Vége | megtelt a tábla, vagy egyik fél sem tud lépni (üres mezők mellett is) |
| Eredmény | több koronggal nyer, aki többet birtokol; egyenlő számnál döntetlen |

Ellenfelek: Könnyű (mohó, 35 % véletlen lépés, visszavonás engedett), Közepes (iteratív mélyítés 4-es mélységig), Nehéz (legfeljebb
8 mélység 400 ms-os időkereten belül, 12 vagy kevesebb üres mezőnél pontos megoldás); vagy Két játékos. A közepes és a nehéz gép determinisztikus.

## ⌨️ Irányítás

| Bevitel | Művelet |
| --- | --- |
| 🖱️ Kattintás / koppintás egy ponttal jelölt mezőre | Korong lerakása |
| **← → ↑ ↓** | A kurzor mozgatása a táblán |
| **Szóköz** / **Enter** | Korong lerakása a kurzor mezőjére · indítás · folytatás · új játszma |
| **Esc** / **P** | Szünet / folytatás |
| **U** | Visszavonás (csak könnyű szinten) |
| **R** | Új játék (játék közben előtte rákérdez) |
| **T** | Sötét / világos téma váltása (önálló oldalon) |

A gyorsbillentyűket figyelmen kívül hagyja, ha űrlapmezőbe írsz, vagy Cmd/Ctrl/Alt-ot tartasz. Az **R** marad az *Új játék*, ezért a
**Szabályok** ablak csak a gombjával nyílik.

### 📱 Telefonon

Koppints egy ponttal jelölt mezőre a korong lerakásához. A Játék panel **Teljes képernyő** gombja minden mást elrejt, a
**Szabályok** ablakban pedig *Mobilon* szakasz írja le mindezt.

## 🎯 Pontozás és statisztika

Csak a gép elleni játszmák kerülnek ranglistára.

```
győzelem  = round(alap × (1 + 2 × (a te korongjaid − az övéi) ÷ 64)), legfeljebb 1 500
döntetlen = round(alap ÷ 4)
```

| Szint | Alap | Győzelem (egykorongos előny – 64–0) | Döntetlen |
| --- | --- | --- | --- |
| Könnyű | 100 | 103 – 300 | 25 |
| Közepes | 250 | 258 – 750 | 63 |
| Nehéz | 500 | 516 – 1 500 | 125 |

A vereség, az idő előtti befejezés és a kétjátékos játszma 0 pontot ér. A Reversi arcade-szintű pontplafonja 1 500 (egy nehéz 64–0-s
győzelem). A **Befejezés** az oldalon megjelenő megerősítés után ér véget a játéknak (kimenet: `finished`); az eredménykártyán
*Idő előtt befejezve* áll, a mentés pedig elvetésre kerül.

A statisztikasáv a **Pont**, a **Rekord**, a **Korongok** (sötét–világos), a **Lépések** és az **Idő** értékét mutatja. Minden befejezett
játékot a készlet rögzít az `arcade.stats.reversi` kulcs alatt (`best`, `plays`, `wins`, `totalScore`, `totalSeconds`, …).

## 💾 Automatikus mentés és folytatás

A munkamenet az ellenfél, a színed, az állástörténet és a játékidő (kulcs: `arcade.session.reversi`, séma-verziózott). Egy szigorú
ellenőrző minden következetlen mentést elutasít, azt az élő állást is, amelyben a soron következőnek nincs szabályos lépése.
Nagyjából másodpercenként, a lap elrejtésekor és a játék megszűnésekor mentődik, de csak az első lépés után. Újratöltés után az
**Üdv újra!** kártya látszik, a játék szünetel; ha a gép következik, a folytatás után pontosan egyszer lép. A befejezett játékot soha nem
állítja vissza, így nem rögzíthető kétszer; az *Elmentve* jelvény melletti **Elvetés** törli a mentést. Az utolsó ellenfelet és színt
megjegyzi (`reversi.setup`).

## 🧩 Beágyazás az Arcade-Game-Centerbe

```tsx
import { ReversiGame, ReversiDemo } from '@arcade/reversi';

<ReversiGame
  embedded                                   // az oldalcím elrejtése; a portál mutatja
  onGameOver={(score, info) => submitScore('reversi', score, info)}  // 0-nál több pontos játékok és minden Befejezés ({ finished: true }, 0-nál is)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // minden befejezett játék
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<ReversiDemo active={cardIsVisible} />  // bemutató mód a nyitóoldalon
```

Mindkét komponens a közös `ArcadeGameProps` / `ArcadeDemoProps` szerződést követi (`src/arcade/types.ts`).
Állapotok: `idle` egy látogatás első játéka előtt (Indítás kártya), `running` amíg játszol, `paused` szünet alatt (vagy
visszaállítás után, vagy amíg az oldalon megjelenő megerősítés vagy a Szabályok ablak nyitva van), `gameOver`, amint a játéknak
eredménye van.

## 🧪 Szkriptek

| Szkript | Cél |
| --- | --- |
| `npm run dev` | Vite fejlesztői szerver |
| `npm run build` | Típusellenőrzés (`tsc -b`) és éles build |
| `npm run preview` | Az éles build kiszolgálása |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logikai és komponenstesztek) |
| `npm run check` | lint → typecheck → test → build (ezt futtatja a CI) |
| `npm run sim:strength` | A gép erősségének ellenőrzése: a nehéz ≥ 85 %-ban veri a könnyűt, a közepes ≥ 65 %-ban (nem része a `check`-nek) |

## 🏗️ Felépítés

```
src/
  arcade/                 a mellékelt Zoltan's Arcade készlet — itt ne szerkeszd (lásd a README-jét)
  logic/                  tiszta játékszabályok, React nélkül
    board.ts              Side, Board (64 mező), initialBoard, flipsFor, legalMoves, counts
    game.ts               GameState, newGame, play: átfordítás, passz, játékvég
    evaluate.ts ai.ts     statikus értékelés; α-β keresés végjáték-megoldóval (könnyű / közepes / nehéz)
    scoring.ts            reversiScore, humanOutcome, MAX_SCORE
    session.ts            a mentés alakja és szigorú ellenőrzője
    play.ts rng.ts        a játék reducere (lépés, gép, visszavonás, feladás); seedelt véletlenszámok
  components/             Board, DiscView (korong- és fogbőr), StaticBoard (bemutató), Setup, DentalToggle
  hooks/useAITurn.ts      a gép lépése, körönként egyszer; szünet vagy ablak törli
  rules.tsx               a Szabályok ablak részei és az átfordítás ábrája (a számok a pontozó függvényből)
  demo/ReversiDemo.tsx    bemutató mód a nyitóoldalon
  ReversiGame.tsx         a beágyazható játék (ArcadeGameProps)
  i18n.ts                 en / hu / de szövegek
  App.tsx                 önálló oldal: <ArcadeShell><ReversiGame/></ArcadeShell>
  main.tsx                belépési pont; egyszer tölti be a közös arcade.css-t
  index.ts                csomag-belépési pont az Arcade-Game-Center számára
```

## 🤝 Közreműködés

Lásd: [CONTRIBUTING.md](./CONTRIBUTING.md), a [Magatartási kódex](./CODE_OF_CONDUCT.md) és a [SECURITY.md](./SECURITY.md).
A közreműködők listája a [CONTRIBUTORS.md](./CONTRIBUTORS.md)-ben, a változások a [CHANGELOG.md](./CHANGELOG.md)-ben találhatók.

## ⚖️ Licenc

[MIT](./LICENSE) © 2026 Dul Zoltán

---

<p align="center">❤️-tel készítette Dul Zoltán · a <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a> része</p>

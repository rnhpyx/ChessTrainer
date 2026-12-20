# ChessTrainer

**Couch to chess play. Never too late to start.**

ChessTrainer is a local-first training app for players who want to study seriously. Its six-track curriculum moves from rules into tactics, calculation, positional play, endgames, openings, and tournament habits. Games can be played against Stockfish or imported as PGNs for engine review.

Created by [T. K. Martin Tsui](https://www.linkedin.com/in/t-k-martin-tsui/).

## Run the standalone Windows app

Each update to `main` builds the standalone Windows app automatically. Download the `ChessTrainer-Windows` artifact from the latest [GitHub Actions build](https://github.com/rnhpyx/ChessTrainer/actions/workflows/windows-exe.yml). The artifact includes the executable, a complete source archive, a web edition archive, and `SHA256SUMS.txt`. The Rust executable contains the interface, chess rules library, and Stockfish engine. It opens ChessTrainer in your default browser and serves it from your computer only. Keep the console window open while using the app; close it to stop the local server. No Node.js or separate asset folder is needed.

To check a downloaded file, compare its SHA-256 digest with the corresponding entry in `SHA256SUMS.txt`. This confirms the file matches the build artifact when the manifest is trusted. A checksum published beside a file does not by itself prove who created it; stronger publisher verification requires signed releases or build attestations.

## Install on a phone or computer

Open [rnhpyx.github.io/ChessTrainer](https://rnhpyx.github.io/ChessTrainer/) in Chrome or Edge. On Android, open the ⋮ menu and choose **Install and create shortcut**, then **Install**. On a computer, use the install icon in the address bar. The installed app opens full-screen with its own icon. Progress is stored on each device separately.

### Offline use

After one visit with internet, the whole app, including the Stockfish engine, is saved on the device. Lessons, puzzles, practice games, live evaluation, move review and game review then work with no connection, and progress keeps saving. The header shows **Ready offline** once everything is saved and **Offline · progress saves** when there is no connection. On a weak connection the saved copy is used after three seconds, so the app does not hang. Updates download automatically the next time the device is online.

## Build from source

With Rust installed, run:

```sh
cargo build --release --locked
```

The standalone executable is `target/release/ChessTrainer.exe` on Windows.

For web development, install Node.js and run:

```sh
npm start
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). The browser worker and WebAssembly engine need an HTTP server; do not open `index.html` as a `file://` URL. Stockfish, chess.js, legal move handling, game records, and analysis run on the device. Google Fonts are optional; the app falls back to local system fonts.

## Training tools

- 33 study modules across foundations, tactical patterns, calculation, positional play, endgames, openings, and competition
- Tactical positions that ask you to calculate a concrete move
- A dark layout with a brown (default) or blue board, chosen with the Board picker under the board, with player bars above and below the board, modeled on mainstream online chess sites so moving on to them feels familiar
- A live evaluation bar beside every board (practice games, puzzles, and the lesson board) that updates after each move, so you see how a move shifts the advantage immediately instead of waiting for post-game review
- An **Auto confirm moves** toggle: on, a move is played as soon as you make it; off (the default), the move is only previewed so you can watch the evaluation bar and points change, then confirm it (button or Enter) or try another move (Cancel or Escape)
- A live material count for each player (pawn 1, knight 3, bishop 3, rook 5, queen 9), with captured pieces and the point difference shown next to the player who is ahead
- Live practice feedback after each move: a fast engine grade, best alternative, and the opponent’s strongest reply with its likely consequence
- Stockfish 19 practice with a 0–4,000 target slider in 100-point steps; level 0 makes random legal moves, low targets use a practice handicap, and targets above the engine ceiling are capped
- Post-game review of best moves, the opponent’s strongest reply, the line actually played, and evaluation swings
- PGN import for games from tournaments or other chess sites
- Review depth options of 12, 16, or 20 plies
- Optional 5+0, 10+0, 15+10, and 30+0 training clocks with correct timeout handling
- Browser-local progress and game history

The strength slider is a training aid, not an official human Elo scale. Level 0 makes random legal moves and is not a calibrated Elo rating. From 100 through 1,300, ChessTrainer uses Stockfish Skill Level 0 plus randomized legal moves as a practice handicap; those targets are not calibrated ratings. From 1,320 through 3,190, the bundled Stockfish uses its UCI_Elo strength limit, which is an approximate engine rating. Targets from 3,200 through 4,000 all use the engine ceiling of about 3,190. In practice, after each move Stockfish quickly compares the position before and after the move and shows a grade, an alternative, and its strongest reply. The player's clock pauses for this quick estimate; deeper game review is still available afterward. These fast estimates are not as deep as full post-game analysis. After completing a lesson, the lesson page points to the next step: solve the tactics set, then play and review a game. Stockfish search can expose tactical and strategic errors, but no engine review or curriculum can promise 2800 Elo. Tournament experience, human coaching, and a sustained study plan remain important.

The default review analyzes every move for the selected side and may take time on longer games. Deeper searches take longer. Evaluation gaps and suggested continuations are engine estimates, not proofs of a forced win. Tablebases or exhaustive proof are needed for some exact endgame claims.

## Authorship, ownership, and licenses

ChessTrainer’s project-specific work includes its curriculum and puzzles, interface, game-review logic, Stockfish UCI adapter, local web server, and Rust executable wrapper. This work is maintained as the ChessTrainer project by **rnhpyx**; the author is [T. K. Martin Tsui](https://www.linkedin.com/in/t-k-martin-tsui/). The project-specific code is under the MIT + NO CLAUDE License (MITNC-1.0, SPDX `LicenseRef-MITNC-1.0`) in [`LICENSE`](LICENSE): MIT-style terms for everyone except Anthropic, PBC, its affiliates, and its automated systems, which are granted no rights. Redistributed copies or substantial portions must keep the copyright notice, the permission notice, and Section 2 of the license. MITNC-1.0 is source-available, not OSI open source.

ChessTrainer also bundles software written by other people. We do not claim authorship or ownership of those components, and the MITNC-1.0 license does not replace their licenses: Stockfish.js / Stockfish is GPL-3.0, and chess.js is BSD-2-Clause. The web edition can request DM Sans and DM Mono from Google Fonts while online; those font files are not bundled in this repository. See [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md) for component versions, upstream sources, and license-file locations.

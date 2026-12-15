# double-take-spot-the-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/helloworld-x3/double-take-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/helloworld-x3/double-take-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Double Take is a hand-drawn-by-code spot-the-difference game: six procedurally
painted scenes, from a seaside town at sunset to a lantern-lit night market,
each shown as a pair of near-identical pictures hiding a growing set of small
changes. Click either picture to mark a find, watch the remaining counter,
spend a hint when you are stuck, and beat the clock for a three-star finish.
No libraries, no assets, no network requests: every scene is painted with
Canvas code and every sound is synthesized with WebAudio.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser. To produce the
submission dossier the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How to play

- Pick a level on the level-select screen; later scenes hide more differences.
- Click a spot on either picture where the two disagree. A correct find rings
  both pictures and ticks the counter down; a wrong click costs time and points.
- Press `H` or the Hint button to pulse one unfound difference (limited uses).
- Press `R` to restart a level and `Esc` to return to level select.
- Finish fast and accurately for three stars; progress is kept between visits.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>

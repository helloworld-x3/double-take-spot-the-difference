# Double Take — Spot the Difference

A hand-written spot-the-difference game. Every scene is painted live with
Canvas 2D code — there are no image files, no libraries and no network
requests. Sound effects are synthesized with WebAudio.

## How to play

Open `index.html` in a desktop browser (it also works from `file://`).
Six scenes, 45 differences total. Click either the Original or the Twin
to mark a change. Wrong clicks cost 5 seconds; hints (H) spotlight one
remaining difference for 50 points. Clear a scene to unlock the next;
progress and best scores are kept in `localStorage`.

Keyboard: `H` hint · `R` restart · `Esc` back · `1–6` pick a level ·
`Enter`/`Space` confirm · `L` level select · `M` mute.

## Layout

- `index.html` — page shell, styles, HUD and dialog markup
- `src/audio.js` — tiny WebAudio synth (chimes, buzzes, fanfare)
- `src/draw.js` — shared painting helpers (gradients, trees, scatter…)
- `src/scenes-a.js` — Seaside Sunset, Forest Camp, City Café painters
- `src/scenes-b.js` — Farm Morning, Snowy Cabin, Night Market painters
- `src/levels.js` — level catalogue; each difference is a labelled circle
- `src/ui.js` — screens, level cards, HUD, result dialog
- `src/game.js` — state machine, rules, timer, renderer, particles
- `src/input.js` — pointer + keyboard handling

Scenes are painted in a fixed 560×420 logical space and scaled for
devicePixelRatio, so they stay crisp at any window size. Each painter
takes a `twin` flag: `false` paints the Original, `true` plants that
level's differences at the coordinates listed in `levels.js`.

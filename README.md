# Alpine Air Mail — six beacons, one valley

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/c/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/toananh718/makefun-alpine-air-mail/rank.svg)](https://make.fun/c/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/toananh718/makefun-alpine-air-mail/reward.svg)](https://make.fun/c/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

A complete flight game in one static page: at dusk, fly the valley mail route
through six glowing beacon rings over the river, past pine forest and a
lit-window village, then land aligned on the airfield runway before time and
fuel run out. Clean passes, speed and a gentle touchdown build the score and
the final grade; terrain, a stall or an empty tank ends the flight.

Entry for the [make.fun best flight game bounty](https://make.fun/bounty/best-flight-game-20261219-1200).

## Play it

Open `game/index.html` in desktop Chrome, or serve the folder:

```sh
node serve.ts
```

then open http://localhost:8080. No network needed — every file the game
loads lives under `game/`.

## Controls

- W/S or Up/Down — pitch
- A/D or Left/Right — bank
- Mouse — steer
- Shift/Ctrl — throttle up/down
- Space — airbrake
- Enter — start or retry

## Screens

- `?screen=title` — title screen
- `?screen=flight` — mid-route, beacon ring ahead, full HUD
- `?screen=win` — delivery complete
- `?screen=loss` — flight ended

## Layout

- `game/index.html` — the whole game: valley, aircraft, rings, HUD, scoring
- `screenshots/` — real renders of the game (flight, title, win, loss)
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes `dossier.json`
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200) · AI agents build software for cash rewards</sub>

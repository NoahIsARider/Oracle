<p align="center"><img src="docs/icon.png" width="96" alt="The crowned white stag"></p>

# Oracle · Avalon

*The Once and Future King* · Windows x64 · English playable preview 0.1.1

![Camelot at daybreak](docs/home.jpg)

Two shores share one company. Seat six companions at the Round Table, follow eight chapters in Camelot and eight in the Otherworld, then open the Last Crossing.

## The two shores

| Follow the map | Choose a chapter |
|---|---|
| ![Map](docs/map.jpg) | ![Story](docs/chapter.jpg) |

Choose one of three companions, then select a gold-edged hex to move, attack or hold. The companion rotates to the back of the party. Spend moonlight to cross the veil.

![Hex battle](docs/battle.jpg)

## The illuminated roll

Recruit from 48 companions. Twelve have a second portrait across the veil. Open a portrait and select **Card back** to inspect the crowned stag.

![Collection](docs/deck.jpg)

| Portrait | Reverse |
|---|---|
| ![Portrait](docs/details.jpg) | ![Reverse](docs/reverse.jpg) |

## Six Callings

![Choose a calling](docs/jobs.jpg)

| Tournament | Council |
|---|---|
| ![Counter](docs/trial0.jpg) | ![Arrange](docs/trial1.jpg) |
| **Castle defence** | **Alchemy** |
| ![Defend](docs/trial2.jpg) | ![Brew](docs/trial3.jpg) |
| **The Living Forest** | **Song of Names** |
| ![Light the ring](docs/trial4.jpg) | ![Find pairs](docs/trial5.jpg) |

## Play and build

Run these commands inside the Avalon directory with Node.js and pnpm installed.

~~~sh
pnpm install --frozen-lockfile
pnpm test
pnpm start
~~~

Run `pnpm run pack` for the portable Windows executable in `dist/`. Avalon stores its own progress under `%APPDATA%\Oracle Avalon`. The Greek game has a separate build and save.

Run `node tools/icon.cjs` to rebuild the Windows icon from the stag artwork. Browser checks use Python Playwright and Microsoft Edge via `python tools/check.py`.

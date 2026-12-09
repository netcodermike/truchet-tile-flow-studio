# Truchet Tile Flow Studio

Rotate arc tiles to connect paths and inspect shared edges, open chains, and closed loops.

[Open the browser app](https://surfingcoder.com/apps/truchet-tile-flow-studio/)

![Browser capture of the working app](docs/demo.webp)

Click or keyboard-activate any tile to rotate it by a quarter turn. Use the highlight menu to follow an individual loop or open chain. Fade open chains to reveal the closed loops, then compare with the counts below the board.

Tab enters the tile board once. Use the arrow keys to move between tiles and press Space or Enter to rotate one. Undo and Redo step through rotations until the pattern is reset or replaced.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.

# Tic Tac Toe

Browser version of [Tic-tac-toe](https://en.wikipedia.org/wiki/Tic-tac-toe) against the computer, built with HTML, SCSS
and JavaScript, bundled with webpack. [Play it here](https://kuimetra.github.io/tic-tac-toe/).

## How to play

Enter your name, then take turns with the computer to place marks on a 3×3 board. The first to get three in a row,
column or diagonal wins. Whoever starts a round plays crosses, and you and the computer take turns starting.

A win is worth one point, and a draw gives one point to each side.

## Features

- Three computer levels
- The chosen level is saved between visits
- Keyboard controls: `Tab` to move between squares, `Enter` or `Space` to place a mark

## Project structure

```
src/index.html        page markup
src/favicon.ico       icon
src/scss/             layout, colours and animation
src/js/index.js       rounds and turns
src/js/game.js        game state and winning sequences
src/js/ai.js          computer player
src/js/ui.js          drawing on the page
docs/                 production build, served by GitHub Pages
webpack.config.js     build setup
```

## Run locally

Clone the repo and open `docs/index.html` in a browser.

To work on the code, install [Node.js](https://nodejs.org), then run:

```bash
npm install
npm run serve
```

`npm run build` writes the production build to `docs/`.

---

Updated with the help of [Claude Code](https://claude.com/claude-code) (Claude Sonnet 5.6).

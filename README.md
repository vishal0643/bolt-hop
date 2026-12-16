# Bolt Hop
Open `index.html` (folder version) or `dist/bolthop.html` (single file) in any browser. No install, no internet needed.

## Files
- `css/style.css` - all styling (colors are tokens at the top)
- `js/config.js` - game name, Blogger blog + label, prices, platform, season dates, stage themes
- `js/core/` logic (rules + solver), save, audio
- `js/data/` robots + block themes
- `js/game/` 3D scene + game controller, `js/ui/` screens + tutorial
- `levels.txt` - ALL levels as plain text, 20 per stage (add yours at the end). `levels/levels.js` is a generated offline copy.
- `logo.png` - put your transparent logo here (same folder as index.html); a text logo shows if it is missing

## Adding levels
Edit `levels.txt`. When hosted on a web server the game reads it live. When opened by double-click (browsers block reading files), run `node tools/build.cjs` to refresh the built-in copy. A level without `limit=` gets par + 2 moves automatically.

## Level text
Rows of letters, one letter per block. Blank line = next level. Header line optional: `# Name | limit=10 | par=8`
`b` block, `a` cracked, `c` hole, `s` start, `g` battery, `e` core, `o` coin, `x`/`y` spikes (odd/even moves), `1-4` portal pairs.

## Blogger levels
Publish a post with label `bolthop-levels` whose body is level text. It appears under Community. Set blog URL in `js/config.js`.

## Controls
Tap a tile NEXT to the robot, or d-pad / WASD / arrows. Z undo, R restart, H hint (1 power), Space = GO in plan mode.

## Assets folder
Put your `Assets/` folder (Back.png, Coin.png, ... Logo.png, Loading.png) next to `index.html`. File names are case-sensitive on web hosts. Coin, power and Cup get their black backdrop removed automatically when the game runs from a web host or the single file `dist/bolthop.html`.
## Level maker
Menu > My levels > New level. Tap or drag to paint, Test (clear it once), Save, then Share to copy the text for a Community post. Levels are stored in the normal levels.txt text format.

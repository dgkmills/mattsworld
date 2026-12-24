# Matt's World
Matt's clubhouse. Plain files, nothing to install: double-click `index.html` to look (YouTube and offline use need the real website).

- `js/lines.js`: everything the characters say. After changing a line run `python tools/make-voices.py`.
- `js/tv.js`: his channel. New videos show up by themselves through `_redirects` (Netlify only).
- `js/myart.js`: his real drawings (pictures in `img/art/`). `js/mygames.js`: Roblox games he made (set `on: 1` to show one).
- `2025/`: the site as it was in 2025, opened from the magic castle (`js/then.js`).
- `js/art.js`: all drawings. Biscuit, Snap and the Sock Bandit are our own characters.
- `js/room.js` (his room, SHOP and WEAR lists), `paint.js`, `comic.js`, `detective.js`, `arcade.js`, `blocks.js`, `island.js`, `grownups.js`.
- After changing pictures or voices that keep the same name, raise the number in `service-worker.js` (`mattsworld-v4`).
- His saved things live only in the browser. Backup: the gear button, then "Save a copy".

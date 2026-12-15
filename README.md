# GIC Guide – Black Matter Planner

A fan-made helper for the **Black Hole (Black Matter) shop** in *Galaxy Idle Clicker*.
It shows the shop in the same layout as the game, tells you what is unlocked, what each upgrade costs at your Supernova count, and **which upgrade to buy next**.

**Open it here:** https://rmanzanas.com/GICguide/ (nothing to install)

---

## ⚡ Quick start (60 seconds)

1. Open the link above.
2. In the top bar, write **your numbers from the game**:

   | Box | What to write |
   |---|---|
   | **Big Bangs** | How many Big Bangs you have done (`0` if none) |
   | **Supernovas** | How many Supernova Collapses you have done |
   | **Black Hole Journey #** | The number on the Black Hole banner in the game ("Black Hole Journey **#8**") |
   | **Bonus BM** | Leave `0`. Only change it if the Black Matter you have in the game is *higher* than the Journey number |

3. Look at the **shop**. The tile with the **pulsing gold border and "▶ BUY NEXT"** is what to buy first.
4. Buy it in the game, then **click that tile** (or the **Next to buy** card on the right) in the app. It turns green and the gold marker moves to the next one.
5. When you travel through the Black Hole, press **"Next Black Hole ▶"** (the gold button next to the Black Hole Journey banner) and pick **keep all / keep some / start fresh** (it suggests one). Repeat from step 3.

That's it. Everything else below is optional.

---

## Screenshots

**Shop tab** – same layout as the game. Green tiles are marked as bought, gold tiles are already permanent, red ones are locked, and the pulsing gold tile is what to buy next. The right side shows your buy order and budget.

![Shop tab: the Black Hole shop with three upgrades bought and the next one highlighted](docs/shop.png)

**Costs form** – fix any price or unlock level when your game shows something different. Green borders are values confirmed in a real game, gold ones are edited by you.

![Costs form: table of costs and unlock levels per Supernova](docs/costs.png)

**On a phone or a narrow window** – the shop becomes 2 columns and a coloured stripe on each tile shows its category.

<img src="docs/phone.png" alt="Phone layout of the shop tab" width="320">

---

## How to read the shop

The shop uses the **same 4 columns × 9 rows as the game**: *Resources QoL* (column 1), *General QoL* (columns 2 and 3), *Multipliers* (column 4).

| Tile looks like | Meaning |
|---|---|
| 🟦 Blue | Unlocked, not bought yet |
| 🟩 Green | You marked it as bought |
| 🟨 Gold, "Permanent – free" | Already permanent thanks to your Supernovas, costs 0 |
| 🟥 Red with a lock | Locked. The text says why (for example *"2 more Black Hole Travels"* or *"Reach Supernova Collapse #4"*) |
| ✨ Pulsing gold + **BUY NEXT** | The next thing to buy |
| Pulsing red + **NEED n MORE BM** | It is next, but you don't have enough Black Matter |
| Purple number in the corner | Its position in your buy order |

The **circle** on each tile is the Black Matter cost. Its border colour shows how trustworthy the number is:

- 🟢 **green** – confirmed by a player (hover it to see how many)
- 🟡 **gold** – you edited it yourself
- 🔵 **blue** – taken from the wiki
- ⚪ **dashed** – unverified guess (Big Bang prices)

On tiles with an extra condition (for example *"Reach Hell in SN4"*) there is a small checkbox: tick it when you have met the condition.

---

## Features

### Shop tab
- **Black Matter** (top bar) = your Journey number + Bonus BM.
- **Next to buy / Plan for this run** (right side): the buy order with a budget bar, so you can see if you are over budget.
- Buttons under the plan:
  - **Mark plan bought** – ticks everything in the plan that fits your Black Matter.
  - **↶ Undo** (or **Ctrl+Z**) – takes back your last change: buying or unbuying, *Mark plan bought*, *Clear bought* and even *Travel*. It remembers the last 50 changes while the page is open.
  - **Clear bought** – unticks everything.
  - **Save as my build** – saves the upgrades you ticked, *in the order you ticked them*, for your current Big Bang / Supernova / Journey.
  - *(Next to the Journey banner)* **Next Black Hole ▶** – opens a window for the next Black Hole, where you choose what to do with your upgrades: **keep all**, **keep only some** (tick the ones to keep), or **start fresh**. It compares what you own with the plan for the next Journey and suggests one of the three, and it shows what to buy next with the Black Matter that is left over. Nothing changes until you press *Travel*.
- **Click the "Next to buy" card** – marks that upgrade as bought, same as clicking its tile.
- **✎** on a tile (small pencil, bottom-right): fix that upgrade's **cost** or **Journey needed** if your game shows something different.
- **hide locked** (top bar): hides all locked tiles.
- **Unlocking soon** (sidebar): upgrades that open within the next 3 Journeys, so you know what to save Black Matter for.

#### Keyboard shortcuts
| Key | What it does |
|---|---|
| **Tab** | Move between tiles (locked ones are skipped) |
| **Enter** or **Space** | Buy / unbuy the tile you are on |
| **N** | Mark the "Next to buy" upgrade as bought |
| **Ctrl+Z** | Undo |

The shortcuts do nothing while you are typing in a box.

Where does the plan come from? In this order:
1. **Your own saved build** (it also carries forward to later Journeys until you save a new one).
2. The **wiki guide** (only for Supernova 0, Journeys 1–10).
3. **My guess** ranking (shown as "my guess (no build saved)"). This is the weakest option, so save your own builds.

### Costs form tab
A table of every upgrade: **BM cost** and **Journey needed** per Supernova (0–7).
- Pick the **Big Bang #** and which **Supernova column** to see (current one, a specific one, or all).
- **Type a number** to correct it. **Clear the cell** to go back to the wiki value.
- *Journey needed* carries forward to later Supernovas until you set a new one. Costs don't, so set each Supernova separately.
- By default only rows that matter for you are shown. Tick **show all upgrades** to see everything.

This is where you add Big Bang prices when you see them in your game.

### My builds tab
Your saved builds, plus the wiki's builds for Journeys 1–10 with a **"copy to my builds"** button.

### Reference tab
Supernova requirements, Supernova Essence perks, the Big Bang 1 preview (keep / get / improved / reset) and the wiki's Light Years table.

### Data tab (saving)
- Your progress is saved **automatically in your browser**. Nothing is uploaded anywhere.
- **Download backup / Import backup**: move your data to another device or keep a safe copy.
- **Save to file… / Open data file…**: writes every change to a file on your PC. Works in Chrome and Edge. In **Brave** first turn on `brave://flags/#file-system-access-api` and restart the browser.

> ⚠️ Clearing your browser's site data deletes your progress. Download a backup now and then. If your browser blocks saving completely (some private windows do), a red bar appears at the top to tell you.

**Safe to import anything:** loading a backup checks every value first, so a broken or edited file can't crash the page. Wrong values are dropped or fixed, and the app asks before it replaces your data.

#### Use it like an app (optional)
On the live site, Chrome, Edge and Brave offer an **Install** button in the address bar. It then opens in its own window. After the first visit it also opens **offline**, and it always loads the newest version when you are online.

---

## Help everyone: share your corrections

The wiki is incomplete, and the game changes some costs and unlock levels as you go through Supernovas and Big Bangs. If your game shows something different from the app:

1. Fix it with the **✎** pencil on the tile (or in the **Costs form**). It works for you immediately.
2. To share it, press **"Share this value on GitHub"** in that same ✎ window. It opens a pre-filled GitHub issue (you need a free GitHub account). Or go to **Data → Share your corrections → Show my corrections → Report on GitHub** to send everything you changed at once.
3. Confirmed values go into [`js/corrections.js`](js/corrections.js) and then show up as **green** for every player, with a count of how many players confirmed them.

Nothing is sent anywhere until you press the GitHub link. You can also add lines to `js/corrections.js` yourself with a pull request.

---

## Good to know (limits)

- **Black Matter = Journey number** is confirmed for the Journeys I could check. If your game shows more, use *Bonus BM*.
- **Your game's unlock levels can be lower than the wiki's.** In Big Bang 1, Supernova 3, Journey 8 several upgrades were already open that the wiki says need a higher Journey (for example *x2 Prisoners/Citizens/Garbage*, *Decrease Enemy Shields*, *Electric Lasers*). Those are recorded for **Big Bang 1 / Supernova 3**. Everywhere else the app uses the wiki, so if a tile is locked in the app but open in your game (or the other way round), fix it with ✎ in the Costs form. Your fix then carries forward to later Supernovas.
- **Big Bang prices and unlocks are unknown** (only "Safe Mode at Journey 1" is confirmed). Fill them in as you see them.
- **Journey 11 and later:** there is no public guide, so the suggested order is a guess. Save your own builds.
- **Area Skip** and **Extra Orbs** have no known unlock Journey.
- The **Light Years needed** per Journey changes with your Supernova count. There is a small box in the Shop sidebar where you can write the number your game shows.
- "Permanent after Supernova N" comes from the wiki.

## Sources and disclaimer
Fan-made, **not affiliated with the game or its developer**. Data comes from the community wiki (gic.game-vault.net), Steam community posts, and the author's own game. Artwork here is original; icons are emoji. Fonts: Press Start 2P and Pixelify Sans (Google Fonts, SIL OFL).

## For developers
Plain HTML/CSS/JS, no build step: `index.html`, `css/style.css`, `js/data.js` (wiki game data), `js/corrections.js` (player-confirmed values, the file to improve), `js/app.js` (logic), `assets/`, plus `manifest.webmanifest` and `sw.js` for the installable/offline mode (network-first, so updates show up straight away). All outside data (storage, imports, the URL) goes through `cleanState()` in `js/app.js`. Open `index.html` directly or serve the folder with any static host.

# Woodworking Reflection: The Barnaby Wars

A parody anime gacha game built from a very long email thread about a woodworking reflection.
This repository builds two things from the same source:

| Build | Command | Output | Used for |
|---|---|---|---|
| Website | `python3 build_web.py` | `web/` folder | The real site on GitHub Pages: separate cached files, offline play, update notices |
| Single file | `python3 build.py` | `dist/index.html` | The Claude-hosted artifact (everything inlined in one ~16 MB HTML file, 3D-drawn portraits) |

---

## 1. Put the website online (one-time, about 10 minutes)

You need a free GitHub account.

1. **Create a repository** at <https://github.com/new>.
   - Name it something like `barnaby-wars`. The site will live at `https://<your-username>.github.io/barnaby-wars/`.
   - Choose **Public**. (GitHub Pages on a private repo needs a paid GitHub plan.)
   - Don't add a README; this folder already has one.
2. **Upload this folder.** Either:
   - **No git:** on the new repo's page, click **uploading an existing file**, drag in *everything* in this folder (including the hidden `.github` folder; on a Mac press ⌘⇧. in the file picker to show it), and click **Commit changes**. If the web uploader skips `.github`, create the file `.github/workflows/deploy.yml` by hand with **Add file → Create new file** and paste the contents in.
   - **With git:**
     ```
     git init && git add . && git commit -m "Barnaby Wars"
     git branch -M main
     git remote add origin https://github.com/<you>/barnaby-wars.git
     git push -u origin main
     ```
3. **Turn on Pages:** repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab. The "Deploy website" run takes about a minute. When it's green, the link appears on the run and under Settings → Pages.

Optional: a custom domain (e.g. `barnabywars.com`) can be added under Settings → Pages → Custom domain.

## 2. Shipping an update

Every push to `main` rebuilds and redeploys automatically.

1. Change the game in `src/` (for a new email: a new `src/vNN.js` map file; see section 4).
2. Bump `VERSION` (e.g. `13.6.2` → `13.7.0`) and put the update's name in `RELEASE_TITLE`.
3. Push (or upload the changed files on GitHub).

Players who have the game open see **"📬 Update 13.7.0 is out: …  [Reload]"** within about 10 minutes, or as soon as they come back to the tab. Their progress is untouched.

Only files that actually changed are re-downloaded: assets are named by content hash, so a story update re-downloads the ~0.8 MB game file but not the 5 MB 3D model. Unit portraits and illustrations are separate small files that download only when they're first shown.

**New or restyled units:** run `python3 build.py && node render_portraits.js` (needs Node with Playwright) before pushing. It renders each new or changed unit's pictures into `portraits/` (`<id>_card/half/full/face.webp`). Units without pictures still work: the website draws them in 3D like the Claude version.

## Phones and memory

Phones (iPhone Safari especially) have far less memory for 3D than computers. **Menu → Settings → Graphics**:

- **Auto** (default) picks **Phone** on iPhones, iPads, low-memory devices and small touch screens, otherwise **High**.
- **High**: full-size textures, up to 6 models kept ready.
- **Phone**: half-size painted textures, 2 models kept ready, lower-resolution live views and battles.
- **Lite**: no 3D at all: still pictures everywhere and 2D battles. For devices that still crash.

On the website every unit card, map node and reward uses the pre-rendered pictures, so browsing never builds 3D models. Only the animated lead on the home screen, the unit detail view, pull splashes and 3D battles do.

## 3. How progress is saved

- **On the device.** Progress is saved in the browser (localStorage) after every action, and the site asks the browser to keep that storage persistent. It survives updates, reloads and closing the browser. It's per browser and per device, and it's lost if the player clears site data.
- **Automatic backups.** The last 3 saves (at most one every 5 minutes) are kept on the device. **Menu → Backups** restores one.
- **Save codes (moving between devices).** **Menu → Save & Transfer**:
  - **Copy save code** copies a code like `WR1.H4sI…` (compressed; a few hundred characters).
  - **Download save file** saves the same code as a `.txt` file.
  - **Load a save** pastes a code or opens a file, shows what's in it, and asks before replacing anything.
  - The Claude-hosted version has the same buttons, so you can copy a code there and load it on the website to bring your existing progress over.
- **Save format changes.** Saves carry a `saveVer`. If an update ever changes the save format, bump `SAVE_VERSION` in `src/web.js` and add a migration function to `SAVE_MIGRATIONS`. Old saves and old save codes are upgraded automatically when loaded. Never remove an old migration.

There is no server and there are no accounts, so there's nothing to pay for or maintain. If you later want saves that follow a player automatically, the save-code functions (`exportSaveCode` / `decodeSaveCode` in `src/web.js`) are the place to plug in a small backend.

## 4. Project layout

```
src/                  game source (plain JavaScript, no framework)
  data.js …           core data: elements, units, codex, Fact-or-Nonsense
  v4.js … v22.js      one file per update; most add a map (3 regions × 7 missions), units, Archive facts, a banner
  story.js            assembles REGIONS / MISSIONS from the vNN.js files
  engine.js           battle maths, synergies, saving
  ui.js, ui7.js       screens
  vrm3d.js, special3d.js, rig3d.js, battle3d.js   3D models and battles
  web.js              save codes, backups, migrations, update notices (both builds)
  art.js              the illustrations (base64 webp; the website build splits them into separate files)
portraits/            pre-rendered unit pictures for the website (made by render_portraits.js)
  style.css
vendor/               three.js bundle and the base VRM model
build_order.py        the order source files are joined in (map files go before story.js)
build_web.py          website build → web/
build.py              single-file build → dist/index.html
render_portraits.js   renders portraits/ from dist/index.html (only new or changed units)
site/                 service-worker template and app icon
VERSION, RELEASE_TITLE  shown in the update notice and in Settings
.github/workflows/deploy.yml   GitHub Actions: build + deploy to Pages
```

**Adding a map for a new email:** copy the shape of the latest `src/vNN.js` (units array, `CODEX` facts, `FON` statements, `const VNN_REGIONS=(()=>{…})()`, banner), add the file to `build_order.py` *before* `story.js`, add `...VNN_REGIONS` to the `REGIONS.push(…)` line in `story.js`, then add the map name and tab number in `ui.js` and the theme art if it uses a new theme.

**Testing locally:** `python3 build_web.py && cd web && python3 -m http.server 8000`, then open <http://localhost:8000>. (Opening `web/index.html` directly from disk works too, without offline caching.)

## 5. Before you share the link

- The game uses the real first and last names of real friends (Andrew, Joseph, Sebastian) and a friend's illustrations. A public website is public: check that everyone's happy with it first. Removing someone's surname is a find-and-replace in `src/`.
- The 3D base model is the VRM 1.0 sample avatar *VRM1_Constraint_Twist_Sample* © 2022 pixiv Inc., VRM Public License 1.0 (redistribution allowed; credit is shown in Settings).
- The in-game shop is a parody; nothing is ever charged.

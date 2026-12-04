# ricardoemmanuel.com

Plain HTML/CSS/JS with no build step. It's ready for GitHub Pages, Netlify or Vercel.

## Pages
| URL | What it is | Linked from home? |
|---|---|---|
| `/` | Home: the sketch layout | — |
| `/motion` | All films | **Hidden** |
| `/stills` | All photos | **Hidden** |
| `/press-kit` | Press kit preview + "Email for press kit" | **Hidden** (the E.P.K box on home opens the same thing as a popup) |

Hidden pages work if you send someone the link, but nothing on the site links to them, and they tell Google not to list them (`noindex`).

## Editing
- **`assets/js/data.js`**: all the content: email, reels, press-kit email wording, the small text boxes ("Remo Cinema", "Touch Grass"…), films and stills. Most changes happen here.
- `assets/css/style.css`: the look. The colors are at the top (`--accent` is the orange). The `.t-…` lines set where each box sits on the home page.
- `index.html`, `motion/`, `stills/`, `press-kit/`: page structure.
- `assets/img/`: photo of you and the press kit cover.

## "A Modo Mio" font
Download **Aquiline Two** from dafont and save the file as `assets/fonts/AquilineTwo.ttf` (rename it if needed). Until then, a similar free font (MedievalSharp) is used.

## Run locally
Open the folder in VS Code → right-click `index.html` → **Open with Live Server**.

## Put it on GitHub Pages
1. Create a repo and upload/push everything in this folder.
2. Repo **Settings → Pages** → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. To use ricardoemmanuel.com, add the domain in the same Pages settings and point your DNS at GitHub (GitHub shows the records).

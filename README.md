# 3d-atrium-portfolio-template

An interactive 3D WebGL atrium portfolio template built with Three.js, featuring a 3D architectural scene, particle-morphing project showcases, spatial camera transitions, and an integrated About/Contact view.

Zero build step required — edit `portfolio.config.json` and run one script to personalize the entire site.

---

## Quick Start (With One AI Prompt)

1. Click **"Use this template"** on GitHub (or clone this repo).
2. Open the folder in your AI coding assistant (Antigravity, Claude Code, Cursor, Windsurf, Copilot, etc.).
3. Copy the prompt from **[`AI_PROMPT.md`](./AI_PROMPT.md)**, paste your resume / bio / links / 4 projects at the bottom, and send it.
4. Preview locally:
   ```sh
   python3 serve.py
   ```
   Open `http://localhost:8779/`.

---

## Manual Setup

All personal information, links, and the 4 featured projects live in **`portfolio.config.json`**:

- `identity`: `name`, `roleTitle`, `domain`, `location`, `timezone` (used for the live local clock)
- `about`: `headline`, `intro`, `bio`, `availability`, `contactLabel`, `contactValue`, `links`, `scope`, `blocks`
- `projects`: 4 project cards mapped to the 4 3D sculpture slots (`btq`, `shield-tower`, `bynar`, `map`)

After editing `portfolio.config.json`, apply your changes:

```sh
node scripts/apply-config.mjs
```

---

## Replacing Project Videos & Logos

Each of the 4 project slots reads its showcase videos from `media/<slot>/` (`s1.mp4`, `s1.webm`, `s1.sm.mp4`, `s1.sm.webm`, `s1.sm.webp`, and `s2.*`):

- `media/btq/` (slot 1)
- `media/shield-tower/` (slot 2)
- `media/bynar/` (slot 3)
- `media/map/` (slot 4)

You can replace the `.mp4` / `.webm` / `.webp` files in those folders with your own product demos, and update `projects/Bynar logo.svg` and `favicon.svg` with your own SVG mark.

---

## Project Structure

| Path | Purpose |
|---|---|
| `portfolio.config.json` | **Single source of truth** for identity, about page, and 4 projects |
| `AI_PROMPT.md` | One-prompt template for AI assistants to personalize the entire site |
| `scripts/apply-config.mjs` | Applies `portfolio.config.json` to HTML, JS bundles, SVGs, and SEO files |
| `models/atrium/` | 3D GLB scene, vegetation, and baked lightmaps |
| `media/` | Video/WebP clips for each of the 4 project showcases |
| `serve.py` | Local static SPA server (`python3 serve.py [port]`, default `8779`) |

---

## Deploy

This is a static SPA. Deploy the root directory directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** (with SPA fallback to `index.html`).

---

## Credits & License

- Template tooling and configuration scripts are licensed under the [MIT License](./LICENSE).
- Original 3D atrium design, WebGL scene, and 3D assets by Brice Deguigne (`bricelab.dev`).

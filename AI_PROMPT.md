# One-Prompt AI Portfolio Setup

Copy everything inside the prompt block below, paste your personal information (resume, bio, links, and up to 4 projects) at the bottom, and send it to any AI coding assistant (Antigravity, Claude Code, Cursor, Windsurf, etc.).

---

## Prompt to Copy

```text
Personalize this 3D Atrium portfolio template using my information below. Keep the exact same 3D WebGL scene, animations, layout, and functionality — only replace the personal data.

Follow these steps:
1. Read `portfolio.config.json` to see the exact schema.
2. Replace everything in `portfolio.config.json` with my details:
   - `identity`: my `name`, `roleTitle`, `domain`, `location`, and IANA `timezone` (e.g. "America/New_York", "Europe/London", "Asia/Tokyo").
   - `about`: my `headline`, `intro`, `bio` (array of paragraphs), `availability` (current role/status), `contactLabel` ("Email" or "GitHub"), `contactValue`, `links` (array of `[label, url]`), `scope` (4 short tags), and `blocks` (e.g. Stack and Experience).
   - `projects`: 4 projects mapped to the 4 existing `slot` values (`"btq"`, `"shield-tower"`, `"bynar"`, `"map"`). Keep each `slot` unchanged so the 3D particle sculptures and routes continue to work.
3. Run `node scripts/apply-config.mjs` to apply `portfolio.config.json` to the JS bundles, `index.html`, `favicon.svg`, `projects/Bynar logo.svg`, `sitemap.xml`, and `robots.txt`.
4. Start `python3 serve.py` and verify `http://localhost:8779/` loads cleanly with HTTP 200 and no JS syntax errors.

Here is my information:
[PASTE YOUR RESUME / BIO / LINKS / 4 PROJECTS HERE]
```

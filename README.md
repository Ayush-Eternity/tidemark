# Tidemark

A calm habit tracker. Self-initiated concept project (UI/UX design plus a working front-end).

## What it does
- Track habits as done/not done, count, amount or time, with Minimum, Usual and More targets.
- Schedules: every day, chosen days, times a week, times a month. Optional cue, icon, category.
- Log today or any of the last 7 days. Rest, Skip, notes and undo.
- Habit detail with history; pause, duplicate, archive, restore.
- Busy day mode and a gentle way back after a break.
- Progress counted only against planned days. No streaks.
- English, Hindi and Spanish. Theme, accent, text size, reduced motion.
- CSV export, JSON backup and restore, delete all.
- Hope moments: six paintings by Ayush (`hope.js`, `art/`) with gentle motion (`live.js`), and the animated boat scene (`voyage.js`).

## Limits
- Data stays in the browser (localStorage). No backend, accounts or sync.
- Reminder settings are saved; no real notifications are sent.
- Integrations are listed as "Coming later" only.

## Files
`index.html`, `v4.css`, `type.css`, `live.js`, `art/`, `app.js`, `i18n.js`, `i18n-v4.js`, `hope.js`, `voyage.js`, `voyage-v4.js`

## Test
`python3 test.py` (needs Playwright). Set `SHOTS=<folder>` to save screenshots.

## Deploy on Cloudflare Pages
1. Connect this repo in Cloudflare Pages.
2. Build command: none. Output directory: `/`.
3. Optional: add a custom subdomain.

Designed by Ayush. Front-end built with AI assistance.

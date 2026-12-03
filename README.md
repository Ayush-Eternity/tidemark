# Tidemark

A calm habit tracker. **Fictional concept project**, self-initiated (UI/UX design plus a working front-end). Tidemark is not a real product or company.

## The five brief screens
1. **Welcome**: logo, "Small steps. Steady progress.", Get started, and "I already have an account" (restores a backup file; there is no server account).
2. **Today**: "Good morning, Alex", date, tide progress with "2 of 5 habits completed", five sample habits, add a habit, bottom navigation.
3. **Create a habit**: name, category (Health, Fitness, Learning, Mindfulness, Personal growth), tracking, goal, frequency (every day, specific days, custom schedule), reminder, Save habit and Cancel, inline validation.
4. **Your progress**: weekly bars, completed this week, weekly completion, active days this month (no streaks), most consistent habit, per-habit meters, 5-week calendar, recent activity.
5. **Settings**: Account (name, optional email, log out, erase my data), Preferences (language, theme, accent, text size, motion), Reminders, Routine, Privacy and data, About (help, privacy policy, terms).

Flows: Welcome → Get started → Today; Today → Add → Save habit → Today → Progress. Diagrams in `docs/FLOWS.md`.

## Design system
| Role | Colour | HEX |
|---|---|---|
| Background | Paper | `#FBF7EF` |
| Text | Ink | `#1F2A37` |
| Primary | Terracotta | `#A94B31` (white text 5.4:1) |
| Secondary | Sea | `#2E6F7A` |
| Accent / selected | Sun | `#EDC25E` (ink text 8.6:1) |

- Type: Newsreader (headings) and Atkinson Hyperlegible Next (interface). Hindi adds Noto Serif/Sans Devanagari for the script.
- Spacing: 8-point grid (8, 16, 24, 32, 40). Tokens in `brief.css`.
- Accessibility: completion shown by check mark and fill, not colour alone; 44 px+ tap targets; inline form errors with `aria-invalid`.
- Full specification: `docs/DESIGN-SYSTEM.md`. Brief status: `docs/BRIEF-CHECKLIST.md`.

## What it does
- Track habits as done/not done, count, amount or time, with Minimum, Usual and More targets.
- Schedules: every day, specific days, or a custom number of times a week or month. Optional cue, icon, category.
- Log today or any of the last 7 days. Rest, Skip, notes and undo.
- Habit detail with history; pause, duplicate, archive, restore.
- Busy day mode and a gentle way back after a break.
- Progress counted only against planned days. No streaks.
- English, Hindi and Spanish. Theme, accent, text size, reduced motion.
- CSV export, JSON backup and restore, log out, erase my data.
- Hope moments: six paintings by Ayush (`hope.js`, `art/`) with gentle motion (`live.js`), and the animated boat scene (`voyage.js`).

## Limits
- Data stays in the browser (localStorage). No backend, accounts or sync. The email address and Log out are prototype interactions: the email is stored only on the device, and Log out returns to the Welcome screen while keeping the habits.
- Reminder settings are saved; no real notifications are sent.
- Integrations are listed as "Coming later" only.

## Files
`index.html`, `v4.css`, `design.css`, `type.css`, `brief.css`, `i18n-brief.js`, `live.js` (painting motion, plus the last brief tweaks at its end), `art/`, `app.js`, `i18n.js`, `i18n-v4.js`, `hope.js`, `voyage.js`, `voyage-v4.js`

## Test
`python3 test.py` (needs Playwright). Set `SHOTS=<folder>` to save screenshots.

## Deploy
Published with GitHub Pages from `main` (no build step). Any static host works: output directory `/`.

Designed by Ayush. Front-end built with AI assistance.

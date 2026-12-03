# Tidemark v4 plan

Branch: `v4-features`. `main` stays on v3 until the pull request is merged.

## The 20 features
1. Tracking methods: yes/no, count, quantity with unit, duration. Partial amounts can be logged.
2. Minimum Promise: Minimum, Usual, optional More. Log "A little", "My usual" or "A little more"; the actual amount is saved.
3. Skip state, separate from Rest. An empty day is never a failure.
4. Quick undo in the toast after any log.
5. Past-day logging: 7-day strip on Today; logged-at time saved.
6. Flexible scheduling: daily, chosen weekdays (Weekdays/Weekend presets), X per week, X per month.
7. Flexible week: "2 of 3 this week", shown daily until met, never overdue.
8. Habit anchors: optional cue shown on the card.
9. 12 line icons and 5 categories (Health, Learning, Wellbeing, Personal, Productivity).
10. Templates: Read, Water, Walk, Meditate, Journal, Stretch, plus blank.
11. Two-level creation: basic form plus "More options".
12. Habit Detail screen: info, totals, 5-week calendar, history; edit, pause, duplicate, archive, delete.
13. Per-habit pause and resume.
14. Archive, duplicate, restore.
15. Return Mode: continue as before, make it easier (Busy Day), take more time (3 days); dismissible.
16. Busy Day Mode: cards show minimums; one tap logs the minimum.
17. Progress rebuilt: planned opportunities only (3 of 4, not 3 of 7), totals, states, empty state.
18. Reminder settings only: per habit, quiet hours, categories. No real notifications.
19. Appearance and accessibility: theme, 4 accents, text size, reduced motion, haptics.
20. Privacy and data: CSV/JSON export, JSON restore, delete all, privacy note, integrations marked "Coming later".

## Other changes
- Streak counter removed.
- "Step ashore" translated.
- Data upgrade v3 to v4 keeps habits and logs.
- All new wording in English, Hindi, Spanish.
- Visual style, hope moments, voyage scene and adaptive height unchanged.

## Progress
- [ ] Translations (`i18n.js`)
- [ ] App logic (`app.js`)
- [ ] Styles (`index.html`), `voyage.js`
- [ ] Tests (`test.py`)
- [ ] Screenshot review
- [ ] README, pull request, preview

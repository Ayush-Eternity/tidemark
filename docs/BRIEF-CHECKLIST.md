# Brief alignment checklist

Checked against the full brief (sections 4 to 6 and 10) on 3 Dec 2026. "Done" means built and covered by `test.py`. The test suite could not be run in the session that made the latest round of changes, so run `python3 test.py` before relying on it.

| Area | Requirement | Status |
|---|---|---|
| Welcome | Logo, headline, supporting copy, illustration, Get Started | Done |
| Welcome | Secondary option "I already have an account" | Done. It restores a backup file, since there is no server account |
| Today | Greeting "Good morning, Alex", date, progress indicator, five habits, controls, summary, bottom navigation, easy add | Done |
| Today | "2 of 5 habits completed" | Done |
| Create | Title "Create a habit", name, category, frequency, reminder, optional goal, Save, Cancel, validation | Done |
| Create | Categories Health, Fitness, Learning, Mindfulness, Personal Growth | Done |
| Progress | Title, weekly overview, completed summary, completion rate, consistency indicator, calendar, per-habit progress, supporting message | Done |
| Progress | Streaks | Not used. Replaced by "active days this month", because the brief also asks to avoid guilt-inducing streaks |
| Settings | Profile, account (name, email), notifications, reminders, appearance, privacy, help, Logout | Done. Email is optional and stays on the device. Log out returns to Welcome and keeps habits |
| Settings | Sections Account, Preferences, About with help, privacy policy, terms | Done |
| Design system | About five colours with HEX values | Done (`docs/DESIGN-SYSTEM.md`, `brief.css`) |
| Design system | Two font families | Done (Newsreader, Atkinson Hyperlegible Next) |
| Design system | 8-point grid | Done (`--s1` to `--s5`) |
| Components | Buttons, habit cards, progress, navigation, form fields, selection controls, toggles, headings, badges; default, selected, completed, disabled, pressed | Built in the app. Disabled states exist only on the not-due habit cards |
| Accessibility | Contrast, readable sizes, 44 px targets, not colour alone, clear nav labels | Done |
| Flows | Two prototype flows | Done, see `docs/FLOWS.md` |
| Concept label | Labelled as a fictional concept project | Done (Settings, pages, README) |
| Frames | 390 x 844 | The app fits 390 x 844 and is tested at 360 to 1440 wide |

## Not in the repo (design-tool and export deliverables)

- Editable Figma or Penpot file with a component library
- Two portfolio boards and the PDF presentation
- High-resolution PNG exports of the five screens
- Design rationale and product overview write-up

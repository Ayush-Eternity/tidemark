# Brief alignment checklist

Status after PR #11 (merged 3 Dec 2026). "Done" means built and covered by the repo's `test.py` (107/107 at merge). The tests were not re-run in this pass.

| Area | Requirement | Status |
|---|---|---|
| Welcome | Logo, brief headline and copy, Get started | Done |
| Welcome | "I already have an account" | Done as "I already use Tidemark" (restore backup); app has no accounts |
| Today | Greeting with name, date, "2 of 5 habits completed", five habits, add a habit | Done |
| Create | Title "Create a habit", Cancel, brief categories, inline validation | Done |
| Progress | Weekly bars, completed this week, weekly rate, most consistent, recent activity | Done |
| Progress | Streaks | Replaced by "active days this month" (brief also asks to avoid guilt-inducing streaks) |
| Settings | Account, Preferences, About; help, privacy, terms | Done |
| Settings | Logout | Replaced by "Erase my data" (local-only app) |
| Design system | Five colours, contrast checked | Done (`brief.css`) |
| Design system | Two font families | Done (Newsreader, Atkinson Hyperlegible Next); `--hand` in `type.css` is unused |
| Design system | 8-point grid | Done (`--s1` to `--s5`) |
| Concept label | "Fictional concept project" in Settings and README | Done |
| Flows | Two prototype flows | Done, see `docs/FLOWS.md` |
| Docs | Design-system documentation | Done, see `docs/DESIGN-SYSTEM.md` |

## Not in the repo

- Figma or Penpot file with two boards
- Exported PDF
- Five 390 x 844 PNG screen exports (need a browser run of the live app)

## Not checked

The full brief text was not available (the pasted copy was cut off), so requirements beyond the earlier audit are unverified.

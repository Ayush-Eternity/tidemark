# Tidemark v4 status

v4 is merged into `main` (PR #5). GitHub Pages is on for `main` (root), so the app is served at https://ayush-eternity.github.io/tidemark/

Built and tested: the 20 features, streak removal, translated "Step ashore", v2/v3 data upgrade, Hindi and Spanish wording. All 86 automated checks pass (`python3 test.py`, run on a Mac against the final code, `errors: none`).

Also done after the first test run, and covered by that final 86/86 run:
- Today screen: the "Row for a quiet minute" link and the hope-moment artwork sit below the habit cards, so habits are visible on a 390x844 phone without scrolling past the artwork.
- Singular wording: "1 page", "1 glass", "1 session", "Once a week", "Once a month" (English, Hindi, Spanish).
- A milestone moment no longer hides Undo: the Undo toast appears when the moment is closed.

Checked by hand in a desktop browser: Today screen, Hindi and Spanish.

## Open
- Test on a real phone, with the real fonts.
- Export has been tested in a normal browser, not inside the Claude preview.
- The Claude live preview artifact still shows the build from before these three changes.
- Hindi and Spanish wording has been looked over by the owner but not by a second native speaker.

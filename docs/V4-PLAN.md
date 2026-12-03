# Tidemark v4 status

Branch: `v4-features`. `main` stays on v3 until the pull request is merged.

Built and tested (86 automated checks, screenshots reviewed): the 20 features, streak removal, translated "Step ashore", v2/v3 data upgrade, Hindi and Spanish wording.

## Changed after the 86-check run (not yet re-tested)
- Today screen: the "Row for a quiet minute" link and the hope-moment artwork now sit below the habit cards, so habits are visible on a 390x844 phone without scrolling past the artwork.
- Singular wording: "1 page", "1 glass", "1 session", "Once a week", "Once a month" (English, Hindi, Spanish).
- A milestone moment no longer hides Undo: the Undo toast appears when the moment is closed.

## Open
- Run `python3 test.py` and `SHOTS=<folder> python3 test.py` against these changes. Tests that scroll to or click the row link or the artwork should still pass, but this has not been run.
- Export has been tested in a normal browser, not inside the Claude preview.
- Hindi and Spanish wording has not been checked by a native speaker.
- Screenshots were taken with web fonts blocked; check the real fonts on a device.
- The live preview artifact still shows the build from before these three changes.
- GitHub Pages is not confirmed on for `main`.

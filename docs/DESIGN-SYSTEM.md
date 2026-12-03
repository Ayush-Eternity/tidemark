# Tidemark design system

Fictional concept project. Source of truth: `brief.css` (tokens) and `type.css` (type). Both load last, after the older layers.

## Colour (five colours)

| Role | Name | Light | Dark | Use |
|---|---|---|---|---|
| Background | Paper | `#FBF7EF` | `#16212D` | screens |
| Text and icons | Ink | `#1F2A37` | `#F4EEE2` | body, headings |
| Primary | Terracotta | `#A94B31` | `#A94B31` | buttons, errors, today's bar |
| Secondary | Sea | `#2E6F7A` | `#7FB7C1` | progress, tide, links |
| Accent | Sun | `#EDC25E` | `#EDC25E` | selected states |

Neutrals are tints of Paper and Ink: card `#FFFDF9`, line `#E9E1D2`, muted text `#5A6470`.

Contrast (calculated from the hex values, WCAG 2.x):
- White on Terracotta: about 5.6:1 (passes 4.5:1)
- Sea on Paper: about 5.3:1
- Muted text on Paper: about 5.6:1

Completion is never shown by colour alone: a check mark, a half fill (small version) or a dashed ring with a dash (rest) is always present.

## Type (two families)

- Headings: Newsreader (serif), 38 px h1, 23 px h2.
- Interface: Atkinson Hyperlegible Next, 16 px body, 14 px notes and labels.
- Hindi: Noto Serif Devanagari for headings, Noto Sans Devanagari for the interface (script only).
- Sentence case everywhere. No all-caps labels.

## Spacing (8-point grid)

`--s1` 8, `--s2` 16, `--s3` 24, `--s4` 32, `--s5` 40 px. 4 px is used only as a half-step inside small controls.

## Components

- Button: Terracotta fill, 14 px radius, 48 px minimum height.
- Chip: pill, 44 px minimum height, selected = bold weight plus fill.
- Habit card: 44 px check target, name, note (usual amount, cue), edit button 48 px wide.
- Tide progress: Sea fill, count shown as text ("2 of 5 habits completed").
- Inline error: Terracotta text with a "!" badge, field gets `aria-invalid="true"`.
- Bottom navigation: 48 px targets, current tab filled.

## Accessibility

- Tap targets 44 px or larger.
- Inline form errors, not toast-only.
- Reduced-motion setting and `prefers-reduced-motion` both stop animation.
- Light and dark themes, three text sizes.

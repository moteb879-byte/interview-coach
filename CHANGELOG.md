# Changelog

## 2026-12-13 · Version 2

- Reproduced the stale bank timer after changing the setup timer to Off. Session initialization now receives the saved duration directly. The new browser regression test observed 02:00 instead of 00:00.
- Made recorder finalization await the stop event before pause, previous, next or review. Confirm destructive skips and replacement. Guard duplicate transitions and release late microphone permissions. Retested with synthetic streams and playback.
- Added a labeled mobile dialog with a close control, keyboard containment, inert background, scroll locking, Escape and focus restoration. Retested keyboard cycling in both directions.
- Grouped narrow-screen timer controls, aligned the clock with tabular digits and darkened the saved-question icon. Expanded capture coverage to six widths.
- Reconstructed validated storage from allowed fields only. Added regression tests for unexpected data, repeated saves, interrupted streams and local subpath hosting. No new runtime dependency.
- Rebuilt the root export and updated test evidence. See TEST_REPORT.md for reproduction instructions, outcomes and limits.


## 2026-12-13 · Final review package

- Replaced the exploratory scaffold with a Next.js App Router static site using strict TypeScript, Tailwind, Lucide and local IBM Plex Sans Arabic and Inter fonts.
- Implemented the dashboard, configuration, timed interview, answer review, results, search and favorites, history, learning library and settings. Added a responsive sidebar and mobile navigation, light and dark themes, Arabic RTL and English LTR.
- Added 60 distinct bilingual questions in five tracks, level filters, random sampling without replacement, guidance, STAR coaching and a practice checklist.
- Added typed answers and optional temporary local audio with permission handling, playback, removal and microphone cleanup. Added pause, resume, skip, previous, timeout alerts and confirmed cancellation.
- Added transparent four-criterion self-assessment, coverage, suggestions, printable results, validated local summaries, progress charts, deletion and reset.
- Fixed long mobile navigation labels, added Escape handling, provided direct cancellation from review and added a site icon.
- Separated localized interface strings into Arabic and English JSON dictionaries. Kept shared typed content and questions in TypeScript.
- Added unit and production browser checks, 36 bilingual screen captures, print evidence, test notes and reproducible packaging checksums.

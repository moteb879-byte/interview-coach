# Interview Coach · Version 2 QA · 2026-12-13

Linux, Node 24.22.3, Chromium 156 via Playwright. This section supersedes the earlier run below. All answers and recordings are synthetic. Root tests used the static export on localhost:3000.

## Findings and retests

|Reproduction on previous version|Cause and fix|Observed after change|
|---|---|---|
|Leave the default at 120 seconds, choose Off in setup, open the bank and practice its first item. Clock showed 00:00.|The click scheduled a timer state update but initialized answers using the old render. Pass the selected duration to initialization.|02:00 on entry. PASS|
|Start recording for 500 ms, pause and resume. The player count was zero.|Unmounting released tracks before the stop handler saved the blob. Wait for final data before leaving. Keep clips only in session memory.|One player after resume. Three playable clips in review after recording on separate questions. PASS|
|At 375px open Menu and press Escape. Focus did not return to Menu.|Closing hid the focused item. Added trigger restoration, a named dialog, inert background and wrapped Tab order.|Escape and Close returned focus. Ten Tab and ten Shift+Tab presses stayed inside. PASS. See evidence/menu.png|
|320px English practice placed time alone below Pause.|Reserved a separate track line, aligned time and icon and used tabular digits.|Updated practice captures in evidence/widths. See layout run below.|
|Valid records with extra fields could be copied back on the next save.|Copy only recognized keys and reconstruct summaries.|Extra token, text and audio fields stripped. Invalid totals, duplicate IDs, unknown IDs and inconsistent skips reset to defaults. PASS|

## Commands and observations

- npm run lint and npm run typecheck exited cleanly. npm test passed six groups with zero failures. npm run build generated 4/4 static outputs. The packaged out/ targets the site root.
- npm run browser and node tests/extra.mjs passed. Coverage includes language changes, history, pause, expiry, zero and missing ratings, fake microphone playback, denial, unsupported recording, quota errors and printing to PDF.
- node tests/regression.mjs passed. Declining Skip kept recording. Two same-turn Next clicks during finalization advanced once. Three quick return cycles retained audio. Duplicate Save produced one summary. Invalid storage with timer 44, an unknown favorite and null history entry showed a recovery notice. Two microphone clicks and immediate Next with a delayed permission result ended the late tracks and left no player on the destination. Stopping a synthetic stream externally produced playable audio. No page errors recorded.
- NEXT_PUBLIC_BASE_PATH=/interview-coach npm run build in a separate copy, served under localhost:3067/interview-coach/. node tests/prefix.mjs passed. All 17 observed responses used the prefix, including JS, CSS, font and banner. English session reached review. No public deployment performed.
- npm audit --json returned zero known vulnerabilities. npm previously flagged ESLint 9 as deprecated. The project still uses its existing locked tooling. No new services or dependencies. Sampled static color ratios using sRGB relative luminance were 5.61:1 for muted light text, 9.53:1 for muted dark-theme text, 5.29:1 for teal text on white, 5.95:1 for the primary button at the darker endpoint and 5.43:1 for danger text on white. Saved-question icon contrast increased from 3.51:1 to 4.91:1. These samples do not establish full accessibility compliance.
- node tests/screens.mjs passed on the final build. Nine screens × Arabic RTL and English LTR × 320, 375, 430, 768, 1024 and 1440 CSS pixels produced 108 viewport screenshots. Each checked language, direction and horizontal overflow. 375 and 1440 are in evidence/screens. Other widths are in evidence/widths. Reviewed representative captures against the supplied boards for typography, colors, rhythm and icon placement. The final 320px English practice capture shows the timer beside Pause. Long content scrolls vertically above the fixed navigation. No failed HTTP responses or page errors reported by this suite.

Not executed in v2: real microphone or OS permission dialogs, physical phones, Firefox, Safari, assistive technology, native printing, real GitHub Pages publishing, or a full security penetration test. The dependency audit is limited to known advisories. Abrupt reloads and browser termination still discard in-memory work.

---

# Historical v1 report

# Interview Coach verification · 2026-12-13

Linux, Node 24.22.3, npm, Next 16.5.1, TypeScript strict, Playwright with headless Debian Chromium 156.0.8078.79. Production out/ served by python3 -m http.server 3000 -d out. All test answers and scores are fictional. Screenshots in evidence/ are browser captures. The supplied design boards are separate.

## Commands and final results

|Command|Expected|Observed|
|---|---|---|
|npm run lint|No errors|PASS clean exit, including extra test|
|npm run typecheck|No TS errors|PASS|
|npm test|Five passing groups|PASS 5, failed 0|
|npm run build|Static app and assets|PASS Next generated 4/4 pages including framework output and icon. Root, not-found and icon routes static|
|npm run browser|Core flows complete on exported site|PASS Browser checks passed, no recorded page errors|
|node tests/extra.mjs|430px timer, fallback and history checks|PASS 430px extra checks passed|
|curl to port 3000, ss|Expected app title and listener|PASS Interview Coach bilingual title on 0.0.0.0:3000|

## Inputs, expectations and observations

All rows below passed on the final version.

|Input and expected behavior|Actual result and evidence|
|---|---|
|60 questions with unique IDs and distinct prompts per language, guidance present. Five tracks × three level selections × two counts, seeded random source|60 unique in each language. All 30 combinations returned distinct matching items at min(request, pool). Invalid track returned none|
|4/3/2/3, blanks, invalid or missing rating, all zero, audio only, 0 and 16 together|75%, blanks and invalid excluded, unrated null, zero counted, audio total 12, mixed average 50%|
|Timer 2000 ms minus 500 and 5900 ms, bilingual switch, malformed and valid storage|1500 and 0 ms, correct language, defaults recovered and valid zero preserved|
|New profile at 1440×960, keyboard Tab, 320×840 Arabic and English, menu Escape|No seeded sessions, Tab reached button, Escape closed menu. No horizontal overflow in checked views. dashboard.png, small.png|
|320px advanced lab track, request ten, toggle Arabic|Six available displayed, long Arabic label fits. setup.png|
|375×840 General five. Enter “Synthetic practice • تجربة افتراضية”, switch to English, pause/resume and navigate next/previous|Text unchanged, resumed, returned to answer. interview.png|
|One answer, leave four blank using Skip and Review. Select 4,3,2,3|75%, 1/5 coverage and four skipped. Supporting example lowest at 50%. review.png, results-mobile.png and 1366×840 results.png|
|Print results to A4, reload, check summary and delete|print.pdf generated, text extraction showed 75% and 1/5 in the inspected run. Reload showed 75% and storage had no synthetic answer text. Confirmed delete returned to empty. history.png|
|Search zzzxxx, clear, favorite G01, filter, expand, dark mode, practice, cancel, library checklist, change timer, reset|No matches then one favorite. Practice opened, cancellation returned, checkbox usable, reset restored Arabic and removed key. bank.png|
|Malformed JSON, simulated quota exception|Visible recovery and temporary-storage alerts|
|Advance browser Date.now by 125 seconds during 120 second question|Expiry notice, “Synthetic timeout” retained|
|Simulate permission denial, then grant fake microphone, record 650 ms, stop, play and review|Text fallback usable after denial. Audio played and rubric appeared without text. Confirmed review cancellation returned home|
|430×900 without MediaRecorder. Pause 1250 ms, resume 1200 ms, finish blank then two synthetic sessions scoring all 0 and all 4|Fallback visible. Clock held then changed. Not assessed, 0%, 100%. Three sessions, two rated answers, 50% average, two trend bars. No horizontal overflow. trend.png|

## Failures and corrections

1. At 320px the desktop labels in the fixed bottom bar wrapped, consuming reading space. Open the Arabic dashboard at that width. Compare the bottom bar in before.png (initial full-page capture) with small.png (final viewport). Replaced long labels with short bilingual names and added scroll padding for focus. Retest showed single lines and no horizontal overflow. Added Escape dismissal and checked it.
2. Record audio only, stop, play and end for review. Playwright timed out looking for Cancel session. The review footer only offered save, forcing cancellation via navigation. Added a direct bilingual cancel control using the session confirmation handler. Reran the same audio flow and confirmed cancellation successfully.
3. First lint command had no tests directory entries. After adding tests, hook lint flagged synchronous hydration updates and a timestamp expression. Deferred storage initialization to a microtask and took the timestamp in the save handler with new Date().getTime(). Final lint passed. Added an app icon after observing a missing favicon request.
4. Earlier browser runs stopped at an exact reset label containing a child button, then at an ambiguous alert selector matching Next's announcer. These were test defects. Asserted the privacy heading and deleted key instead, scoped alerts to main, then reran successfully.

## Limits

Testing used simulated devices, media and errors. No physical microphone, Safari, Firefox, screen reader, real printer, published host or GitHub Pages prefix test. No exhaustive race or interruption testing. No public deployment. Browser permission and storage policies can differ. Reload intentionally discards an unfinished session.

## Final archive verification run · 2026-12-13

The release rerun passed npm run lint, npm run typecheck, npm test (five of five), npm run build (four static outputs), npm run browser, node tests/extra.mjs and node tests/screens.mjs. The server was running the rebuilt out/ on port 3000.

During localization extraction, “Track” had two Arabic contexts. A first conversion stopped on that duplicate key. We preserved both translations with separate keys. A numeric key derived from “60 questions” then failed syntax validation. Renaming it question_count allowed formatting, type checking and the production build to pass. The final screen suite verifies matching keys across both 94-entry dictionaries.

|Screen run|Expected and actual|Status|
|---|---|---|
|1440 × 1000 desktop in Arabic and English|Nine captures each, correct document language and direction, no horizontal overflow|PASS|
|375 × 860 mobile in Arabic and English|Same nine captures each with compact navigation, no horizontal overflow|PASS|
|Dashboard shortcuts, view all, sidebar, menu, bottom bar and desktop logo|Navigation completed in the tested sequences|PASS|
|Technical category, IT track and foundation level|Six matches. Opened an outline and practiced a single question. Dismissing cancellation retained the interview and accepting allowed navigation|PASS|
|Settings, language switches, theme and default 180 seconds|Dark settings rendered and 180 persisted to setup|PASS|
|Return from review, synthetic text, ratings 4/3/2/3, print and history|Text survived editing navigation, 75% rendered, print button invoked a test spy and history opened|PASS|

All 36 actual viewport captures are under evidence/screens. Names use desktop or mobile, ar or en, and dashboard, setup, practice, review, results, bank, history, library or settings. Settings is shown in dark mode. Long pages extend below the captured viewport. No page exceptions or failed HTTP responses were recorded in this suite. The native print dialog was not automated. The separate PDF sample was produced by Chromium. Coverage is for the documented interaction paths, not every permutation.

A further npm run lint and npm run browser passed after extending the fake microphone test. After playback, Delete audio removed the player (zero audio elements), re-recording produced a new player and audio-only review exposed the rubric.

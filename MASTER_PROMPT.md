# Codex master prompt — Interview Coach | مدرب المقابلات الوظيفية

Work in the current repository. Read AGENTS.md and inspect `designs/` before making changes. Build and verify a complete educational MVP, not a landing page or static design. Follow the instructions below and prioritize actual working flows over decorative features.

## 1. Problem and user
Students and job seekers often lack a structured, repeatable way to practice interviews and identify improvement areas. Interview Coach offers bilingual mock interviews, a searchable question bank, practice feedback and a personal progress history. The user is a learner, not an employer. The product must be useful without a paid API or backend.

## 2. Stack and project organization
Use Next.js App Router, strict TypeScript, Tailwind CSS and lucide-react. Configure static export and document how to host it on a static website (including GitHub Pages base-path considerations if applicable). Use existing conventions if a compatible project already exists. Keep components reusable and use a typed shared translation dictionary. Suggested modules: `app/`, `components/`, `lib/i18n/`, `lib/scoring/`, `lib/storage/`, `data/`, `tests/`. Adapt names to the actual repository. Use localStorage through guarded client-side code, with a versioned schema. Do not add backend services or credentials.

## 3. Screens and visual reference
Follow the approved designs in `designs/`. Implement responsive navigation (desktop sidebar; compact mobile navigation), dark and light modes, and language switching with correct RTL/LTR layout. Use the approved color palette (#0F172A, #14B8A6, #F8FAFC, #64748B), IBM Plex Sans Arabic and Inter with fallbacks. Build these screens:
- Dashboard: start training, practice count, average self-assessment, recent sessions, empty state.
- Session setup: interview track, difficulty, question count and timer options.
- Live practice: progress, question, text answer, optional local recording, pause/resume, skip and end controls.
- Session review and results: overall practice score, rubric details, each answer's review, learning suggestions and print view.
- Question bank: search, filters, favorites, bilingual guidance and sample answer outlines.
- History and progress: real saved summaries, trends when enough data exists, delete controls.
- Learning library: STAR method, common interview mistakes, preparation checklist and practice recommendations.
- Settings: language, theme, timer, local data controls, clear privacy notice.

## 4. Training content
Create at least 60 distinct original questions, each with a stable ID, Arabic and English prompt, category, difficulty, track tags and guidance. Include general interview questions, behavioral scenarios, customer service, entry-level technology and industrial chemistry/lab quality (conceptual questions on safety culture, data integrity, sample documentation and quality). Avoid questions soliciting protected traits or sensitive personal data. Ensure every enabled filter combination can support an appropriate session or clearly show a smaller available count. Do not repeat questions within a session. Include diverse prompts rather than translated duplicates masquerading as different questions.

## 5. Functional flow
1. Open dashboard with no fabricated prior activity.
2. Select general or specialty training, difficulty, count and optional timer.
3. Answer questions using text. Provide optional local audio recording/playback with explicit permission only where supported; do not send or store audio. Audio-only responses use the same self-assessment rubric and are not automatically analyzed.
4. Allow previous/next, skip, pause/resume, cancellation confirmation, and answer review. Keep answer and timer state correct during language changes. On timeout, notify the user without erasing text or forcing submission.
5. Complete a self-assessment for each answered question using four 0–4 rubric ratings: relevance, clarity/organization, supporting example, completeness. Show guidance for each criterion; behavioral questions should encourage STAR (Situation, Task, Action, Result) without claiming automatic semantic understanding.
6. Compute each reviewed answer score = sum of the four ratings / 16 × 100. Overall score = mean of rated answers only; show coverage (rated / total) and skipped count separately. A blank or unrated answer is excluded, not silently given a high score. If no ratings exist, show “Not assessed” instead of 0 or an invented result. Label all ratings as self-assessed practice feedback, not an AI or employer evaluation. Provide deterministic suggestions tied to the lowest-rated criteria, and show reference guidance after answering.
7. Save only session summary, question IDs, rating totals, completion/coverage and timestamp locally by default. Derive history metrics from real records. Support deleting individual sessions or resetting all data with confirmation. Provide print styling for the result.

## 6. Accessibility and robustness
Responsive layouts, meaningful labels, keyboard navigation, focus order, accessible announcements, contrast and reduced motion. Test long Arabic strings and small screens. Handle unsupported microphone, permission denial, empty search, no questions, corrupt localStorage, storage failure, repeated clicks and interrupted sessions. Never put sensitive data into analytics or logs. Add no third-party tracking. Do not imply that ratings determine employability.

## 7. Verification and assignment evidence
Run lint, typecheck, unit tests and production build using the actual package scripts. Add automated tests for question selection, rating calculations (including zero ratings and skipped questions), timer logic, storage parsing and language switching where practical. If browser tools are available, test the flow end to end with labeled fictional practice data; inspect desktop and mobile layouts. Use TEST_REPORT.md to record the date, environment, inputs, expected and actual outcome, pass/fail and screenshot references. Capture actual screenshots where possible. Find at least one real defect or usability issue during implementation/testing; record reproduction steps, expected behavior, root cause or observed limitation, fix, and actual retest. If no issue is found, implement and document a genuine usability improvement with before/after verification. Never invent failures, successful tests, screenshots or URLs. Record anything blocked or not run.

## 8. Final deliverables
Working source with a lockfile, README.md (setup, usage, limitations, static deployment), TEST_REPORT.md, automated tests, and real screenshots if supported. Provide a concise final summary listing files changed, executed verification commands, outcomes and remaining issues. Do not deploy or publish without explicit authorization. The generated reference designs are not screenshots of a working product and their displayed scores are illustrative.

Start by examining the repository, then implement the app, run tests, fix genuine issues and verify again. Do not stop at a plan or mockup.

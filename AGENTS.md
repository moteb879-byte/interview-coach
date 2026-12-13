# AGENTS.md — Interview Coach

## Mission
Build a working, bilingual interview practice web app for students, graduates, and job seekers. A user must be able to select a training track, answer questions, review transparent formative feedback, and save practice history locally. Treat this as an educational prototype, not a hiring or candidate-screening tool.

## Engineering conventions
- Inspect the repository, existing instructions, and scripts before changing files. Preserve useful existing functionality. If empty, initialize Next.js App Router, TypeScript (strict), Tailwind CSS and lucide-react. Use a supported dependency set and commit the lockfile. Do not introduce a second package manager.
- Target static export (`output: 'export'`), with no server-only runtime features. Keep personal data on the device. Use localStorage only for non-sensitive settings, favorites and practice summaries; do not persist raw voice recordings or transcripts by default. Never add API keys, paid integrations, accounts, database, ads or subscriptions to the MVP.
- Use shared typed translations, Arabic default, explicit document `lang` and `dir`, logical CSS properties, and a switch that preserves active session state. Arabic: IBM Plex Sans Arabic; English: Inter; provide fallback fonts.
- Separate question data, scoring logic, persistence, i18n, UI components, and page composition. Prefer testable pure functions. Validate stored data and recover gracefully from corrupted storage or quota failures. No unsafe HTML injection.
- Use accessible semantic elements, keyboard navigation, visible focus, contrast, reduced motion, labeled fields and status announcements. Do not communicate results through color alone. Ensure mobile layouts work at 320–430px.

## Visual system
Use `designs/` as visual references, not functional specifications. Dark navy #0F172A; teal #14B8A6; light background #F8FAFC; slate #64748B. Maintain calm professional styling, rounded cards, restrained gradients and clear typography. Recreate screens using actual HTML/CSS, not screenshots. Numbers, user avatars, subscription badges, backend diagrams, and any AI claims in the mockups are illustrative only, not implementation requirements. Never display invented personal scores or achievements as actual data.

## Functional requirements
- Dashboard with empty states and real derived practice summaries.
- Session setup: track, difficulty, 5 or 10 questions and optional timer (60/120/180 seconds per question). Select distinct question IDs; handle insufficient pools clearly.
- Interview: question, progress, start/pause/resume timer, text answer, skip, review before finish, session cancellation confirmation. Timer expiration must not delete typed work. Preserve the current answer during language changes. Do not expose model answers until review or question-bank study mode.
- Optional microphone recording and local playback only if browser supports it and the user explicitly grants permission. Explain limits and offer text-only fallback. Stop media tracks on cancel, completion, unmount or denial; do not upload or persist audio. No claim to assess tone, confidence, accent or personality from audio.
- Bilingual bank of at least 60 distinct questions with categories (general, behavioral, technical, specialty), difficulty, track tags, useful answer guidance and stable IDs. Include industrial chemistry/lab quality and other broadly useful tracks. Search and filter; favorites.
- Results: transparent practice rubric, self-assessment, per-question review, improvement suggestions, comparison with learning guidance. No fake AI, invented scores, or claim to predict hiring decisions. Skips and blank answers must be handled consistently.
- History: locally saved session summaries, actual aggregate metrics, clear empty state, delete with confirmation. Learning library: STAR framework, preparation checklists, sample answer guidance and improvement plan.
- Privacy notice and settings including language, theme, optional timer defaults, and reset local data with confirmation. Print-friendly results page; browser Save as PDF is acceptable.

## Quality gates
Run lint, type checking, automated unit tests and a production build. Verify the core flows in a real browser where available, on desktop and mobile. Test RTL/LTR and keyboard navigation. Test with deterministic synthetic data labeled as such. Document commands, actual outcomes, failures and constraints. Capture real UI screenshots only if browser screenshot tooling is available. Do not claim a test passed if not executed. Record a genuine defect or usability improvement, its reproduction, change and retest in TEST_REPORT.md. Never fabricate evidence.

## Deliverables
Working source, README.md, TEST_REPORT.md, question dataset, and automated tests. Update README with setup, build, deployment, data/privacy limits, architecture and how to use the app. Keep the instructor-facing demonstration reproducible. Do not deploy or publish a repository without explicit authorization.

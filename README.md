# Interview Coach · مدرب المقابلات الوظيفية

Arabic-first bilingual practice for students and job seekers. No account, server API or AI evaluation.

## Run

Use Node 24 and npm. From this folder run `npm ci` and `npm run dev`. Open http://localhost:3000. The first build needs no remote fonts. For a production check run the following.

```sh
npm run lint
npm run typecheck
npm test
npm run build
python3 -m http.server 3000 -d out
```

In a second terminal run `npm run browser`. Set CHROME to the Chromium executable if different from /usr/bin/chromium. This suite uses fictional data in an isolated profile and a fake audio source. Use only with the trusted local build. Screenshots and a print sample go into evidence/.

## Demo

اختر «ابدأ التدريب الآن»، ثم المسار والصعوبة وعدد الأسئلة والمؤقت. اكتب إجابة أو سجّل محلياً ثم أوقف التسجيل قبل الانتقال. في المراجعة قيّم كل إجابة وفق المعايير الأربعة واحفظ النتيجة. من السجل يمكنك حذف محاولة، ومن الإعدادات يمكنك مسح البيانات.

Use English in the header to switch at any time. Choose General, All, 5 and 120 seconds. Type a fictional answer, skip the rest and rate it 4, 3, 2, 3. Expect 75%, coverage 1/5 and four skips. Print before leaving results. Review bookmarks in the bank and try the library checklist. On mobile use the menu for settings and library.

## Design and data

Next App Router, strict TypeScript, Tailwind 4 and Lucide. app/page.tsx composes screens and manages in-memory practice. components/audio.tsx uses MediaRecorder. lib/questions.ts holds 60 stable IDs, bilingual prompts and outlines. lib/i18n.ts provides typed Arabic/English pairs. lib/core.ts contains timer and scoring functions. lib/storage.ts validates version 1 summaries. Original design boards are references only. The office banner was generated for this implementation.

Each track has 12 questions, six per level. Choose All for ten. A filtered session may be shorter. The countdown starts automatically, pauses on review and never submits. Score is the rounded mean of fully rated answers, each worth 100 × sum / 16. Zero counts. Blank and incomplete ratings are excluded. History averages scored sessions equally and shows the last seven scored attempts when at least two exist. Results are subjective learning aids.

Only language, theme, timer preference, favorites and dated summaries (IDs, totals and skip counts) persist locally under coach.v1. No cross-device sync. Browser clearing removes history. Failed writes show a warning. Leaving or reloading loses drafts, audio and the detailed report. Pause, previous, next and review finalize active recordings. Skip and replacement require confirmation when an active or saved clip would be lost. Explicit deletion, confirmed cancellation and leaving results discard the relevant audio. Microphone requires localhost or HTTPS, permission and browser support. Recording is optional. Printed files contain written answers and should be kept private.

## Static hosting

Serve the **contents** of out/ over HTTPS at the site root. Do not open index.html via file URLs. For GitHub Pages at /repo build with `NEXT_PUBLIC_BASE_PATH=/repo npm run build` and include an empty .nojekyll in the published directory to preserve _next. Use no trailing slash on the prefix. Rebuild without the variable for root hosting. Publish only the export, never the source or evidence. The Pages workflow validates the project and publishes out/ from main when GitHub Actions is enabled as the Pages source.

Additional browser checks: run `node tests/extra.mjs` with the static server running.

## Auditing this release

The separate release ZIP opens directly into the project root. Use a new directory. To inspect the included production export without installing packages, run `python3 -m http.server 3000 -d out` here and visit http://localhost:3000. Stop the server before starting a development server on the same port. Use npm ci for source work. Installed libraries are deliberately omitted. The lockfile pins direct and transitive dependencies.

In the release ZIP, run `sha256sum -c SHA256SUMS` on Linux before changing or rebuilding files. The manifest covers every packaged file other than itself. For a new export, run npm run build before serving out/. Build and test commands overwrite generated content.

With the production server running, use `node tests/screens.mjs` to reproduce the nine views in both languages at desktop and mobile widths. The PNGs under evidence/screens are named by device, language and view. Random question selection and timestamps can vary. lib/ar.json and lib/en.json hold UI strings, lib/i18n.ts holds shared bilingual learning text, screen labels and rubrics, and lib/questions.ts holds prompts and answer outlines. The Markdown assignment template and approved boards are original inputs. Consult TEST_REPORT.md for actual outcomes.

## Version 2 verification

Use node tests/regression.mjs with the root production server on port 3000. This exercises timer defaults, microphone transitions, keyboard trapping, malformed data and repeated actions. The layout suite also captures evidence/widths at 320, 430, 768 and 1024 px in addition to evidence/screens at 375 and 1440 px.

For the local project-site check, run the following in a separate working copy with dependencies installed.

```sh
NEXT_PUBLIC_BASE_PATH=/interview-coach npm run build
mkdir -p preview/interview-coach
cp -R out/. preview/interview-coach/
python3 -m http.server 3067 -d preview
```

In another terminal run node tests/prefix.mjs. The packaged out/ is the root build. Rebuild with the prefix before hosting under a repository name.

# Sankofa A+ Mastery

Sankofa A+ Mastery is a study project for CompTIA A+ V15 Core 1 (220-1201) and Core 2 (220-1202). This repository tracks the migration of the existing Study Site and its release evidence.

- [Migration handbook](docs/migration.md)
- [Release history](CHANGELOG.md)
- [Delivery board](https://github.com/orgs/Sankofa-Digital-Studio/projects/10)
- [Contributing and support](CONTRIBUTING.md)
- [Reporting security or assessment exposure](SECURITY.md)
- [Copyright and permitted use](LICENSE)

## Run the study site locally

Run `python -m http.server 4173 --directory site` from the repository root, then open `http://localhost:4173/`. The site runs in the browser without a database connection.

## Hosting and learner progress

The `site/` directory packages the live Study Site's public browser assets. The JavaScript and CSS came from the live URL. The portable HTML shell was rebuilt from the rendered page with relative URLs.

Browser progress stays on its original site address. To transfer it, open **Study data** on the original site and select **Download backup**. Open **Study data** on the new site and select **Import and merge**. Confirm your activity in **History**.

The three unpublished A+ variants have no saved Site versions and require source comparison before any material is selected for reuse. The existing [Study Site](https://sankofa-aplus-mastery-study.regalsnail34.chatgpt.site/) is public. Repository visibility and learner-site access are managed separately.

This is an independent learning project. CompTIA and A+ are marks of their respective owners. Refer to CompTIA for official exam objectives and certification information.

## Core 1 lessons

The [learner catalog](site/core-1/index.html) includes the combined mock exam and flashcards, Lesson 01 formative assessment, and Lessons 02–05 labs, formative assessments and Word workbooks. Serve the repository locally and open `/core-1/` to use the HTML pages.

Lesson 06 adds the [networking lab](site/core-1/06/index.html) and [formative quiz](site/core-1/06/quiz.html). Learners diagnose a fictional small-office service ticket. The Lessons 01–05 cumulative mock retains its original scope.

Lesson 01’s Signal Trace Lab uses original text and diagrams. The earlier motherboard image, embedded-image lab and Word addendum are withheld from the served learner package pending publication clearance. Their historical Git revisions are retained. The authoring library, lecturer scripts, marking tools and memoranda are restricted materials.
## Core 1 learner catalogue

Open [Lessons](https://sankofa-aplus-mastery.vercel.app/#lessons) or [the full catalogue](https://sankofa-aplus-mastery.vercel.app/core-1/index.html). Lessons 1–5 follow the Sankofa student workbook v2 sequence. The separate networking notes filed under 5 are supplementary. Course numbers are not exam domain numbers.

Each workbook includes a practical plan, three auto-scored decisions, written questions and corrections. Written work needs review. The domain summary counter does not award workbook credit. Workbook notes and card schedules stay in the current browser, outside workspace backups. Print notes before switching devices. Lecturer material and portal PDFs remain private.

[Practice](https://sankofa-aplus-mastery.vercel.app/core-1/practice/index.html) contains five decks of 100 cards and a timed 50-question mock exam. Its marks are independent practice results.

## Responsive study and offline use

Open the dashboard online once. Wait for **Ready offline** before disconnecting. On a supported browser, install from the browser menu or the Install app button when offered. The service worker stores only listed, same-origin course assets. External references need connectivity. Private browsing and storage eviction can remove saved work.

The dashboard prioritises a running exam, then a missed workbook case, then the last unfinished workbook. A case score records three decisions only. Learners can retry missed mock questions without changing the original mark. No free-text work leaves the device through this feature. The separate workspace backup does not include case scores, exam attempts, workbook entries or deck schedules.

The static interface adapts the Sankofa Visual Template Library progress ribbon and Repair Studio patterns. To refresh offline content, update the asset list and increment the cache name in site/sw.js. Test with a fresh profile and with a previous release installed. Close existing windows to allow a waiting release to activate.

### Regression check

With Node, Playwright and Microsoft Edge available, serve site/ at localhost with JavaScript MIME types for .mjs files. Run node tests/course.cjs http://127.0.0.1:4191/ using your server address. The test uses an isolated browser context and synthetic practice records.

## Lessons 01–05 · Guided practice

Start from the lesson title. Each session budgets 52 minutes for a prediction, an explanation, a worked example, an investigation, an assessment and a customer handover. This is an estimate for learners doing the written work. Optional labs, flashcard decks, reference questions and the timed mock are separate. No minimum timer is imposed.

Use Reference workbook to revisit the previous ten sections and saved answers. Guided work uses separate browser storage. Print the handover before changing devices. A stage number shows position only. Three scored practical decisions and four scored knowledge checks do not grade a written explanation. Synthetic data only.

Run node tests/lessons.cjs http://127.0.0.1:4197/ against the served site with Playwright and Edge. The browser test checks offline navigation, layout, response separation, marking and the five-deck library.

## Skills labs · Lessons 01–05

Open Skills lab from a guided lesson or the catalogue. Each worked example includes a two-minute comparison inside its existing seven-minute stage. The 27 follow-up activities have independent local notes, comparison prompts and scored checks. Their results stay separate from the timed mock and the guided-workbook mark. Use fictional records only. Review missed choices through Find a missed or new check.

Run node tests/skills.cjs with the served site URL as its argument. The test uses an isolated browser profile and simulates offline access. Original portal documents, assessment exports and the private line register are excluded from the deployment.

## Shared learning controls
Run `node tools/learning.mjs` before serving site/ locally. Vercel runs this step automatically. The build copies the reviewed Visual Template Library public/learning files to ignored site/vendor/learning for offline caching. To update, review the library commit, set revision and SHA-256 hashes for its raw Git blobs in tools/learning.mjs, rebuild and run node tests/all-lessons.cjs with the served URL. Keep the question banks in A+. Bump the release ID for changes to cached assets.

## Lessons 01–08

[Open the six-level cases](https://sankofa-aplus-mastery.vercel.app/field/index.html) · [Teaching routes and review evidence](docs/field-practice.md)

## Signal Trace publication gate

Run `node tests/signal-trace.cjs http://127.0.0.1:4191/` with Playwright Chromium installed. Verify current learner links, both fault cases, keyboard feedback, narrow reflow and offline availability. Verify cache turnover separately from an older installed release on the same test origin. The legacy lab URL opens a link to the original Signal Trace Lab; saved learner records and their keys are unchanged.

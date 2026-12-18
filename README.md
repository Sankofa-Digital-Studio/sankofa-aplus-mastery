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

Lesson 01's motherboard lab and visual addendum are pending confirmation of the embedded image's publication rights. The authoring library, lecturer scripts, marking tools and memoranda are restricted materials.
## Core 1 learner catalogue

Open [Lessons](https://sankofa-aplus-mastery.vercel.app/#lessons) or [the full catalogue](https://sankofa-aplus-mastery.vercel.app/core-1/index.html). Lessons 1–5 follow the Sankofa student workbook v2 sequence. The separate networking notes filed under 5 are supplementary. Course numbers are not exam domain numbers.

Each workbook includes a practical plan, three auto-scored decisions, written questions and corrections. Written work needs review. The domain summary counter does not award workbook credit. Workbook notes and card schedules stay in the current browser, outside workspace backups. Print notes before switching devices. Lecturer material and portal PDFs remain private.

[Practice](https://sankofa-aplus-mastery.vercel.app/core-1/practice/index.html) contains five decks of 100 cards and a timed 50-question mock exam. Its marks are independent practice results.

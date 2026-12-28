# First batch of fixes and UX review, 2026-12-28

## Fixes made locally

C-1, C-2 and C-5 to C-9. See "Unreleased" in the [changelog](../CHANGELOG.md).

### How they were tested

The new publishing steps were run on a copy of the site, and the result was opened in Chrome.

- The published copy had no notes, PowerPoint or test page in it.
- All 11 pages loaded at 1440 x 900 and 390 x 844, with no missing images, errors or sideways scrolling.
- The phone menu opened on every page, and all 15 picture pop-ups opened at both sizes.
- All nine slides fit at 390, 768 and 1440 pixels wide. On the live site, all nine were cut off at 390 and 768. Desktop sizes are unchanged.
- The form blocked an empty entry, and would send the right details and lead to the live thank-you page. The message was stopped before it left the browser.

An earlier run showed missing images and page crashes. The small test server was overloaded; the repeat with a sturdier one was clean.

### Not tested

- A real contact form message, and the publishing steps on GitHub itself.
- Real phones, Safari and Firefox.

## UX and UI review

New items are C-18 to C-30 in [IMPROVEMENTS.md](../IMPROVEMENTS.md). C-4 and C-14 were extended.

It covered full pages at both sizes, an automated accessibility check (axe-core) on all 11 pages, and the menus of three comparable associations:

- AUTOMATIONSG / SIAA, https://www.siaa.org/ : membership types, member and partner directories, events, newsletter
- SGTech, https://www.sgtech.org.sg/ : benefits, fees, member directory, events, publications, annual reports
- International Federation of Robotics, https://ifr.org/ : member list, newsroom, position papers, case studies

Two others, automate.org and bara.org.uk, blocked the automated visit.

## Published

Published on 2026-12-28 as commit e07131a. The deployment succeeded.

- All 187 website files on the live site match the local files. One icon gave a temporary 503 error at first and matched when checked again.
- `docs`, `edits.pptx`, `test.html` and `.vscode` are no longer on the website.
- The page, slide, form and picture pop-up tests were repeated on the live site and passed.
- C-1, C-2 and C-5 to C-9 were removed from the improvements list. C-31 was added for the real form test.

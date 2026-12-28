# Fourth batch, 2026-12-28

Changed locally: C-11, C-12 and C-14. See "Unreleased" in the [changelog](../CHANGELOG.md).

## Page sizes (data loaded when a page opens, desktop)

| Page | Before | After |
|---|---|---|
| Network | 6.4 MB | 2.0 MB |
| Homepage | 4.7 MB | 1.5 MB |
| Activities | 2.7 MB | 1.0 MB |
| Organizations | 1.7 MB | 0.9 MB |
| Corporate Members | 1.4 MB | 0.8 MB |
| Agencies | 1.3 MB | 0.7 MB |
| About | 1.0 MB | 0.5 MB |
| Contact | 0.9 MB | 0.4 MB |
| Roadmap | 0.6 MB | 0.4 MB |

"Before" is from the first review, before the site font was added to every page. Scrolling the homepage to the end loads 2.2 MB in all.

## Decisions

- Picture descriptions use only words visible in each picture. Logos that show only initials, such as ATIS, JST, REPA and ZRIA, are described by those initials.
- The full-size articles were not shrunk, so their text stays readable when enlarged.

## How it was tested

The publishing steps were run on a copy, and the result was opened in Chrome at 1440 x 900 and 390 x 844.

- All 11 pages and the "page not found" page loaded every picture, with no errors or sideways scrolling.
- All 15 pictures enlarged, showed the right description, and closed with the button and the Esc key.
- All nine slides showed their picture, including when jumping ahead.
- All 25 member email links matched the address shown.
- Originals and smaller pictures were compared side by side for five examples.
- The automated accessibility check no longer reports missing names, missing descriptions or faint red buttons. It still flags white text over the moving background, which it cannot measure, and the items in C-34.

Some early test runs failed because of mistakes in the tests, and some test browsers crashed, once on the live site from before these changes. All affected checks passed when repeated.

## Not tested

- Real phones, Safari and Firefox, and a real screen reader.
- Whether each email app opens correctly. That depends on the visitor's device.

## Published

Published on 2026-12-28 as commit 428b191. The deployment succeeded.

- All 204 website files on the live site match the local files.
- The page, picture, slide, pop-up and email link tests were repeated on the live site and passed at both sizes.
- The phone test browser crashed once, on reaching Organizations after eight other pages. That page and the three after it then passed three times each in fresh browsers. The cause of the crash was not found.
- C-11, C-12 and C-14 were removed from the improvements list.

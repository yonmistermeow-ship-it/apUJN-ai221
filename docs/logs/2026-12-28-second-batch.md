# Second batch, 2026-12-28

Changed locally: C-19, C-25, C-26 and the first part of C-18. See "Unreleased" in the [changelog](../CHANGELOG.md).

## How it was tested

The publishing steps were run on a copy, and the result was opened in Chrome.

- All 11 pages loaded at 1440 x 900 and 390 x 844, with no missing images, errors or sideways scrolling. The phone menu and all 15 picture pop-ups worked.
- All 11 pages displayed text in Roboto Flex.
- The five pages in the menu were underlined correctly.
- Slides moved on by themselves after 7 seconds. After "Pause motion", the slides and background stayed still, including after using the arrows, and "Play motion" restarted the slides.
- With "reduce motion" switched on, the page started paused.
- The top of the homepage kept a steady height while its first word changed, at five sizes from 320 to 1440 pixels wide. A jump on sideways phones was found and fixed.

## Not tested

- Real phones, Safari and Firefox.
- The "Join APARA" button uses the same Google Form as "Join Us!". The form was not submitted.

## Still open

- White text on the red buttons, including the new one, is slightly too faint (C-14).
- Agencies, Organizations and Corporate Members are not in the menu, so nothing is underlined there (C-23).

## Published

Published on 2026-12-28 as commit 74a7823, with the Google Search Console file. The deployment succeeded.

- All 188 website files on the live site match the local files.
- The page, slide, menu, font and picture pop-up tests were repeated on the live site and passed.
- C-19, C-25 and C-26 were removed from the improvements list.

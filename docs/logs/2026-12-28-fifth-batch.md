# Fifth batch, 2026-12-28

Changed locally: C-18, C-33, C-34, and the first parts of C-23 and C-24. See "Unreleased" in the [changelog](../CHANGELOG.md).

## How it was tested

The publishing steps were run on a copy, and the result was opened in Chrome at 1440 x 900 and 390 x 844, next to the published version.

- All 11 pages and the "page not found" page loaded every picture, with no errors or sideways scrolling.
- The Partners menu opened by mouse, touch and keyboard, and marked the right page. The menu stayed on one line at nine widths from 992 to 1920 pixels.
- Member cards showed two to a row at 320 and 390 pixels, with nothing cut off. The page went from 11,756 to 4,534 pixels tall at 390.
- The four homepage section buttons opened the right pages.
- All 15 pictures opened with Enter or Space and closed from the keyboard, and the keyboard position returned to the picture.
- Pages with only heading changes are exactly as tall as before. The homepage is 232 pixels taller because of the new buttons.
- The automated accessibility check no longer reports heading order or main content. It still flags white text over the moving background, which it cannot measure.

## Found and fixed while testing

- "Join Us!" wrapped onto two lines on laptops. It already did so below 1200 pixels, and the new menu item made it wrap up to 1399.
- Long member emails broke in awkward places on phones.

## Sitemap message in Search Console

It reported "Sitemap could not be read". The live file opens normally, is valid, and lists 10 addresses that all work. Nothing on the site blocks it. The cause was not confirmed. See C-32.

## Not tested

Real phones, Safari, Firefox and a real screen reader.

# Third batch, 2026-12-28

Changed locally: C-13 and C-29. See "Unreleased" in the [changelog](../CHANGELOG.md).

## Decisions

- Titles and descriptions use only facts already on the site.
- The link preview uses the official logo files at their real size, 500 pixels wide, because no larger one was found in the project. Two pictures were made. The dark one was picked.

## How it was tested

The publishing steps were run on a copy, and the result was opened in Chrome.

- All 11 existing pages loaded at 1440 x 900 and 390 x 844, with no missing images, errors or sideways scrolling. The phone menu and all 15 picture pop-ups worked.
- The 10 public pages each had a unique title and description, the right address and a working preview picture.
- The sitemap was valid, and all 10 of its addresses opened.
- The "page not found" page worked at two wrong addresses, one inside folders that do not exist, at both sizes.

## Not tested

- How WhatsApp, LinkedIn and Facebook show the preview. They can only read the published site.
- Real phones, Safari and Firefox.

## Published

Published on 2026-12-28 as commit b6698b5. The deployment succeeded.

- All 191 website files on the live site match the local files.
- The page, share detail, sitemap and "page not found" tests were repeated on the live site and passed.
- The homepage, preview picture and sitemap opened for requests labelled as WhatsApp, Facebook, LinkedIn and Google. How each app displays the preview has not been seen.
- C-13 and C-29 were removed from the improvements list.

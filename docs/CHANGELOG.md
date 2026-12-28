# Changelog

Newest first. "Unreleased" means changed locally but not yet published.

## Unreleased

Nothing yet.

## 2026-12-28, fifth update

- Added a "Partners" menu with Agencies, Organizations and Corporate Members (C-23, first part). Menu items are closer together on laptops, and "Join Us!" no longer wraps onto two lines.
- Corporate Members shows two cards to a row on phones, and long email addresses break after the @ (C-24, first part).
- Homepage sections have buttons to About, Roadmap, the team and Network (C-18).
- Pictures that enlarge can be opened with a keyboard (C-33).
- Heading levels are in order, and every page marks its main content for screen readers (C-34).

## 2026-12-28, fourth update

- Pages load much less data. Pictures were shrunk, lower ones load only when needed, and articles on Network use small copies that open at full size (C-12).
- Homepage slides, partner logos and articles have real descriptions. Decorative top pictures are now skipped by screen readers (C-14).
- Enlarged pictures have a close button, the phone menu button and thank-you page icons have names, and red buttons are slightly darker for easier reading (C-14).
- Email links open the visitor's own email app. The Membership email no longer says "2025" (C-11).

To get an original picture back, use the version in commit `b6698b5`.

## 2026-12-28, third update

- Each page now has its own title and description for search engines, and names its main address (C-13).
- Shared links now show a title, description and preview picture (C-13).
- Added `sitemap.xml`, listing the 10 public pages (C-13). The thank-you page is kept out of search results.
- Added an APARA "page not found" page, `404.html` (C-29).

## 2026-12-28, second update

- Added "Join APARA" and "See our activities" buttons at the top of the homepage (C-18, first part).
- Every page now uses the same font, Roboto Flex. Removed three unused fonts from the homepage (C-19).
- Homepage slides now change every 7 seconds instead of 3. A "Pause motion" button stops the slides and the moving background, and both start paused for visitors whose device asks for reduced motion (C-25).
- The menu now underlines the current page (C-26).
- Added the Google Search Console verification file (C-32, first part).

## 2026-12-28

- Added the `docs` folder: site guide, changelog, improvements list and first review log.
- Added `.gitignore` to keep private notes, working files and password files out of the repository.
- Publishing now copies only website files, so `docs`, `edits.pptx`, `test.html` and `.vscode` are left out (C-1).
- The contact form now leads to the site's own thank-you page (C-2). Its topic menu is labelled "What is your enquiry about?" (C-8).
- Homepage slides now fit the screen on phones and tablets. They look the same as before on desktop (C-5).
- Restored the missing #SmartNationTogether logo on Agencies by renaming `apara-#snt.png` to `apara-snt.png` (C-6).
- The About page is now headed "About Us" (C-7).
- Corrected SGTech's website link (C-9).

## 2026-08-10

- Added the site icon (favicon) to every page.
- Added homepage slides for Global Future Summit, ATxEnterprise, the Shanghai embodied robot conference and IBEW. Replaced the IRE Guangzhou picture.
- Renamed homepage pictures by date or topic.

## 2026-04-07

- Updated the homepage slides: added the New Year 2026 message, Geo Connect Asia and IRE Guangzhou, and removed four older banners.
- Corrected the slide order.

## 2025-09-09

- First version of the site, with automatic publishing to GitHub Pages.

Entries before "Unreleased" were written on 2026-12-28 from the Git history.

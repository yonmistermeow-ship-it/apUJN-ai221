# First review, 2026-12-28

No website files were changed. Problems found are listed in [IMPROVEMENTS.md](../IMPROVEMENTS.md).

## What was checked

- The code of every page, and whether the live copy matches it. All HTML, CSS and script files matched.
- 11 live pages in Chrome, at 1440 x 900 (desktop) and 390 x 844 (simulated phone).
- Links, image loading, page weight, titles, descriptions and image text.
- The domain, HTTPS and email records.
- 144 pictures for location data, and the code history for passwords.

## What works

- All 11 pages load, with the menu and footer.
- The phone menu opened on every page.
- All picture pop-ups opened: 5 on Activities and 10 on Network.
- `http://www.apara.asia` moves visitors to the secure address.
- The "Join Us!" form opens.
- No passwords were found in the code, and no location data in the pictures.

## Evidence for the main problems

| ID | Evidence |
|---|---|
| C-2 | `https://charistasc.github.io/apara_webpage/thank-you.html` returned 404 |
| C-3 | `https://apara.asia` failed the certificate check on all five addresses. `66.96.163.134` returned 403; the other four are GitHub's |
| C-4 | The latest event slide is dated 2 to 4 September 2026 |
| C-5 | Slide text was cut off at the right edge at 390 pixels wide |
| C-6 | The browser asked for `assets/logos/apara-` and got 404 |
| C-9 | `sgtech.org.sg` timed out twice; `www.sgtech.org.sg` loaded |
| C-10 | `foolproof.com.sg` has no DNS record, with or without "www" |
| C-12 | The New Year slide is 4,400 pixels wide and shown at up to 1,000 |

## Not tested

- The contact form was not sent, so it is not known whether messages arrive.
- Only Chrome was used. No real phone, Safari or Firefox.
- Solidea Lab's Facebook link returned an error to the automated check, which may only mean Facebook blocks such checks.
- The text inside the six PDF downloads was not reviewed.

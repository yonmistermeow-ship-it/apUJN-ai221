# APARA website: how it works

Live site: https://www.apara.asia

This repository is public. Anyone can read these notes on GitHub once they are pushed, so keep private details out of them.

## How the site works

- It is a set of plain HTML pages. There is no build step.
- It is hosted on GitHub Pages. **Every push to `main` publishes the site**, through [static.yml](../.github/workflows/static.yml).
- That file copies only the website: `assets`, `css`, `script`, the `.html` pages in the main folder, `favicon.ico`, and `robots.txt` and `sitemap.xml` if they exist. `test.html` and everything else, including this folder, stay off the site. **If you add another folder or file type, add it there too.**

| What | Where |
|---|---|
| Pages | the `.html` files in the main folder |
| Top menu, shared by every page | [navbar.html](../navbar.html) |
| Footer, shared by every page | [footer.html](../footer.html) |
| Code that loads the menu and footer | [script/script.js](../script/script.js) |
| Shared styles | [css/style.css](../css/style.css) |
| Homepage slides | `assets/home/`, listed in [index.html](../index.html) |
| Wide pictures at the top of pages | `assets/hero_banners/` |
| Partner logos | `assets/logos/` |
| Member logos | `assets/corporate-members/` |
| Picture shown when a link is shared | `assets/link-preview.png` (1200 x 630) |
| "Page not found" page | [404.html](../404.html) |

The site also relies on outside services: Bootstrap and Font Awesome (layout and icons), Google Fonts, FormSubmit (contact form) and Google Forms ("Join Us!").

## Viewing the site on your computer

Opening a page by double-clicking it will not show the menu or footer. Use the Live Server extension in VS Code: open [index.html](../index.html) and choose "Go Live".

## Adding a page

1. Copy a simple page such as [roadmap.html](../roadmap.html) and give it a short lowercase name with hyphens, for example `annual-report.html`.
2. Change the main heading, the top picture and the content.
3. In the top part of the file, change the title, the description and the page address. The title and description each appear twice, and so does the address (`canonical` and `og:url`).
4. Keep the `navbar-container` and `footer-container` lines and the scripts at the bottom.
5. Add a link in [navbar.html](../navbar.html) or [footer.html](../footer.html). Partner pages go inside the "Partners" menu. Check that the menu still fits on one line at 992 pixels wide, because it is nearly full.
6. Add the page to [sitemap.xml](../sitemap.xml).
7. Give every picture a description in its `alt` text.
8. Do not use `#` in file names. It breaks the link.
9. Check the page at phone and desktop sizes.
10. Record it in [CHANGELOG.md](CHANGELOG.md).

## Changing the homepage slides

Each slide in [index.html](../index.html) has a picture block and a matching dot button. Add or remove both, and renumber the dots from 0. Name event pictures by date, such as `2026-09-02_event-name.jpeg`, so past events are easy to spot.

To change how long each slide shows, edit `SLIDE_SECONDS` near the bottom of [index.html](../index.html).

## Picture sizes

Large pictures make pages slow. Before adding one, shrink it to about:

| Use | Width |
|---|---|
| Top picture on a page | 2000 pixels |
| Homepage slide | up to 2000 pixels |
| Member logo | 720 pixels |
| Small copy in a `thumbs` folder | 640 to 1300 pixels |

Pictures that enlarge have a small copy in `thumbs` (`src`) and a full version (`data-img`). Copy an existing one, including `role="button"` and `tabindex="0"`, so it also works with a keyboard. Add `loading="lazy"` to pictures lower down the page.

To get back a picture from before 28 December 2026: `git show "b6698b5:path/to/picture.jpg" > picture.jpg`, in Git Bash.

## Menu highlight

[script/script.js](../script/script.js) underlines the current page in the menu by itself. A new page is underlined once it has a link in [navbar.html](../navbar.html).

## Google Search Console

`googlee7166ff0dcb6ce21.html` proves to Google who manages the site. Do not rename, edit or delete it, or access to Search Console will stop working.

## Keeping these records

- [CHANGELOG.md](CHANGELOG.md): add each change under "Unreleased". When it is published, move it under that date.
- [IMPROVEMENTS.md](IMPROVEMENTS.md): only what still needs fixing. Delete an item once its fix is published. Do not reuse its ID.
- `logs/`: one dated note for each review or larger piece of work.
- `NEEDED-FROM-OWNER.md`: questions for the owner. Git ignores it, so it stays on this computer and is **not backed up** by GitHub.

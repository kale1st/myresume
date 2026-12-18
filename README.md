# azizkale.com

Personal résumé site of Aziz Kale — a single static page written in plain
HTML, CSS and JavaScript. No framework, no build step, no dependencies.

Live: <https://azizkale.com/>

## Structure

```
public/                 ← everything that is published
  index.html            ← all page content (edit texts here)
  css/style.css         ← all styles; design tokens (colours, fonts) at the top
  js/main.js            ← small enhancements: mobile menu, footer year
  assets/
    aziz-kale-cv.pdf    ← downloadable résumé
    favicon.ico
    img/projects/       ← project screenshots
  robots.txt
  sitemap.xml
firebase.json           ← Firebase Hosting settings
```

The page works without JavaScript: every text is in `index.html`, so search
engines can read it directly.

## Run locally

Any static file server works. With Python:

```sh
python -m http.server 5500 --directory public
```

Then open <http://localhost:5500>.

Or with the Firebase CLI (same behaviour as production):

```sh
firebase serve --only hosting
```

## Common edits

| What                    | Where                                                           |
| ----------------------- | --------------------------------------------------------------- |
| Add a job               | `index.html` → section `#resume` → copy one `<li class="job">`  |
| Add a project           | `index.html` → section `#projects` → copy one `<article class="project-card">`, put the image in `assets/img/projects/` |
| Add an article          | `index.html` → section `#articles` → copy one `<a class="article-card">` |
| Replace the CV          | overwrite `public/assets/aziz-kale-cv.pdf` (keep the file name) |
| Change colours or fonts | top of `css/style.css` (`:root` variables)                      |

After changing content, also update `<lastmod>` in `public/sitemap.xml`.

## Deploy

```sh
firebase deploy --only hosting
```

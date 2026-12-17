# Editing guide for AI assistants

This is a student portfolio website for a level designer at The Game Assembly (TGA).
It is a plain static site: HTML pages, one stylesheet and one small script.
There is no build step, no framework and no package manager. Opening `index.html`
in a browser shows the site, and uploading the folder to any web host publishes it.

Keep it that way. Do not add frameworks, npm, bundlers or a CMS unless the student
explicitly asks for one.

## File map

| File | What it is |
| --- | --- |
| `index.html` | Home page: personal projects, group projects grid, showreel |
| `about.html` | About page: photo, text, resume download, contact |
| `personal-project-1.html`, `personal-project-2.html` | Long level design breakdowns (overview, process, walkthrough, closing thoughts, playthrough) |
| `game-project-1.html` … `game-project-8.html` | The eight TGA group projects (pitch, team, details, contributions) |
| `css/style.css` | All styling. Theme variables (colors, fonts, sizes) are in `:root` near the top |
| `js/site.js` | `SITE` settings (name, role, email, phone, LinkedIn, header image, footer note, menu). Builds the header, footer and contact blocks. Runs the showreel slideshow |
| `images/<page-name>/` | One image folder per page. Every placeholder image shows its own file path and size |
| `images/home/` | Images for the cards on the home page |
| `images/header.png` | Banner image at the top of every page |
| `images/awards/` | Award badges |
| `files/resume.pdf` | The downloadable CV (linked from `about.html`) |

## Rules

1. **Site-wide info lives in `SITE` in `js/site.js`.** The header, the footer, the About page contact
   block and the contact block at the bottom of group project pages are generated from it. Do not
   hard-code the name, email or phone in that markup. The name and role ALSO appear as plain text in
   these places, which must be updated by hand:
   - every page's `<title>` (and the role in the `<title>` of `index.html`)
   - the `<meta name="description">` in `index.html`
   - the portrait `alt` text in `about.html` and the `/Förnamn` signature at the end of the About text
   - the "Level Design:" credit on all eight `game-project-*.html` pages

   When the name or role changes, search all `*.html` files for the old value and replace every hit.
2. **Colors, fonts and sizes live in the `:root` block of `css/style.css`.** Change the variables
   instead of adding new hex codes. Fonts load from Google Fonts in the `@import` at the top of the file
   (right after the table of contents); to change a font, update both that URL and the `--font-*` variable.
3. **Reuse the existing building blocks** (table below) before writing new CSS. New CSS goes in the
   matching numbered section of `style.css`. Tablet fixes go in section 10 and phone fixes in section 11
   (`max-width: 760px`).
4. **Keep paths relative** (`images/...`, `css/style.css`), so the site works both locally and online.
5. **Every page has comments** marking its sections. Keep them accurate when you move things around.
6. **Images keep their own shape** inside `.frame` and are not cropped, which matters for level maps.
   Only fixed-shape slots crop with `object-fit: cover`: home project cards, game thumbnails, showreel,
   header banner, About portrait, group cover art and team logo.
   Keep each `<img>`'s `width`/`height` attributes roughly matching the real image's aspect ratio.
7. **After editing, check the page at desktop width, at about 800 px (just above the phone layout) and
   at 375 px.** Nothing should scroll sideways.
8. **Use lowercase file names with hyphens, no spaces and no å/ä/ö** (for example
   `harbor-heist-act-1-map.jpg`), and rename files the student gives you to match. Web hosts are
   case-sensitive: `Map.PNG` and `map.png` are different files online even though Windows treats them as
   the same, so an image that shows locally can be missing after publishing.
9. **`js/site.js` must stay the last line before `</body>`** on every page. It fills in the
   `data-include` placeholders, so it has to run after them.

## Recipes

**Change name, role, email, phone or LinkedIn:** edit `SITE` in `js/site.js`. Write the phone number in
international form (`+46 70 111 22 33`) so tap-to-call works for recruiters abroad. Then update the
plain-text copies of the name and role listed in rule 1.

**Resume:** replace `files/resume.pdf` with the student's CV (same file name), or change the `href` of the
`resume-card` link in `about.html`.

**Change the look:** edit the `:root` variables in `css/style.css`. For example `--color-accent` is the
lavender used on buttons and underlines, and `--color-page` / `--color-panel` / `--color-box` are the
three background shades.

**Replace an image:** overwrite the placeholder file with the student's image under the same name,
or put the new file in the page's image folder and update the `src`. A `.jpg` is fine. Update the
`width`/`height` attributes to the new image's pixel size (or the same ratio). Keep images under about
2000 px wide and 500 KB. If a tall (portrait) image goes into a wide slot, add `frame--portrait` to its
frame (`<figure class="frame frame--portrait">`) so it does not grow huge.

**New image slot without a placeholder:** copy any existing placeholder image to the new path to keep the
page from showing a broken image, and tell the student which file to replace.

**Videos:** every video slot is a `<div class="video ...">`. A placeholder looks like
`<div class="video video--placeholder">Trailer or highlight video</div>`. To add a YouTube video,
replace the placeholder with this (keep any extra class such as `video--inset`):

```html
<div class="video">
  <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
          title="Short description of the video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen loading="lazy"></iframe>
</div>
```

`VIDEO_ID` is the part after `watch?v=` or after `youtu.be/`.
**Important:** YouTube refuses to play embeds on a page opened by double-clicking the file (`file://`) and
shows "Error 153". That is expected, not a bug. The video plays once the site is online, or when the
site is previewed through a local web server (for example run `python -m http.server 8000` in the folder
and open `http://localhost:8000`).

- Video file in the repo (keep it small, under ~20 MB):
  `<div class="video"><video src="images/personal-project-1/clip.mp4" controls muted playsinline></video></div>`
- Short looping clip instead of a GIF: add `autoplay loop` and remove `controls`.
- Real GIF: replace the whole video div with
  `<figure class="frame video--inset"><img src="images/personal-project-1/process.gif" width="865" height="485" alt="..."></figure>`.
- Remove a video: delete the whole `<div class="video ...">` (and its comment).

**Rename a project:** change the card title in `index.html`, the `<h1>`, tagline and `<title>` of the
project page, and the text of the next-project button that points to it (see Pager below).

**Pager (personal project pages):** the `<nav class="pager">` at the bottom has "← Back" and a
next-project button whose text is the next project's title, e.g. `Personal Project 2 →`. The buttons of all
personal project pages should form a loop. With only one personal project, delete the next-project button.

**Add a personal project** (example: number 3):
1. Copy `personal-project-1.html` to `personal-project-3.html` and copy the folder
   `images/personal-project-1/` to `images/personal-project-3/`.
2. In the new page, replace `personal-project-1/` with `personal-project-3/` in all image paths, and
   change the `<title>`, `<h1>` and tagline.
3. Copy `images/home/personal-project-1.png` to `images/home/personal-project-3.png` and add a new
   `<article class="feature ...">` card in `index.html` that links to the page. Alternate
   `feature--left` and `feature--right` for the zig-zag.
4. Update the pager buttons so the projects form a loop.
5. Swap in the student's own images and text.

**Remove a personal project:** delete its card in `index.html`, its HTML file, its image folder and its
home card image (`images/home/personal-project-N.png`), and fix the pager on the remaining page(s).

**Group project finished (remove "Coming soon"):** in `index.html`, change that card's
`<div class="game-card__link">` … `</div>` to `<a class="game-card__link" href="game-project-N.html">` … `</a>`,
delete the `<span class="badge-coming-soon">…</span>`, and update the title and genre (card 8 still says
"Game Title TBD" / "Genre TBD", and card 7 has an "(In progress!)" note). To mark a card as coming soon,
do the opposite. Fill in `game-project-N.html` as well.

**Group grid columns:** set `--game-columns` in `:root` (2 by default; with 8 projects, 2 or 4 gives even rows).
The award badges beside a card only fit in the left column of the 2-column grid.

**Awards:** delete these blocks to remove awards, or paste them in to add some.
On a home page card, inside `<li class="game-card">` before the link:

```html
<div class="game-card__awards">
  <img src="images/awards/award-1.png" width="134" height="133" alt="Award: Winner">
  <img src="images/awards/award-2.png" width="134" height="133" alt="Award: People's Choice">
</div>
```

On a group project page, small badges next to the title (inside `<header class="game-page__header">`,
after the title's `<div>`):

```html
<div class="game-page__header-awards">
  <img src="images/awards/award-1.png" width="63" height="63" alt="Award: Winner">
  <img src="images/awards/award-2.png" width="63" height="63" alt="Award: People's Choice">
</div>
```

and big badges to the right of the pitch (last child of `<div class="game-overview">`):

```html
<div class="game-overview__awards">
  <img src="images/awards/award-1.png" width="148" height="148" alt="Award: Winner">
  <img src="images/awards/award-2.png" width="148" height="148" alt="Award: People's Choice">
</div>
```

Official badges (for example from The Rookies) can replace the files in `images/awards/`.

**Showreel:** each `<li>` in `.slideshow__thumbs` in `index.html` is one image. Add, remove or reorder
the `<li>` items; the big image and the arrows follow automatically.

**Project page chapters:** each chapter is a `<section class="project-panel">` with a `<h2 class="heading">`.
Delete a whole section to remove a chapter, or copy one to add a chapter. A `.project-panel` has no side
padding of its own, so put content inside `.split`, `.act`, `.duo-group`, `.steps`, or a `.box` with
`overview-text`/`closing`, which add the side spacing.
To add more of something, copy a `.split` row (Process), a whole `<div class="act">` (Walkthrough, e.g.
Act Three) or a `.duo` row inside a `.duo-group`.

**Labels on top of an image** (map callouts):
`<span class="overlay-label" style="left: 30%; top: 20%">1. Area name</span>`.
Put it inside the element that has the `frame` class and directly wraps the `<img>`. Usually that is
`<figure class="frame">`; when the image has a caption it is `<figure><div class="frame"><img></div><figcaption>`,
and the label goes inside the `<div class="frame">`. `left`/`top` are measured from the image's top-left
corner. Use `overlay-label--corner` for a bottom-right label. Check label positions at 375 px wide too.

**Menu buttons:** edit `menu` in `SITE` (`js/site.js`). They appear in the header, the footer and at the
bottom of every group project page.

**Footer internship note:** edit `internshipNote` in `SITE`. The dates change every year.

**Header banner:** set `headerImage` in `SITE` (or overwrite `images/header.png`). Best at 4:1, at least
2126 × 534 px. The left part sits behind the name and is darkened automatically, so put the interesting
part of the picture on the right. For other shapes, set `--header-image-position` in `:root`
(e.g. `center 30%`) to choose which strip shows.

**Add a new page** (e.g. "Tools" or "Writing"): copy `about.html` and keep its skeleton:
`<link rel="stylesheet" href="css/style.css">` in `<head>`, `<div data-include="header"></div>` first in
`<body>`, one `<main id="main">` with one `<h1>`, `<div data-include="footer"></div>`, and
`<script src="js/site.js"></script>` as the last line before `</body>`. Add the page to `menu` in `SITE`
if it should get a button. Available `data-include` parts: `header`, `footer`, `about-contact`, `contact-card`.

## Building blocks

| Class | Use |
| --- | --- |
| `.container` | Centered 980 px column |
| `.panel` | Big rounded dark-red panel (home page sections) |
| `.project-panel` | One chapter on a personal project page (no side padding of its own) |
| `.box` (+ `.box--roomy`) | Dark rounded text box |
| `.heading` | Big Bitter title with lavender underline |
| `.subheading` | Letter-spaced uppercase title with underline |
| `.label`, `.mini-label` | Small titles at the top of boxes |
| `.prose` | Puts an empty line between paragraphs |
| `.frame` (+ `.frame--portrait`) | Image with a thin rounded frame |
| `.caption`, `.caption--accent`, `.caption--left` | Text under an image |
| `.overlay-label` (+ `--corner`) | Text on top of an image |
| `.video`, `.video--placeholder`, `.video--inset` | 16:9 video slot |
| `.columns-2` | Two text columns |
| `.split` | Text column left, images right |
| `.media-row`, `.media-stack` | Images side by side / stacked |
| `.steps__intro`, `.steps`, `.steps__item`, `.steps__media` | Before → after image sequence with arrows |
| `.act`, `.act__grid`, `.act__col`, `.act__map`, `.act__row`, `.act__wide` | Walkthrough act: map + screenshots + text |
| `.duo-group` > `.duo` | Text box next to an image or video. A `.duo` sits inside a `.duo-group` (or an `.act`) |
| `.pager` | "← Back" and next-project buttons |
| `.button`, `.button--small` | Pill buttons |
| `.feature--left`, `.feature--right` | Big project cards on the home page |
| `.game-card`, `.badge-coming-soon` | Group project thumbnails |
| `.game-page`, `.game-overview`, `.pitch-box`, `.team-box`, `.details-box`, `.contributions` | Group project page parts |

## Placeholder text

Template text is written as instructions to the student ("Describe…", "Name Surname", "Förnamn
Efternamn", "Area name", "Game Project 1"). When filling in a page, replace all of it.

Before publishing, search the `*.html` files and `js/site.js` (not AGENTS.md or README.md, which always
match), ignoring upper/lower case, for:
`Förnamn`, `Efternamn`, `fornamn`, `Name Surname`, `Area name`, `Game Project`, `Personal Project`,
`Game Title`, `TBD`, `Engine name`, `X weeks`, `Describe`, `Explain`, `Write `, `Replace this`,
`A short one-line`, `One or two sentences`, `example.com`, `123 45 67`, `your-profile`, `video--placeholder`.
Also open the site and look for any image that still shows a file path on a grid.

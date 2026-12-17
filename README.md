# TGA Portfolio Template

A ready-made portfolio website for level design students at The Game Assembly.
It is plain HTML and CSS: no Wix, no WordPress, no build tools. You change it by asking an AI
assistant (Claude Code, ChatGPT, Gemini, …) in normal language, and you publish it by uploading
the folder to any web host.

**Pages included**

- `index.html`: home page with two personal projects, the eight group projects and a showreel
- `about.html`: photo, introduction, resume download and contact
- `personal-project-1.html` and `-2.html`: long level design breakdowns
- `game-project-1.html` … `-8.html`: one page per TGA game project

Every image is a placeholder that shows its own file name and size, so you can see exactly which
file to replace.

## 1. Get your own copy

**With GitHub (recommended):** on this repository's page click **Use this template → Create a new
repository**. Give it a name and choose **Public** (free GitHub Pages hosting needs a public repository).
Then get it onto your computer: in GitHub Desktop use **File → Clone repository**, or ask Claude Code:
"clone https://github.com/your-username/your-repository into my Documents folder".

**Without GitHub:** click **Code → Download ZIP** and unzip it.

## 2. Look at it

Double-click `index.html`. The site opens in your browser. Refresh the page after every change.

YouTube videos do not play on a page opened by double-clicking (they show "Error 153"). That is
normal: they work once the site is online. To test them on your computer, ask Claude Code to
"start a local web server for this folder", or run `python -m http.server 8000` in the folder and open
http://localhost:8000.

## 3. Make it yours with AI

Open the folder in Claude Code. The file `AGENTS.md` explains how the site is built, and Claude Code
reads it automatically (through `CLAUDE.md`). If you use another assistant, give it `AGENTS.md` first,
together with the files you want to change.

Example requests:

- "My name is Anna Andersson. Email anna@example.com, phone +46 70 123 45 67, LinkedIn https://linkedin.com/in/anna. Update the whole site."
- "Use `C:\Users\anna\Pictures\banner.png` as the header image."
- "Fill in `game-project-3.html` with this information: …" (paste your notes)
- "Add this YouTube video as the playthrough on personal project 1: https://youtu.be/…"
- "Rename Personal Project 1 to Harbor Heist and use these screenshots: …"
- "I only have one personal project. Remove the second one."
- "Game project 7 is finished, remove the Coming soon badge."
- "Change the purple accent color to teal."

Tips

- Replace a placeholder image by saving your image under the same file name, or ask the AI to do it.
- Name image files in lowercase with hyphens and no spaces or å/ä/ö (`act-1-map.jpg`, not
  `Act 1 Map.PNG`). Web hosts treat upper and lower case as different names, so a badly named
  image can work on your computer and be missing online.
- Make images small before adding them: around 2000 px wide at most and under 500 KB
  (for example with [Squoosh](https://squoosh.app)).
- Check the site on your phone, or make the browser window narrow.
- Update the internship dates in the footer (`js/site.js`) and replace `files/resume.pdf` with your CV.
- If you use GitHub, commit and push after each working session (ask Claude Code: "commit and push my
  changes"), because the hosting options below publish what is on GitHub.

## 4. Publish it

**Hostinger (or any other web host):** buy the cheapest web hosting plan and a domain
(for example `yourname.se`). In Hostinger's control panel (hPanel), open the **File Manager** for your
website, go into the `public_html` folder, delete the default file that is already there, and upload
everything in this folder, so that `index.html` sits directly inside `public_html`. Turn on the free SSL
certificate so the site uses `https://`.

Hostinger can also deploy straight from GitHub: in hPanel go to your website's **Advanced → Git**,
connect your repository and the `main` branch, and deploy to `public_html` (the folder must be empty the
first time). After that you can redeploy, or set up automatic deployment, whenever you push. Menu names
in hPanel change now and then; Hostinger's help pages have the current steps.

**Free option, GitHub Pages:** in your repository go to **Settings → Pages**, choose
**Deploy from a branch**, pick `main` and `/ (root)`, and save. The site appears at
`https://your-username.github.io/your-repository/` after a minute or two. You can connect your own
domain later.

## 5. Before you send the link to anyone

Ask your AI assistant: "Check the site for leftover placeholder text and images, using the list in
AGENTS.md." Or search the `.html` files and `js/site.js` yourself for `Förnamn`, `Name Surname`,
`Area name`, `Describe`, `TBD` and `example.com`. Also check that:

- every project has real images and a video
- `files/resume.pdf` is your own CV
- the internship dates in the footer are this year's
- the site looks right on a phone

## Folder overview

```
index.html, about.html, personal-project-*.html, game-project-*.html
css/style.css     all colors, fonts and layout (theme settings at the top)
js/site.js        your name, contact info, menu, footer text
images/           one folder per page, plus header.png and awards/
files/resume.pdf  your CV
AGENTS.md         instructions for AI assistants (CLAUDE.md points to it)
```

# JEMHelp website (redesign draft)

Last updated: 2026-12-05

Built by Claude (Anthropic) on 2026-12-05 for Jim Mitchell, as a working draft of the redesigned www.jemhelp.net. It replaces the Google Sites version only when Jim decides it is ready.

## What this is

A static website made with [Eleventy](https://www.11ty.dev/). Each page is a plain Markdown file under `src/`. A build step turns them into ordinary HTML in `_site/`, and [Pagefind](https://pagefind.app/) adds site search. Every page has a site search box in the header and a "Find on this page" bar.

| Folder or file | What it holds |
| --- | --- |
| `src/index.njk` | Home page |
| `src/technology/`, `src/buildings/`, `src/boards/`, `src/faculty/`, `src/about/` | The six menu sections (Home is the sixth) |
| `src/_data/site.json` | Name, tagline, email, phone, NotebookLM links, `testMode` |
| `src/_data/nav.json` | The top menu |
| `src/_data/redirects.json` | Old Google Sites addresses and where each now goes |
| `src/_includes/base.njk` | The page layout (header, menu, search, footer) |
| `src/assets/css/site.css` | All colors, fonts and spacing |
| `src/assets/js/find.js` | Find-on-page |
| `src/assets/fonts/` | Source Serif 4 and Source Sans 3 (free, SIL Open Font License) |

`node_modules/` and `_site/` are created by the commands below and are not kept in the repository.

## Preview on your computer

1. Install Node.js 22 LTS from https://nodejs.org (one time).
2. Open a terminal in this folder and run `npm install` (one time, and after any change to `package.json`).
3. Run `npm start`, then open http://localhost:8080. The page reloads as you save files. Press Ctrl+C to stop.

Site search works only after a full build (`npm start` does one at the start). Find-on-page always works.

## Editing a page

Each Markdown page starts with a front-matter block:

```yaml
---
title: AI for Nonprofits          # page heading and browser tab
description: One or two sentences  # shown in Google results and on section cards
order: 1                           # position on the section's card grid
updated: 2026-12-05                # optional; shows "Last updated December 5, 2026"
---
```

Below it is ordinary Markdown: `## Heading` makes a section and an "On this page" entry, `- item` makes a bullet, `[text](https://link)` makes a link. Links to other sites open in a new tab automatically. To add a page, copy a page in the same folder, rename it, and change the front matter; it appears on the section's card grid by itself.

To change the look, edit the variables at the top of `site.css` (colors `--navy`, `--clay`; fonts `--serif`, `--sans`). To try Palatino instead of Source Serif 4, set `--serif: 'Palatino Linotype', Palatino, 'Book Antiqua', serif;`.

## Publishing a test copy on GitHub Pages

1. Put this folder in a GitHub repository (GitHub Desktop: File > Add local repository, then Publish repository). GitHub Pages is free only for public repositories on a free plan; the site has nothing private in it.
2. Move `setup/deploy.yml` into a new folder `.github/workflows/` (create both folders; the leading dot matters). Claude could not write into `.github` on your drive, so it is parked in `setup/` until you move it.
3. In the repository on github.com: Settings > Pages > Source: **GitHub Actions**.
4. Each push to `main` runs `.github/workflows/deploy.yml` and publishes to `https://<your-user>.github.io/<repo-name>/`.

While `testMode` is `true` in `site.json`, every page carries `noindex` and `robots.txt` blocks search engines, so the test copy cannot compete with the live site.

## Go-live checklist (when you like it)

1. `site.json`: set `testMode` to `false`.
2. `src/robots.txt`: replace with `User-agent: *`, `Allow: /`, `Sitemap: https://www.jemhelp.net/sitemap.xml`.
3. In `.github/workflows/deploy.yml`, set `PATH_PREFIX: /`.
4. Add a file `src/CNAME` containing `www.jemhelp.net`, and add it to the passthrough list in `eleventy.config.js` (or set the custom domain under Settings > Pages).
5. At GoDaddy, change only the `www` CNAME from `ghs.google.com` to `<your-user>.github.io`. Add the four GitHub Pages A records for the bare domain if you want jemhelp.net without www to work. **Do not touch the MX records**: they carry your Google Workspace email.
6. Settings > Pages: tick **Enforce HTTPS** once the certificate appears (can take up to a day).
7. Unpublish the Google Sites version only after the new site answers at www.jemhelp.net.
8. Google Search Console: add the domain, submit `sitemap.xml`, and request removal of the old `sites.google.com/a/jemhelp.net/www` address.

The old Google Sites addresses keep working: `redirects.json` builds a small forwarding page at each one.

## What changed from the Google Sites version

- Menu cut from 9 items to 6: Home, Technology & AI, Buildings, Nonprofit Boards, Faculty & Courses, About.
- Computers + AI Tools became **Technology & AI**; the three Teams pages became one Teams page; Excel for Data Handling became a section of the Excel page.
- Academics and the AI-built simulations moved to **Faculty & Courses**, kept apart from the nonprofit material.
- Resources was split: building resources went to Buildings, technology principles and learning guides went to Technology & AI.
- Contact and Fees became one **How I Help** page with a clear "Ask Jim" call to action, also in the header of every page.
- Testimonials kept word for word, under About.
- Wording was lightly edited for clarity except quotations, which are verbatim.

## Ideas not yet done

- A headshot on the About page.
- A logo version without the old "Areas: Computers & Buildings" line.
- A Google Form for new requests in place of email only.

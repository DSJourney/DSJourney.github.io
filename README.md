# Diego Losada Cavestany: personal site

The source of [dsjourney.github.io](https://dsjourney.github.io/): a short introduction, my resume with a PDF download, and a portfolio of selected projects.

It is plain HTML and one CSS file. There is no build step. The only JavaScript is the analytics snippet and a few lines for the resume page (the "Expand all" button, and opening every role before printing). GitHub Pages serves the `master` branch as it is.

## Addresses

| Page | Address |
| --- | --- |
| Home | `https://dsjourney.github.io/` |
| Resume | `https://dsjourney.github.io/resume/` |
| Resume PDF | `https://dsjourney.github.io/resume/resume.pdf` |
| Portfolio | `https://dsjourney.github.io/portfolio/` |

Two older addresses still work and send visitors on:

- `/resume/resume.html` goes to `/resume/`
- `/resume/portfolio.html` goes to `/portfolio/`

One address changed meaning: `/resume/` used to be the landing page and is now the resume itself.

## What is where

```
index.html              Home
resume/index.html       Resume page
resume/resume.pdf       The PDF behind "Download my resume"
resume/resume.html      Redirect for the old address
resume/portfolio.html   Redirect for the old address
portfolio/index.html    Portfolio
404.html                Page shown for a wrong address
assets/css/site.css     The only stylesheet
assets/js/site.js       "Expand all" on the resume; opens everything before printing
assets/fonts/           Sofia Sans, hosted here (see OFL.txt)
assets/img/             Photos, project images, icons, link-preview card
assets/media/           Screen recordings and sample files linked from the portfolio
favicon.svg             Browser tab icon
robots.txt, sitemap.xml For search engines
.nojekyll               Tells GitHub Pages to serve the files untouched
PRODUCT.md              Who the site is for and what it must do
DESIGN.md               The design system: colours, type, layout, rules
```

## Preview on your computer

From the repository folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Opening the HTML files directly from disk does not work, because the pages use addresses that start at the site root, such as `/assets/css/site.css`.

## Common updates

### Replace the resume PDF

1. Save the new file as `resume/resume.pdf`, replacing the old one. Keep that exact name: links from older resumes and from LinkedIn point to it.
2. Update `resume/index.html` so the page says the same as the PDF.
3. If the summary changed, update the paragraph in `index.html` too.

People who download the file get it as `Diego-Losada-Cavestany-Resume.pdf`. That name is set by the `download` attribute on the two "Download my resume" links (`index.html` and `resume/index.html`).

### Add a role to the resume

The experience section is a line of stops. Each role is one `<details class="stop">` block in `resume/index.html`: the closed row shows the dates, role and company, and clicking it unfolds the detail. Copy an existing block and change the text:

```html
<details class="stop" data-line="meta">
  <summary>
    <span class="stop__when">Jan 2021 – Jun 2025</span>
    <span class="stop__what">
      <span class="stop__role" role="heading" aria-level="3">Job title</span>
      <span class="stop__org">Company <span class="stop__place">City, Country</span></span>
    </span>
  </summary>
  <div class="stop__body">
    <ul class="lines">
      <li><strong>Short label:</strong> What you did and what came of it.</li>
    </ul>
  </div>
</details>
```

- `data-line` sets the colour of the line beside the role: `meta` (blue), `jcep` (red), `beerket` (amber), `edu` (green). Leave it out for grey.
- For a new employer with its own colour, add a colour under "Line colours" at the top of `assets/css/site.css` and one line next to the existing `.stop[data-line="…"]` rules.
- Add `data-open-wide` after the class (as on the first role) to show a role unfolded when the page loads on a wide screen. On a phone every role starts closed, so the whole line of roles shows first.
- Keep the newest role first.

### Add a project to the portfolio

In `portfolio/index.html`, copy one `<article class="work">` block inside the right section and change the link, image and text. Put the image in `assets/img/` and give the `<img>` its real `width` and `height`, plus an `alt` text that says what the picture shows. If the project has its own icon, put it first inside the `<figure class="exhibit">` as `<img class="exhibit__mark">`, as Monkiness and Messor do; it is shown small, above the picture.

A short screen recording or a sample file goes in `assets/media/` and is linked from the project's closing line, with its length or file type in brackets after the link, as Edictum does. The page never plays a video itself. For a private tool, show demo data only in pictures, recordings and sample files, say so in a line under the closing line and inside each file, and leave out the repository link: the closing line reads "Self-hosted".

Each portfolio section folds away when its heading is selected. The number beside the heading ("3 projects") is plain text: change it when you add or remove a project. To start a section closed, take the word `open` off its `<details class="fold" open>`.

The Messor picture is a diagram drawn in the page itself (the `<svg class="map">` block), not an image file. Its labels are ordinary text inside `<tspan>` tags and can be edited in place.

The "Built with AI" section uses four labels per project: **Goal**, **AI in the product**, **AI in the build**, **Stack**. Keep each to what the project's own repository can back up.

### Change contact details

The email, GitHub and LinkedIn links sit in the `<header>` and `<footer>` of the three main pages (`index.html`, `resume/index.html`, `portfolio/index.html`). Change them in all three.

### Change the look

Colours, type sizes and column widths are named values at the top of `assets/css/site.css` (section 2, "Tokens"). Read `DESIGN.md` first: it explains what each one is for and the few rules that hold the design together.

## Moving to a custom domain

If the site moves to its own domain (for example `diegolosada.com`):

1. In the repository on GitHub: Settings, Pages, Custom domain. GitHub adds a `CNAME` file to the repository.
2. At the domain registrar, point the domain at GitHub Pages as that settings page describes, then tick "Enforce HTTPS" once it is offered.
3. Replace `https://dsjourney.github.io` with the new address in: the `canonical`, `og:url` and `og:image` lines in the `<head>` of `index.html`, `resume/index.html` and `portfolio/index.html`; the `canonical` line and the visible link text in the two redirect files; the JSON block near the top of `index.html`; `sitemap.xml`; and `robots.txt`.

GitHub then redirects `dsjourney.github.io` to the new domain, so old links keep working.

## Analytics

The three main pages load Google Tag Manager (container `GTM-TPCPSC2`). Remove the two marked blocks at the top of each page to turn it off.

## Design and credits

The design is a transit line: a white page, black type, and a thick coloured line with a stop for every role, one colour per employer. It was made with Claude Code and the [Impeccable](https://github.com/pbakaus/impeccable) design plugin. `PRODUCT.md` and `DESIGN.md` are the two files that plugin reads; keep them up to date and it can extend the site without drifting.

Font: [Sofia Sans](https://github.com/lettersoup/Sofia-Sans), under the SIL Open Font License (`assets/fonts/OFL.txt`).

## Note to self

An older version of this README kept this reminder for a local Python environment. The site no longer needs one (the preview command above runs on any Python 3 with nothing installed), but the line is kept in case it is still useful:

```bash
pyenv local 3.10.2 && pyenv virtualenv venv-resume && pyenv local venv-resume && pyenv activate venv-resume
```

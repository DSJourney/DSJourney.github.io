# Product

<!-- impeccable:product-schema 1 -->

Most facts below were inferred from the repository and the owner's requests. The ones the owner has confirmed are marked. Correct anything that is wrong.

## Platform

web

## Users

- Hiring managers, recruiters and interviewers who arrive from a link in a resume, a LinkedIn profile or an email. They have a few minutes, often on a laptop between meetings or on a phone, and want to check seniority, scope and evidence quickly. (Inferred.)
- Peers and collaborators who want to see what Diego has built. (Inferred.)

## Product Purpose

A personal site for Diego Losada Cavestany: a short introduction, the full resume with a PDF download, and a portfolio of selected projects. Success means a visitor can tell within one screen who Diego is and what level he works at, and can reach the resume, the PDF and a way to contact him without hunting. (Inferred.)

## Positioning

A data science and analytics lead with an unusual mix: large-scale operations analytics at Meta, a founder and CFO exit, and PMP-certified program leadership across 21 countries. The site should let that record speak in his own words and numbers. (Inferred from the resume.)

## Operating Context

Static HTML and CSS served by GitHub Pages from the root of the `master` branch. No build step. Pages are edited by hand, so the markup has to stay readable for someone who is not a front-end developer.

## Capabilities and Constraints

- Three pages: home (`/`), resume (`/resume/`), portfolio (`/portfolio/`).
- The resume PDF lives at `/resume/resume.pdf`. Older links to that path must keep working.
- Old URLs (`/resume/resume.html`, `/resume/portfolio.html`) redirect to the new ones.
- Google Tag Manager (`GTM-TPCPSC2`) is on the three main pages.
- No JavaScript is required to read any page.
- Confirmed by the owner: the home page shows only the name, title, summary, the three actions and the portrait.
- Confirmed by the owner: the resume's experience is a timeline on the left. Each entry shows dates, role and company, and unfolds on click to show the detail.
- Confirmed by the owner: no phone number anywhere, and one contact email on every page.
- Confirmed by the owner: the head shows a home icon instead of the name, and the foot carries only the contact links, so the name is not repeated.
- Confirmed by the owner: on the resume, Experience comes straight after the summary and Core Competencies follows it. The 2020 entry ("U.S. Relocation", the PDF's own title for it, with the PMP and the Data Science Career Track beneath) stays on the timeline so the year is accounted for, and unfolds to a short note: the move to the United States, the wait for work authorization, and the month at Lucid Motors before Meta. The PDF gives 2020 one line and does not mention Lucid Motors, for space; the two are meant to differ here.
- Confirmed by the owner: private projects (Messor, Edictum) carry no repository link and read "Self-hosted". Their pictures, recordings and sample files show demo data only: no real records, notes or host names.
- The resume PDF is the source of truth for everything it covers. As of the PDF made on 15 December 2026 at 10:08 UTC, every sentence the two share is the same, word for word. The web resume also keeps earlier roles, coursework and volunteering from the previous version of the site, word for word. Do not add claims that are in neither.

## Brand Commitments

None recorded. The full name, "Diego Losada Cavestany", appears once per page: as the heading on the home page and in the line under the title on the resume and portfolio.

## Evidence on Hand

- Resume PDF: `resume/resume.pdf`.
- Project images: `assets/img/`. Screen recordings and sample files: `assets/media/`.
- Public project repositories linked from the portfolio.
- No testimonials, press or logos. Do not invent any.

## Product Principles

1. Substance first: the record is the content, the design stays out of its way.
2. One screen answers "who is this and at what level".
3. Every claim on the site matches the resume PDF.
4. Easy to maintain by hand.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast, visible keyboard focus, reduced-motion support, and a layout that works from 320 px wide.

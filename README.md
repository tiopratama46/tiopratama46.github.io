# Tio Pratama Agung — Portfolio

![Portfolio tests](https://github.com/tiopratama46/tiopratama46.github.io/actions/workflows/tests.yml/badge.svg)

Personal portfolio of a Senior QA Engineer, live at **https://tiopratama46.github.io**.

A static site (plain HTML/CSS/JS) hosted free on GitHub Pages — and, because I'm a QA engineer, the site tests itself:
every push runs a Playwright suite on desktop Chrome and a mobile viewport via GitHub Actions.

## What the tests cover

- Name, role and intro render correctly
- Profile photo loads
- CV is downloadable as a PDF
- All sections (skills, experience, contact) are present
- Contact links (email, LinkedIn, GitHub) point to the right places
- Dark-mode toggle works
- Clicking a pipeline job shows its log; "view all logs" shows every job
- No broken local links or assets
- No console errors

## Run locally

```bash
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
```

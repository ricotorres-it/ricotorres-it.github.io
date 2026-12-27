# Rico Torres portfolio

Static HTML for GitHub Pages. The homepage highlights business impact, selected work, technical skills, experience and contact details. Maintain the ten approved, ranked achievements in `_portfolio/impact.json`. The homepage metrics and plain-language project summaries live in `_portfolio/render.cjs`. The existing project routes, redacted screenshots, opt-in video walkthroughs and printable résumé remain available.

## Editing

* Edit shared content in `data/portfolio.js`. Update the homepage copy and page templates in `_portfolio/render.cjs`, icon paths in `_portfolio/icons.json`, and transcripts in `_portfolio/primeview-*.html`. Only publish verified work details and sanitized, approved examples.
* Run `node _portfolio/render.cjs` with Node.js 18 or newer from the repository root after updating templates or data. The script regenerates the HTML and sitemap using only Node's standard library. Commit the generated files together with your changes. The printable `resume.html` and PDF remain independently maintained.
* Edit `assets/css/portfolio.css` and `assets/js/portfolio.js` directly for presentation and navigation. The screenshot viewer uses `assets/js/engineering-enhancements.js`. Earlier dashboard styles and scripts are not loaded.
* Inter and DM Sans are served as local WOFF subsets. The license files are under `assets/fonts/`. Video sources and rendering instructions are in [remotion/README.md](remotion/README.md).

## Preview and release

Serve the repository root locally with `python -m http.server 8000` and open http://localhost:8000/. Check the homepage and case studies at phone and desktop sizes, both themes, the keyboard menu, image zoom, video transcripts, and résumé links.

GitHub Pages serves the checked-in HTML from the root of `main`. No on-server build or package installation is required. Keep work on the preview branch until the design is approved for release.

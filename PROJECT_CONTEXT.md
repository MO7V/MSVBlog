# PROJECT_CONTEXT
Last updated: 2026-12-27 (after the wider layout change). The
phase plan lives in `PROJECT_PLAN.md`.


## Goal

Personal blog and portfolio-style site for personal branding in computers and technology: publishing ideas, showcasing work, and letting people in the field reach out. Built from scratch on Hugo, kept simple, fully under my control.

## Requirements

- Home, About, Connect pages
- Articles: create, edit, publish, update, delete
- Categories page, tag-based classification
- Page listing all published articles
- 10 latest articles at the end of every article
- Books section (read and currently reading)
- Bilingual site: English (LTR) at the root and Persian (RTL) under `/fa/`; every article exists in both languages and the reader switches with a language button; there is no fallback between languages
- Dark/light theme following the device or the user's choice
- Responsive on all devices
- Style: minimal/zen, apple.com as reference; glyphack.com also considered

## Architecture and tech

- Hugo v0.169 (extended), no ready-made themes; layouts, partials, CSS and JS are custom
- Tailwind CSS v4 via Hugo's css.TailwindCSS and the npm CLI
- GSAP (core only, no plugins) from npm, bundled by Hugo's js.Build and loaded only on the 404 page
- Tests: Playwright (`@playwright/test`) and `@axe-core/playwright`, run with `npm test`
- Hosting: GitHub Pages (repo: MO7V/MSVBlog), no custom domain for now

## Folder structure (current)

- hugo.toml, package.json, playwright.config.mjs, .prettierignore
- archetypes/blog.md
- assets/css/main.css (Tailwind entry: design tokens, article typography)
- assets/js/main.js (theme toggle and mobile menu, no dependencies)
- assets/js/404.js (GSAP animation, 404 page only)
- content/blog/\_index.en.md and \_index.fa.md (blog list pages)
- content/blog/\<slug\>/index.en.md and index.fa.md (one bundle per post; sample posts: hello-world, second-post)
- content/categories/ and content/tags/ (`_index.fa.md` files that give terms their Persian titles)
- i18n/en.toml and i18n/fa.toml (UI strings)
- layouts/baseof.html, home.html, 404.html, taxonomy.html, term.html
- layouts/blog/single.html and list.html
- layouts/\_partials/: head.html, header.html, footer.html, lang-switch.html, article-card.html, latest-posts.html, icons/, and css.html (unused, see Known issues)
- static/favicon.svg
- tests/ (Playwright specs: pages, layout, theme, responsive, a11y, health, 404-animation, blog)
- data/ (empty for now)

## Decisions

### Build and tooling

- css.TailwindCSS reads hugo_stats.json (build stats enabled in hugo.toml)
- security.exec.allow includes tailwindcss in hugo.toml
- hugo_stats.json, node_modules, public, resources/\_gen, test-results, playwright-report and playwright/.cache are git-ignored
- Commits follow Conventional Commits from stage 2 onward (with an optional scope, for example `test(theme):`); pull requests are squash-merged by default, except stage 4, which was merged with "Rebase and merge" to keep its commits; branch prefixes are feature/, fix/, docs/ and chore/
- Prettier must not format Hugo templates (`layouts/` is in .prettierignore)
- Links to the home page use `site.Home.RelPermalink`, because `relURL "/"` ignores the /MSVBlog/ base path; menu links go through `relURL`

### Languages and content (stage 4)

- Languages are configured in `hugo.toml` under `[languages.en]` and `[languages.fa]` with `label`, `locale`, `direction` and `weight` (the old keys `languageCode`, `languageName` and `languageDirection` are deprecated). English is the default and lives at `/`; Persian lives under `/fa/`
- Menus are defined per language (`[[languages.<lang>.menus.main]]`). English: Home, Blog, Categories, Books, About, Connect. Persian: Home, Blog, Categories (the other entries are added when their pages exist)
- Every post is a page bundle with two files, `index.en.md` and `index.fa.md`; Hugo links them by their shared path, so no `translationKey` is used. Front matter: `title`, `date`, `draft`, `description`, `categories`, `tags`. Both files are required, and `tests/blog.spec.js` checks that the two language lists have the same number of posts
- `/blog/` lists only English posts and `/fa/blog/` only Persian posts; there is no fallback between languages
- Categories and tags are written in English in both versions of a post. Each new term gets a Persian display name from `content/categories/<term>/_index.fa.md` or `content/tags/<term>/_index.fa.md` (just a `title`); without that file Persian pages show the English name
- Latest posts (`_partials/latest-posts.html`): up to 10 posts of the current language, newest first, excluding the post being read; the section is hidden when there are none. It is a compact list (title and date), so heading levels stay correct
- Language switch (`_partials/lang-switch.html`): an icon-only globe link whose accessible name (`aria-label` and `title`) is the other language's label; it links to the same page in the other language, or to the other language's home when the page has no translation (for example the 404 page). It appears above every post and in the footer; text size comes from the parent
- UI strings live in `i18n/en.toml` and `i18n/fa.toml`; each key appears once per file, so replace a file's content instead of appending to it (a duplicate table breaks the build)
- Templates use the `single.html` and `list.html` names inside `layouts/blog/`, and top-level `taxonomy.html` and `term.html` for category and tag pages
- Posts are created with `hugo new content blog/<slug>/index.en.md` and `index.fa.md` (archetype `archetypes/blog.md`, which starts with `draft = true`)

### RTL and direction

- `<html>` gets `lang` from `site.Language.Locale` and `dir` from `site.Language.Direction` (default `ltr`), so Persian pages are fully RTL
- The article body (`.article`) also carries `lang` and `dir` from the page language, because the typography rules depend on them
- The footer has `dir="ltr"`, so its layout is identical in both languages (language switch and copyright on the left, GitHub icon on the right)
- Use logical CSS and Tailwind utilities (`-me-2`, `ms-*`, `border-inline-*`) instead of left/right ones
- Persian text must never get letter-spacing (it breaks the joined letters): `.article[dir="rtl"]` headings have `letter-spacing: 0`, and headings written with utilities use `tracking-tight rtl:tracking-normal`

### Design system (stage 3)

- Cool-neutral palette with an indigo accent, defined as CSS variables (light and dark sets) in main.css and mapped to Tailwind utilities through `@theme inline` (bg, fg, muted, line, surface, accent, accent-fg). Use the tokens (for example `text-accent`), not raw palette colors
- Theme: a `dark` class on the `html` element, set by an inline script in head.html before first paint; the choice is saved in localStorage (key "theme") and follows the device when nothing is saved
- Fonts are system fonts only (no font downloads): `font-sans` with Tahoma as the Persian-capable fallback, and `font-mono` for code
- Article typography is plain CSS under the `.article` class (inside `@layer components`), because article HTML comes from Markdown and cannot carry utility classes; it uses logical properties only, so one set of rules serves RTL and LTR; code blocks always stay left-to-right
- `<meta name="theme-color">` matches `--bg` and is kept in sync with the active theme by the inline script in head.html (a MutationObserver watches the `dark` class); if `--bg` changes, update both values in head.html and the two expected values in tests/theme.spec.js
- Page width uses two tokens in main.css: `--container-site` (68rem, `max-w-site`) for the header and footer, and `--container-content` (48rem, `max-w-content`) for posts and list pages. To align all edges, set `--container-site` to the content width and update tests/layout.spec.js. Article text is 1.125rem from 48rem screens up
- Header: site name and menu at the start, theme toggle at the end (mirrored on Persian pages); the footer is slim, with a GitHub icon linked from `params.github`
- Favicon: `static/favicon.svg` (a single dot in the red used next to the site name), linked from head.html with `relURL` so it works under /MSVBlog/; without a `<link rel="icon">` the browser requests /favicon.ico automatically and gets a 404
- Light-mode accent is `#4338ca` (indigo-700); dark mode uses `#818cf8` (indigo-400). Contrast in light mode is 7.51:1 on --bg and 6.94:1 on --surface; a darker dark-mode accent (indigo-500) fails AA at 4.28:1, so dark stays. Red, teal and sky were evaluated and not chosen

### 404 page

- The 404 artwork is a monoline SVG "404" in layouts/404.html: the two 4s and the 0 (an open ring) are strokes that GSAP draws once, and an accent-colored dot floats by itself in the ring's gap (it does not depend on the pointer)
- A tiny inline script in 404.html adds the class `anim-404` to `<html>`, and a `<style>` inside the SVG hides the artwork only under `prefers-reduced-motion: no-preference`, so nothing flashes before the animation starts; the class is removed after 6 seconds as a safety net so the page is never blank if the bundle fails; with reduced motion or without JavaScript the finished artwork is shown at once
- assets/js/404.js sets `data-anim-404="done"` on `<html>` when the entrance ends (immediately under reduced motion); tests wait for it instead of guessing timings

### Tests

- `playwright.config.mjs` starts `hugo server --environment production --minify --disableLiveReload --renderToMemory` on port 1313 with `--baseURL http://localhost:1313/` before the tests; one project (Chromium engine) that runs with `channel: 'msedge'`
- The health test fails on any console error, failed or 4xx/5xx file (except the 404 page's own status) and any request to another origin; this enforces the rule "system fonts, no external requests"
- The accessibility test runs axe with WCAG A and AA tags on the home and 404 pages in both themes, and on the open mobile menu
- tests/404-animation.spec.js covers default motion, the dot moving on its own, no console errors, the GSAP bundle loading only on the 404 page, reduced motion, and JavaScript disabled
- tests/blog.spec.js (stage 4) covers: `lang` and `dir` on English and Persian pages, the language switch going to the same post in the other language, no letter-spacing on Persian headings, the footer language switch and its identical layout in both languages, the English and Persian blog lists, post parity between languages, latest posts (excludes the current post, at most 10), category and tag pages, and no horizontal scroll at 375px. Paths in this spec have no leading slash, so they work with the base path

## Stage status

- Stage 1 (Git + Tailwind): done
- Stage 2 (header, footer, 404): done (merged into main through a pull request; tested manually)
- Stage 3 (design system): done (merged through a pull request; checked manually in both themes and both directions on a temporary sample page that was then removed)
- Stage 3.5 (automated tests, branch feature/automated-checks): done (Playwright tests for pages, header and footer, theme, responsive layout, accessibility and page health; merged through a squash-merged pull request)
- Stage 3.99 (GSAP and an animated 404 page): done (Playwright tests added; squash-merged through a pull request)
- Stage 4 (content model, bilingual posts and blog): done (Playwright tests in tests/blog.spec.js; merged through a pull request with its commits kept)

## Known issues

- Menu links Books, About and Connect return 404 on the English site until those pages are built (the Persian menu does not list them yet)
- layouts/\_partials/css.html is no longer called by any template (CSS is processed in head.html); remove it in a cleanup commit
- Playwright runs with `channel: 'msedge'` because the Chromium download did not work locally; for CI (GitHub Actions) either install Chromium there or remove the `channel` line
- Tests run against `http://localhost:1313/`, not the GitHub Pages sub-path (/MSVBlog/); the sub-path must be checked separately at deployment time, including the menu and footer links
- Axe scans (WCAG A and AA, including text contrast) cover only the home and 404 pages; extend them to the blog list, a post, the category and tag pages, and the Persian pages. Axe finds only part of all accessibility problems, so a manual keyboard and screen-reader review is still needed in the final quality check
- HTML validation and a "build without warnings" check are not automated yet (the taxonomy warning is gone now that taxonomy.html and term.html exist)
- Menu and button `aria-label`s (for example "Open menu", "Toggle dark mode") and the "Skip to content" link are still English on Persian pages
- How `:date_long` renders on Persian pages has not been verified
- The logo dot in the header uses `text-rose-600` while the accent token is indigo; decide whether to unify them
- The theme toggle is a two-state button; the original plan asked for System, Light and Dark with a saved choice, so confirm that the current behavior is what is wanted
- The sample posts `hello-world` and `second-post` must be removed before publishing
- A new category or tag without its `_index.fa.md` shows an English name on Persian pages
- Stray package.json/node_modules exist one folder above MyBlog and can be deleted
- The `hugo` command does not delete old files from `public/`; delete `public/` (or build with `--cleanDestinationDir`) when a removed page still shows up
- GSAP and Tailwind come from node_modules, so any CI or deployment build must run `npm ci` before `hugo`
- The 404 page contains an inline script and a `<style>` inside the SVG; check them when HTML validation is automated

## Remaining work

- Stage 5 (Home): home page in both languages with a short intro and recent posts; localize the remaining English UI strings with `i18n`; the "current book" block waits for the Books data from stage 6
- Stage 6 (About, Connect, Books): the remaining pages in both languages, added to the Persian menu
- Stage 7 (SEO and performance): metadata, Open Graph, `hreflang`, sitemap, RSS (en and fa), image optimization, "Updated" date from Git
- Stage 8 (test, deploy and delivery): GitHub Actions workflow that runs `npm ci`, builds with full Git history (`fetch-depth: 0`) and deploys to Pages, and runs the tests on every pull request; sub-path check; HTML validation; build check with no warnings; Lighthouse; CSP with `<meta>`; remove the sample posts; README
- Cleanup: remove the unused layouts/\_partials/css.html

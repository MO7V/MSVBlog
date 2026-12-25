# Project Plan

Last updated: 2026-12-24, after phase 4.

## Status Summary

Phases 1 to 4 are done (phase 4 is waiting only for the final test run and the merge of `feature/blog-content-model`). Phases 5 to 8 are next. The section "Changes From the Original Plan" lists every change and why.

---

## Changes From the Original Plan

| # | Change |
| --- | --- |
| 1 | Design and Theme moved before Content (old phase 4 became phase 3), so every later page is built on the finished design tokens. |
| 2 | Old phase 3 (Content and Bilingualism) and the blog part of old phase 5 were merged into the new phase 4. |
| 3 | Every post must exist in both languages. The "Persian fallback with a label" behavior was removed. |
| 4 | The language switch appears on every post (not only on posts that have both versions), because every post has both. |
| 5 | The UI is no longer English-only. Persian pages are fully RTL (`<html dir="rtl">`) and use a Persian menu. The footer stays LTR so its layout is identical in both languages. |
| 6 | `/posts/` became `/blog/` (and `/fa/blog/`). |
| 7 | `/blog/` lists only English posts and `/fa/blog/` only Persian posts. The 10 recent posts follow the same rule (current language only, excluding the current post). |
| 8 | `translationKey` was dropped: two files in the same folder (`index.en.md`, `index.fa.md`) are linked by Hugo automatically. `summary` became `description`. |
| 9 | The language switch is an icon-only globe with the language name in `aria-label` and `title`. It links to the other language's home when a page has no translation (for example the 404 page). |
| 10 | Categories and tags are written in English in both versions of a post. Persian display names come from one `_index.fa.md` file per term. |

---

## Simplicity

For simplicity, the phases were reduced from 14 to 8, and items outside the original list (search, Projects, contact form, CMS, analytics, TOC, code-copy button, previous/next post) were removed for now. Each can be added later.

---

## Principles

- Minimal/zen (inspired by apple.com): whitespace, clean typography, one accent color, low motion.
- Pure Hugo without a starter theme, Tailwind for styling, JavaScript only for the mobile menu and theme button (plus GSAP on the 404 page).
- The site is bilingual: English (LTR) at the root and Persian (RTL) under `/fa/`. Both the pages and the posts follow the language of the page.
- Every post exists in both languages. A test guards this rule.
- Design decisions follow the existing design tokens (neutral palette, indigo accent, system fonts). New UI follows the frontend-design and frontend-engineering principles: accessibility, responsive layout, logical CSS properties for RTL, and no letter-spacing on Persian text.
- Posts are Markdown files in Git, hosted on GitHub Pages.

---

## Pages

| Address | Page | Status |
| --- | --- | --- |
| `/`, `/fa/` | Home: short intro, recent posts, current book | Planned (phase 5) |
| `/blog/`, `/fa/blog/` | All published posts of that language | Done |
| `/blog/<slug>/`, `/fa/blog/<slug>/` | Post + language switch + tags + 10 recent posts at the end | Done |
| `/categories/`, `/tags/` (and `/fa/...`) | Categories and tags, with a page for each term | Done |
| `/about/`, `/fa/about/` | About (includes the intro) | Planned (phase 6) |
| `/connect/`, `/fa/connect/` | Contact methods | Planned (phase 6) |
| `/books/`, `/fa/books/` | Reading / finished | Planned (phase 6) |
| `404.html` | Not-found page; its language switch links to the other language's home | Done |

---

## Content Model

- **Post:** a page bundle `content/blog/<slug>/` with `index.en.md` and `index.fa.md`. Front matter: `title`, `date`, `draft`, `description`, `categories`, `tags`. Both files are required.
- **Taxonomy terms:** written in English in both files. For each new category or tag, add `content/categories/<term>/_index.fa.md` (or `content/tags/<term>/_index.fa.md`) with a Persian `title`; otherwise the Persian pages show the English name.
- **Book (phase 6):** `title`, `author`, `status` (`reading` or `finished`), optional cover.

---

## Bilingual Behavior

- English at the root, Persian under `/fa/`. Languages are configured in `hugo.toml` (`label`, `locale`, `direction`), and menus are defined per language.
- `/blog/` shows only English posts and `/fa/blog/` only Persian posts. There is no fallback between languages.
- `<html lang>` and `dir` follow the page language. The post body (`.article`) also carries `lang` and `dir`.
- The language switch (icon-only globe) appears above every post and in the footer. It links to the same page in the other language, or to the other language's home if there is no translation.
- The footer has `dir="ltr"` so it looks the same in both languages.
- UI strings live in `i18n/en.toml` and `i18n/fa.toml`.

---

## Post Management

| Action | Method |
| --- | --- |
| Create | `hugo new content blog/<slug>/index.en.md` and `hugo new content blog/<slug>/index.fa.md` (archetype `archetypes/blog.md`) |
| Publish | Set `draft = false` in both files and push; Actions builds and deploys (workflow in phase 8) |
| Edit and update | Edit the files; the "Updated" date comes from Git (phase 7) |
| Temporarily remove | `draft = true` in both files |
| Delete | Delete the post folder |

---

## Theme

The palette is chosen: a cool neutral background and text, with an indigo accent (`--accent`), defined as CSS variables for light and dark. Fonts are system fonts only (no downloads). Dark mode uses a `dark` class on `<html>` and a theme toggle button in the header; the choice is saved and follows the device when nothing is saved.

Open item: the original plan asked for three modes (System, Light, Dark) with the choice saved; confirm that the current two-state toggle is what is wanted before phase 8.

---

## Phases

Each phase: explanation, approval, implementation, testing, report, update of `PROJECT_CONTEXT.md`.

| # | Phase | Output | Status |
| --- | --- | --- | --- |
| 1 | **Setup** | Connect to the repo, install Tailwind, `PROJECT_CONTEXT.md` (the Pages deploy workflow moved to phase 8) | Done |
| 2 | **Skeleton** | `baseof`, header with mobile menu, footer, 404 | Done |
| 3 | **Design and Theme** | Design tokens, palette, system fonts, spacing, dark/light toggle, Playwright setup, animated 404 | Done |
| 4 | **Content, Bilingualism and Blog** | Bilingual post bundles, archetype, per-language menus and i18n strings, `lang`/`dir`, language switch (post and footer), blog list, post page, tags, categories and terms, 10 recent posts, Playwright tests | Done, pending final test run and merge |
| 5 | **Home** | Home page in both languages: short intro and recent posts; localize the remaining English UI strings (`aria-label`s, skip link) with `i18n`; the "current book" block waits for the Books data from phase 6 | Next |
| 6 | **About, Connect, Books** | The remaining three pages in both languages, added to the Persian menu | Planned |
| 7 | **SEO and Performance** | Metadata, Open Graph, `hreflang`, sitemap, RSS (en and fa), image optimization, "Updated" date from Git | Planned |
| 8 | **Test, Deploy and Delivery** | Pages deploy workflow (`npm ci`, `fetch-depth: 0`), check that links work under the `/MSVBlog/` base path, axe on all page types, link check, Lighthouse, CSP with `<meta>`, remove sample posts, README | Planned |

---

## Coverage of the Requirements

| Requirement | Phase |
| --- | --- |
| Create, edit, publish, update, delete a post | 4 (done), README in 8 |
| Categories and tags | 4 (done) |
| About, Home, Connect | 5 and 6 |
| Bilingual post | 4 (done) |
| Dark and light theme | 3 (done) |
| All posts page | 4 (done) |
| 10 recent posts at the end of a post | 4 (done) |
| Books | 6 |
| Responsive | Every phase, final test in 8 |
| Minimal/zen | 3 (done) |

---

## Defaults We Proceed With

1. The 10 recent posts exclude the current post and come only from the current language.
2. About and the intro are one page.
3. Connect is currently just links and `mailto` (the channels will be asked for in phase 6).
4. There are no scheduled posts (future `publishDate`) for now; a scheduled workflow can be added later.
5. The sample posts `hello-world` and `second-post` stay until phase 8, then they are removed before publishing.

---

## Open Items

- The logo dot in the header uses `text-rose-600`, while the accent token is indigo. Decide whether to unify it.
- Menu and button `aria-label`s and "Skip to content" are still English on Persian pages (phase 5).
- The Persian menu has no About, Connect or Books yet (phase 6).
- Theme modes: confirm the two-state toggle or add System / Light / Dark with a saved choice (see Theme).
- The Pages deploy workflow was not confirmed in this review; check and finish it in phase 8.
- Check how dates render on Persian pages.

---

## Risks

- The site's `baseURL` has a sub-path (`/MSVBlog/`). Menu and footer links must be checked on the real GitHub Pages output in phase 8.
- The "Updated" date in CI needs the full Git history (`fetch-depth: 0`).
- A private repo on a free account may not have Pages; make the repo public.
- Persian text uses system fonts only; check its rendering on the main platforms (Windows, macOS, Android, iOS).
- A new category or tag without its `_index.fa.md` file shows an English name on Persian pages.
 
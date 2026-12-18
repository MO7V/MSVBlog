# PROJECT_CONTEXT

## Goal

Personal blog and portfolio-style site for personal branding in computers and technology: publishing ideas, showcasing work, and letting people in the field reach out. Built from scratch on Hugo, kept simple, fully under my control.

<div dir="rtl">

### هدف

وبلاگ شخصی و سایت نمونه‌کار برای برندینگ شخصی در حوزه کامپیوتر و فناوری: انتشار ایده‌ها، نمایش کارها و راهی برای ارتباط افراد هم‌حوزه. روی Hugo و از صفر ساخته می‌شود، ساده می‌ماند و کاملاً در کنترل خودم است.

</div>

## Requirements

- Home, About, Connect pages
- Articles: create, edit, publish, update, delete
- Categories page, tag-based classification
- Page listing all published articles
- 10 latest articles at the end of every article
- Books section (read and currently reading)
- Articles can be Persian, English, or both; the UI is English only; default language is English, falling back to Persian when no English version exists
- Dark/light theme following the device or the user's choice
- Responsive on all devices
- Style: minimal/zen, apple.com as reference; glyphack.com also considered

<div dir="rtl">

### نیازمندی‌ها

- صفحه‌های Home و About و Connect
- مقاله‌ها: ساخت، ویرایش، انتشار، به‌روزرسانی و حذف
- صفحه دسته‌بندی‌ها و طبقه‌بندی بر پایه تگ
- صفحه‌ای که همه مقاله‌های منتشرشده را فهرست می‌کند
- ۱۰ مقاله آخر در انتهای هر مقاله
- بخش کتاب‌ها (خوانده‌شده و در حال خواندن)
- مقاله‌ها می‌توانند فارسی، انگلیسی یا هر دو باشند؛ رابط کاربری فقط انگلیسی است؛ زبان پیش‌فرض انگلیسی است و اگر نسخه انگلیسی نباشد فارسی نشان داده می‌شود
- تم تیره و روشن، بر اساس دستگاه یا انتخاب کاربر
- واکنش‌گرا در همه دستگاه‌ها
- سبک: مینیمال و ذن، با apple.com به‌عنوان مرجع؛ glyphack.com هم به‌عنوان مرجع بررسی شده

</div>

## Architecture and tech

- Hugo v0.169 (extended), no ready-made themes; layouts, partials, CSS and JS are custom
- Tailwind CSS v4 via Hugo's css.TailwindCSS and the npm CLI
- Tests: Playwright (`@playwright/test`) and `@axe-core/playwright`, run with `npm test`
- Hosting: GitHub Pages (repo: MO7V/MSVBlog), no custom domain for now

<div dir="rtl">

### معماری و تکنولوژی

- Hugo نسخه ۰.۱۶۹ (extended)، بدون هیچ قالب آماده؛ layoutها، partialها، CSS و JS همه سفارشی‌اند
- Tailwind CSS نسخه ۴ از طریق css.TailwindCSS در Hugo و CLI نصب‌شده با npm
- تست‌ها: Playwright (`@playwright/test`) و `@axe-core/playwright`، با دستور `npm test` اجرا می‌شوند
- میزبانی: GitHub Pages (ریپو: MO7V/MSVBlog)، فعلاً بدون دامنه اختصاصی

</div>

## Folder structure (current)

- hugo.toml, package.json, playwright.config.mjs, .prettierignore
- assets/css/main.css (Tailwind entry: design tokens, article typography)
- assets/js/main.js (theme toggle and mobile menu, no dependencies)
- layouts/baseof.html, layouts/home.html
- layouts/\_partials/head.html (meta tags, favicon link, theme script, CSS pipeline), plus header and footer partials
- layouts/\_partials/css.html (unused, see Known issues)
- tests/ (Playwright specs: pages, layout, theme, responsive, a11y, health)
- static/favicon.svg
- archetypes, content, data, i18n (empty for now)

<div dir="rtl">

### ساختار پوشه‌ها (فعلی)

- hugo.toml و package.json و playwright.config.mjs و .prettierignore
- assets/css/main.css (ورودی Tailwind: توکن‌های طراحی و تایپوگرافی مقاله)
- assets/js/main.js (دکمه تم و منوی موبایل، بدون وابستگی)
- layouts/baseof.html و layouts/home.html
- layouts/\_partials/head.html (تگ‌های meta، لینک favicon، اسکریپت تم و پردازش CSS) به‌علاوه partialهای header و footer
- layouts/\_partials/css.html (بلااستفاده؛ بخش مشکلات شناخته‌شده را ببین)
- tests/ (تست‌های Playwright: pages و layout و theme و responsive و a11y و health)
- static/favicon.svg
- archetypes و content و data و i18n (فعلاً خالی)

</div>

## Decisions

- css.TailwindCSS reads hugo_stats.json (build stats enabled in hugo.toml)
- security.exec.allow includes tailwindcss in hugo.toml
- hugo_stats.json, node_modules, public, resources/\_gen, test-results, playwright-report and playwright/.cache are git-ignored
- Commits follow Conventional Commits from stage 2 onward (with an optional scope, for example `test(theme):`); pull requests are squash-merged, with branch prefixes feature/, fix/, docs/ and chore/
- The site language is set with `locale` in hugo.toml (`languageCode` is deprecated)
- The main menu lives in hugo.toml (Home, Blog, Categories, Books, About, Connect); the Blog link points to /blog/
- Links to the home page use `site.Home.RelPermalink`, because `relURL "/"` ignores the /MSVBlog/ base path
- Theme: a `dark` class on the `html` element, set by an inline script in head.html before first paint; the choice is saved in localStorage (key "theme") and follows the device when nothing is saved
- Design system (stage 3): cool-neutral palette with an indigo accent, defined as CSS variables (light and dark sets) in main.css and mapped to Tailwind utilities through `@theme inline` (bg, fg, muted, line, surface, accent, accent-fg)
- Fonts are system fonts only (no font downloads): `font-sans` with Tahoma as the Persian-capable fallback, and `font-mono` for code
- Article typography is plain CSS under the `.article` class (inside `@layer components`), because article HTML comes from Markdown and cannot carry utility classes; it uses logical properties only, so one set of rules serves RTL and LTR; code blocks always stay left-to-right
- Article direction is set on the article itself (`lang` and `dir` on the `.article` element); `<html>` stays `dir="ltr"` because the UI is English
- `<meta name="theme-color">` matches `--bg` and is kept in sync with the active theme by the inline script in head.html (a MutationObserver watches the `dark` class); if `--bg` changes, update both values in head.html and the two expected values in tests/theme.spec.js
- Page width is a single token, `--container-site` (56rem), used as `max-w-site` by the header and footer
- Header: site name and menu on the left, theme toggle on the far right; the footer is slim, with a GitHub icon linked from `params.github`
- Prettier must not format Hugo templates (`layouts/` is in .prettierignore)
- Favicon: `static/favicon.svg` (a single dot in the accent-style red used next to the site name), linked from head.html with `relURL` so it works under /MSVBlog/; without a `<link rel="icon">` the browser requests /favicon.ico automatically and gets a 404
- Tests (stage 3.5): `playwright.config.mjs` starts `hugo server --environment production --minify --disableLiveReload --renderToMemory` on port 1313 with `--baseURL http://localhost:1313/` before the tests; one project (Chromium engine) that runs with `channel: 'msedge'`
- The health test fails on any console error, failed or 4xx/5xx file (except the 404 page's own status) and any request to another origin; this enforces the rule "system fonts, no external requests"
- The accessibility test runs axe with WCAG A and AA tags on the home and 404 pages in both themes, and on the open mobile menu

<div dir="rtl">

### تصمیم‌ها

- css.TailwindCSS فایل hugo_stats.json را می‌خواند (buildStats در hugo.toml فعال است)
- در hugo.toml، مقدار security.exec.allow شامل tailwindcss است
- فایل‌های hugo_stats.json و node_modules و public و resources/\_gen و test-results و playwright-report و playwright/.cache در git نادیده گرفته می‌شوند
- از مرحله ۲ به بعد commitها طبق Conventional Commits نوشته می‌شوند (با scope اختیاری، مثلاً `test(theme):`)؛ pull requestها با Squash merge ادغام می‌شوند و نام شاخه‌ها با پیشوند feature/ و fix/ و docs/ و chore/ شروع می‌شود
- زبان سایت با `locale` در hugo.toml تنظیم می‌شود (`languageCode` منسوخ شده است)
- منوی اصلی در hugo.toml تعریف می‌شود (Home و Blog و Categories و Books و About و Connect)؛ لینک Blog به /blog/ می‌رود
- لینک به صفحه اصلی با `site.Home.RelPermalink` ساخته می‌شود، چون `relURL "/"` زیرمسیر /MSVBlog/ را نادیده می‌گیرد
- تم: کلاس `dark` روی عنصر `html`، که یک اسکریپت داخل head.html پیش از اولین رندر آن را تنظیم می‌کند؛ انتخاب کاربر در localStorage (با کلید "theme") ذخیره می‌شود و اگر چیزی ذخیره نشده باشد تم دستگاه اعمال می‌شود
- سیستم طراحی (مرحله ۳): پالت خنثی سرد با رنگ تأکید ایندیگو، به‌صورت متغیر CSS (دو مجموعه روشن و تیره) در main.css، که با `@theme inline` به کلاس‌های Tailwind وصل شده است (bg و fg و muted و line و surface و accent و accent-fg)
- فونت‌ها فقط فونت سیستمی هستند (بدون دانلود فونت): `font-sans` با Tahoma به‌عنوان جایگزین سازگار با فارسی، و `font-mono` برای کد
- تایپوگرافی مقاله CSS معمولی زیر کلاس `.article` است (داخل `@layer components`)، چون HTML مقاله از Markdown می‌آید و نمی‌تواند کلاس ابزاری بگیرد؛ فقط از ویژگی‌های منطقی استفاده می‌کند تا یک مجموعه قاعده هم RTL و هم LTR را پوشش دهد؛ بلوک‌های کد همیشه چپ‌به‌راست می‌مانند
- جهت مقاله روی خود مقاله تنظیم می‌شود (`lang` و `dir` روی عنصر `.article`)؛ عنصر `<html>` چون رابط انگلیسی است `dir="ltr"` می‌ماند
- تگ `<meta name="theme-color">` با `--bg` هماهنگ است و اسکریپت داخل head.html آن را با تم فعال همگام نگه می‌دارد (یک MutationObserver کلاس `dark` را زیر نظر دارد)؛ اگر `--bg` عوض شود، هر دو مقدار در head.html و دو مقدار مورد انتظار در tests/theme.spec.js باید به‌روز شوند
- عرض صفحه یک توکن واحد است، `--container-site` (برابر 56rem)، که هدر و فوتر با `max-w-site` از آن استفاده می‌کنند
- هدر: اسم سایت و منو در چپ و دکمه تم در راست‌ترین نقطه؛ فوتر باریک است و آیکون GitHub از `params.github` لینک می‌گیرد
- Prettier نباید قالب‌های Hugo را فرمت کند (پوشه `layouts/` در .prettierignore است)
- Favicon: فایل `static/favicon.svg` (یک نقطه، شبیه نقطه قرمز کنار اسم سایت)، که با `relURL` از head.html لینک شده تا زیر مسیر /MSVBlog/ هم کار کند؛ بدون تگ `<link rel="icon">` مرورگر خودش /favicon.ico را درخواست می‌کند و ۴۰۴ می‌گیرد
- تست‌ها (مرحله ۳.۵): فایل `playwright.config.mjs` پیش از تست‌ها دستور `hugo server --environment production --minify --disableLiveReload --renderToMemory` را روی پورت ۱۳۱۳ و با `--baseURL http://localhost:1313/` اجرا می‌کند؛ فقط یک project (موتور Chromium) تعریف شده که با `channel: 'msedge'` اجرا می‌شود
- تست سلامت (health) با هر خطای کنسول، هر فایل ناموفق یا با کد ۴۰۰ به بالا (به‌جز وضعیت خود صفحه ۴۰۴) و هر درخواست به مبدأ دیگر شکست می‌خورد؛ این تست قاعده «فونت سیستمی و بدون درخواست بیرونی» را اجرا می‌کند
- تست دسترس‌پذیری، axe را با برچسب‌های WCAG سطح A و AA روی صفحه اصلی و ۴۰۴ در هر دو تم، و روی منوی موبایل در حالت باز اجرا می‌کند

</div>

## Stage status

- Stage 1 (Git + Tailwind): done
- Stage 2 (header, footer, 404): done (merged into main through a pull request; tested manually)
- Stage 3 (design system): done (merged through a pull request; checked manually in both themes and both directions on a temporary sample page that was then removed)
- Stage 3.5 (automated tests, separate branch feature/automated-checks): done (Playwright tests for pages, header and footer, theme, responsive layout, accessibility and page health; all pass locally; merged through a squash-merged pull request)
- Stage 3.99 (GSAP and an animated 404 heading): proposed, waiting for approval

<div dir="rtl">

### وضعیت مرحله‌ها

- مرحله ۱ (Git و Tailwind): انجام شده
- مرحله ۲ (header و footer و 404): انجام شده (با pull request در main ادغام شد؛ دستی تست شده)
- مرحله ۳ (سیستم طراحی): انجام شده (با pull request ادغام شد؛ در هر دو تم و هر دو جهت روی یک صفحه نمونه موقت دستی بررسی شد و سپس آن صفحه حذف شد)
- مرحله ۳.۵ (تست خودکار، در شاخه جداگانه feature/automated-checks): انجام شده (تست‌های Playwright برای صفحه‌ها، هدر و فوتر، تم، چیدمان واکنش‌گرا، دسترس‌پذیری و سلامت صفحه؛ همه در سیستم خودم پاس می‌شوند؛ با pull request و Squash merge ادغام شد)
- مرحله ۳.۹۹ (نصب GSAP و انیمیشن عنوان ۴۰۴): پیشنهاد شده، منتظر تأیید

</div>

## Known issues

- WARN: no layout for kind "taxonomy" (resolved when category/tag pages are built)
- Menu links Blog, Categories, Books, About and Connect return 404 until those pages are built
- layouts/\_partials/css.html is no longer called by any template (CSS is processed in head.html); remove it in a cleanup commit
- Playwright runs with `channel: 'msedge'` because the Chromium download did not work locally; for CI (GitHub Actions) either install Chromium there or remove the `channel` line
- Tests run against `http://localhost:1313/`, not the GitHub Pages sub-path (/MSVBlog/); the sub-path must be checked separately at deployment time
- Axe scans (WCAG A and AA, including text contrast) pass in both themes, but axe finds only part of all accessibility problems; a manual keyboard and screen-reader review is still needed in the final quality check
- HTML validation and a "build without warnings" check are not automated yet
- Stray package.json/node_modules exist one folder above MyBlog and can be deleted
- The `hugo` command does not delete old files from `public/`; delete `public/` (or build with `--cleanDestinationDir`) when a removed page still shows up

<div dir="rtl">

### مشکلات شناخته‌شده

- هشدار نبودن layout برای نوع taxonomy (با ساخت صفحه‌های دسته‌بندی و تگ برطرف می‌شود)
- لینک‌های منوی Blog و Categories و Books و About و Connect تا ساخته شدن آن صفحه‌ها ۴۰۴ می‌دهند
- فایل layouts/\_partials/css.html دیگر توسط هیچ template صدا زده نمی‌شود (CSS در head.html پردازش می‌شود)؛ در یک commit پاک‌سازی حذف شود
- Playwright با `channel: 'msedge'` اجرا می‌شود چون دانلود Chromium در سیستم من کار نکرد؛ برای CI (در GitHub Actions) یا باید Chromium نصب شود یا خط `channel` حذف شود
- تست‌ها روی `http://localhost:1313/` اجرا می‌شوند، نه روی زیرمسیر GitHub Pages (/MSVBlog/)؛ زیرمسیر باید هنگام استقرار جداگانه بررسی شود
- اسکن‌های axe (سطح A و AA شامل کنتراست متن) در هر دو تم پاس می‌شوند، ولی axe فقط بخشی از مشکلات دسترس‌پذیری را پیدا می‌کند؛ در کنترل کیفیت نهایی هنوز مرور دستی با کیبورد و screen reader لازم است
- اعتبارسنجی HTML و بررسی «بیلد بدون هشدار» هنوز خودکار نشده‌اند
- یک package.json و node_modules اضافه یک پوشه بالاتر از MyBlog مانده که می‌شود پاکش کرد
- دستور `hugo` فایل‌های قدیمی را از `public/` پاک نمی‌کند؛ وقتی صفحه‌ای که حذف شده هنوز دیده می‌شود، پوشه `public/` را پاک کنید (یا با `--cleanDestinationDir` بیلد بگیرید)

</div>

## Remaining work

- Stage 3.99 (after approval): install GSAP (core only, bundled with Hugo's `js.Build`, loaded only on the 404 page), animate the digits of the "404" heading in a minimal way, skip the animation when `prefers-reduced-motion` is set, and add one small Playwright test
- Left over from the original stage 3.5 plan: HTML validation; a build check with no errors or warnings (possible once the taxonomy templates exist); a GitHub Actions workflow that runs the tests on every pull request (planned for the deployment stage, together with the sub-path check)
- Cleanup: remove the unused layouts/\_partials/css.html
- Pages and layouts for the remaining requirements (articles, categories, books, About, Connect), as approved stage by stage

<div dir="rtl">

### کارهای باقی‌مانده

- مرحله ۳.۹۹ (پس از تأیید): نصب GSAP (فقط هسته، با `js.Build` خود Hugo باندل می‌شود و فقط در صفحه ۴۰۴ لود می‌شود)، انیمیشن مینیمال ارقام عنوان «۴۰۴»، نادیده گرفتن انیمیشن در صورت فعال بودن `prefers-reduced-motion`، و یک تست کوچک Playwright
- باقی‌مانده از طرح اولیه مرحله ۳.۵: اعتبارسنجی HTML؛ بررسی بیلد بدون خطا و هشدار (پس از ساخته شدن قالب‌های taxonomy ممکن می‌شود)؛ و workflow در GitHub Actions که تست‌ها را روی هر pull request اجرا کند (برای مرحله استقرار برنامه‌ریزی شده، همراه با بررسی زیرمسیر)
- پاک‌سازی: حذف فایل بلااستفاده layouts/\_partials/css.html
- صفحه‌ها و layoutهای نیازمندی‌های باقی‌مانده (مقاله‌ها، دسته‌بندی‌ها، کتاب‌ها، About و Connect)، طبق تأیید مرحله‌به‌مرحله

</div>

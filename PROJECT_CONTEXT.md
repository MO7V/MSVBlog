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
- Hosting: GitHub Pages (repo: MO7V/MSVBlog), no custom domain for now

<div dir="rtl">

### معماری و تکنولوژی

- Hugo نسخه ۰.۱۶۹ (extended)، بدون هیچ قالب آماده؛ layoutها، partialها، CSS و JS همه سفارشی‌اند
- Tailwind CSS نسخه ۴ از طریق css.TailwindCSS در Hugo و CLI نصب‌شده با npm
- میزبانی: GitHub Pages (ریپو: MO7V/MSVBlog)، فعلاً بدون دامنه اختصاصی

</div>

## Folder structure (current)

- hugo.toml, package.json, .prettierignore
- assets/css/main.css (Tailwind entry: design tokens, article typography)
- assets/js/main.js (theme toggle and mobile menu, no dependencies)
- layouts/baseof.html, layouts/home.html
- layouts/\_partials/head.html (meta tags, theme script, CSS pipeline), plus header and footer partials
- layouts/\_partials/css.html (unused, see Known issues)
- archetypes, content, data, i18n, static (empty for now)

<div dir="rtl">

### ساختار پوشه‌ها (فعلی)

- hugo.toml و package.json و .prettierignore
- assets/css/main.css (ورودی Tailwind: توکن‌های طراحی و تایپوگرافی مقاله)
- assets/js/main.js (دکمه تم و منوی موبایل، بدون وابستگی)
- layouts/baseof.html و layouts/home.html
- layouts/\_partials/head.html (تگ‌های meta، اسکریپت تم و پردازش CSS) به‌علاوه partialهای header و footer
- layouts/\_partials/css.html (بلااستفاده؛ بخش مشکلات شناخته‌شده را ببین)
- archetypes و content و data و i18n و static (فعلاً خالی)

</div>

## Decisions

- css.TailwindCSS reads hugo_stats.json (build stats enabled in hugo.toml)
- security.exec.allow includes tailwindcss in hugo.toml
- hugo_stats.json, node_modules, public, resources/\_gen are git-ignored
- Commits follow Conventional Commits from stage 2 onward; pull requests are squash-merged, with branch prefixes feature/, fix/, docs/ and chore/
- The site language is set with `locale` in hugo.toml (`languageCode` is deprecated)
- The main menu lives in hugo.toml (Home, Blog, Categories, Books, About, Connect); the Blog link points to /blog/
- Links to the home page use `site.Home.RelPermalink`, because `relURL "/"` ignores the /MSVBlog/ base path
- Theme: a `dark` class on the `html` element, set by an inline script in head.html before first paint; the choice is saved in localStorage (key "theme") and follows the device when nothing is saved
- Design system (stage 3): cool-neutral palette with an indigo accent, defined as CSS variables (light and dark sets) in main.css and mapped to Tailwind utilities through `@theme inline` (bg, fg, muted, line, surface, accent, accent-fg)
- Fonts are system fonts only (no font downloads): `font-sans` with Tahoma as the Persian-capable fallback, and `font-mono` for code
- Article typography is plain CSS under the `.article` class (inside `@layer components`), because article HTML comes from Markdown and cannot carry utility classes; it uses logical properties only, so one set of rules serves RTL and LTR; code blocks always stay left-to-right
- Article direction is set on the article itself (`lang` and `dir` on the `.article` element); `<html>` stays `dir="ltr"` because the UI is English
- `<meta name="theme-color">` matches `--bg` and is kept in sync with the active theme by the inline script in head.html (a MutationObserver watches the `dark` class); if `--bg` changes, update both values in head.html
- Page width is a single token, `--container-site` (56rem), used as `max-w-site` by the header and footer
- Header: site name and menu on the left, theme toggle on the far right; the footer is slim, with a GitHub icon linked from `params.github`
- Prettier must not format Hugo templates (`layouts/` is in .prettierignore)

<div dir="rtl">

### تصمیم‌ها

- css.TailwindCSS فایل hugo_stats.json را می‌خواند (buildStats در hugo.toml فعال است)
- در hugo.toml، مقدار security.exec.allow شامل tailwindcss است
- فایل‌های hugo_stats.json و node_modules و public و resources/\_gen در git نادیده گرفته می‌شوند
- از مرحله ۲ به بعد commitها طبق Conventional Commits نوشته می‌شوند؛ pull requestها با Squash merge ادغام می‌شوند و نام شاخه‌ها با پیشوند feature/ و fix/ و docs/ و chore/ شروع می‌شود
- زبان سایت با `locale` در hugo.toml تنظیم می‌شود (`languageCode` منسوخ شده است)
- منوی اصلی در hugo.toml تعریف می‌شود (Home و Blog و Categories و Books و About و Connect)؛ لینک Blog به /blog/ می‌رود
- لینک به صفحه اصلی با `site.Home.RelPermalink` ساخته می‌شود، چون `relURL "/"` زیرمسیر /MSVBlog/ را نادیده می‌گیرد
- تم: کلاس `dark` روی عنصر `html`، که یک اسکریپت داخل head.html پیش از اولین رندر آن را تنظیم می‌کند؛ انتخاب کاربر در localStorage (با کلید "theme") ذخیره می‌شود و اگر چیزی ذخیره نشده باشد تم دستگاه اعمال می‌شود
- سیستم طراحی (مرحله ۳): پالت خنثی سرد با رنگ تأکید ایندیگو، به‌صورت متغیر CSS (دو مجموعه روشن و تیره) در main.css، که با `@theme inline` به کلاس‌های Tailwind وصل شده است (bg و fg و muted و line و surface و accent و accent-fg)
- فونت‌ها فقط فونت سیستمی هستند (بدون دانلود فونت): `font-sans` با Tahoma به‌عنوان جایگزین سازگار با فارسی، و `font-mono` برای کد
- تایپوگرافی مقاله CSS معمولی زیر کلاس `.article` است (داخل `@layer components`)، چون HTML مقاله از Markdown می‌آید و نمی‌تواند کلاس ابزاری بگیرد؛ فقط از ویژگی‌های منطقی استفاده می‌کند تا یک مجموعه قاعده هم RTL و هم LTR را پوشش دهد؛ بلوک‌های کد همیشه چپ‌به‌راست می‌مانند
- جهت مقاله روی خود مقاله تنظیم می‌شود (`lang` و `dir` روی عنصر `.article`)؛ عنصر `<html>` چون رابط انگلیسی است `dir="ltr"` می‌ماند
- تگ `<meta name="theme-color">` با `--bg` هماهنگ است و اسکریپت داخل head.html آن را با تم فعال همگام نگه می‌دارد (یک MutationObserver کلاس `dark` را زیر نظر دارد)؛ اگر `--bg` عوض شود، هر دو مقدار در head.html باید به‌روز شوند
- عرض صفحه یک توکن واحد است، `--container-site` (برابر 56rem)، که هدر و فوتر با `max-w-site` از آن استفاده می‌کنند
- هدر: اسم سایت و منو در چپ و دکمه تم در راست‌ترین نقطه؛ فوتر باریک است و آیکون GitHub از `params.github` لینک می‌گیرد
- Prettier نباید قالب‌های Hugo را فرمت کند (پوشه `layouts/` در .prettierignore است)

</div>

## Stage status

- Stage 1 (Git + Tailwind): done
- Stage 2 (header, footer, 404): done (merged into main through a pull request; tested manually)
- Stage 3 (design system): done (merged through a pull request; checked manually in both themes and both directions on a temporary sample page that was then removed)
- Stage 3.5 (automated tests, separate branch): not started

<div dir="rtl">

### وضعیت مرحله‌ها

- مرحله ۱ (Git و Tailwind): انجام شده
- مرحله ۲ (header و footer و 404): انجام شده (با pull request در main ادغام شد؛ دستی تست شده)
- مرحله ۳ (سیستم طراحی): انجام شده (با pull request ادغام شد؛ در هر دو تم و هر دو جهت روی یک صفحه نمونه موقت دستی بررسی شد و سپس آن صفحه حذف شد)
- مرحله ۳.۵ (تست خودکار، در شاخه جداگانه): شروع نشده

</div>

## Known issues

- WARN: no layout for kind "taxonomy" (resolved when category/tag pages are built)
- Menu links Blog, Categories, Books, About and Connect return 404 until those pages are built
- layouts/\_partials/css.html is no longer called by any template (CSS is processed in head.html); remove it in a cleanup commit
- No automated tests yet; header, theme toggle, mobile menu, 404 page and the design tokens were checked manually
- Text contrast was calculated by hand, not yet tested automatically
- Stray package.json/node_modules exist one folder above MyBlog and can be deleted
- The `hugo` command does not delete old files from `public/`; delete `public/` (or build with `--cleanDestinationDir`) when a removed page still shows up

<div dir="rtl">

### مشکلات شناخته‌شده

- هشدار نبودن layout برای نوع taxonomy (با ساخت صفحه‌های دسته‌بندی و تگ برطرف می‌شود)
- لینک‌های منوی Blog و Categories و Books و About و Connect تا ساخته شدن آن صفحه‌ها ۴۰۴ می‌دهند
- فایل layouts/\_partials/css.html دیگر توسط هیچ template صدا زده نمی‌شود (CSS در head.html پردازش می‌شود)؛ در یک commit پاک‌سازی حذف شود
- هنوز تست خودکار وجود ندارد؛ هدر، دکمه تم، منوی موبایل، صفحه ۴۰۴ و توکن‌های طراحی دستی بررسی شده‌اند
- کنتراست متن دستی محاسبه شده و هنوز تست خودکار ندارد
- یک package.json و node_modules اضافه یک پوشه بالاتر از MyBlog مانده که می‌شود پاکش کرد
- دستور `hugo` فایل‌های قدیمی را از `public/` پاک نمی‌کند؛ وقتی صفحه‌ای که حذف شده هنوز دیده می‌شود، پوشه `public/` را پاک کنید (یا با `--cleanDestinationDir` بیلد بگیرید)

</div>

## Remaining work

- Stage 3.5: automated tests on a separate branch: Hugo build without errors or warnings, HTML validation, Playwright browser tests (header, footer, 404, theme toggle and persistence, mobile menu, responsive layout), axe accessibility including contrast in both themes, and a GitHub Actions workflow that runs them on every pull request
- Cleanup: remove the unused layouts/\_partials/css.html
- Pages and layouts for the remaining requirements (articles, categories, books, About, Connect), as approved stage by stage

<div dir="rtl">

### کارهای باقی‌مانده

- مرحله ۳.۵: تست خودکار در شاخه جداگانه: بیلد Hugo بدون خطا و هشدار، اعتبارسنجی HTML، تست مرورگر با Playwright (هدر، فوتر، ۴۰۴، دکمه تم و ماندگاری آن، منوی موبایل، چیدمان واکنش‌گرا)، دسترسی‌پذیری با axe شامل کنتراست در هر دو تم، و یک workflow در GitHub Actions که روی هر pull request اجرا شود
- پاک‌سازی: حذف فایل بلااستفاده layouts/\_partials/css.html
- صفحه‌ها و layoutهای نیازمندی‌های باقی‌مانده (مقاله‌ها، دسته‌بندی‌ها، کتاب‌ها، About و Connect)، طبق تأیید مرحله‌به‌مرحله

</div>

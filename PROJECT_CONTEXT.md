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

- hugo.toml, package.json
- assets/css/main.css (Tailwind entry)
- layouts/baseof.html, layouts/home.html
- layouts/\_partials/css.html (processes CSS, called through templates.Defer)
- archetypes, content, data, i18n, static (empty for now)

<div dir="rtl">

### ساختار پوشه‌ها (فعلی)

- hugo.toml و package.json
- assets/css/main.css (ورودی Tailwind)
- layouts/baseof.html و layouts/home.html
- layouts/\_partials/css.html (پردازش CSS؛ از طریق templates.Defer صدا زده می‌شود)
- archetypes و content و data و i18n و static (فعلاً خالی)

## Decisions

- css.TailwindCSS reads hugo_stats.json (build stats enabled in hugo.toml)
- security.exec.allow includes tailwindcss in hugo.toml
- hugo_stats.json, node_modules, public, resources/\_gen are git-ignored
- Commits follow Conventional Commits from stage 2 onward; pull requests are squash-merged, with branch prefixes feature/, fix/, docs/ and chore/
- The site language is set with `locale` in hugo.toml (`languageCode` is deprecated)
- The main menu lives in hugo.toml (Home, Blog, Categories, Books, About, Connect); the Blog link points to /blog/
- Links to the home page use `site.Home.RelPermalink`, because `relURL "/"` ignores the /MSVBlog/ base path
- Theme: a `dark` class on the `html` element, set by an inline script in head.html before first paint; the choice is saved in localStorage (key "theme") and follows the device when nothing is saved
- Colors are CSS variables (light and dark sets) mapped to Tailwind utilities in main.css; the current palette is a placeholder
- Page width is a single token, `--container-site` (48rem), used as `max-w-site` by the header and footer
- Header: site name and menu on the left, theme toggle on the far right; the footer is slim, with a GitHub icon linked from `params.github`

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
- رنگ‌ها متغیر CSS هستند (دو مجموعه روشن و تیره) و در main.css به کلاس‌های Tailwind وصل شده‌اند؛ پالت فعلی موقتی است
- عرض صفحه یک توکن واحد است، `--container-site` (برابر 48rem)، که هدر و فوتر با `max-w-site` از آن استفاده می‌کنند
- هدر: اسم سایت و منو در چپ و دکمه تم در راست‌ترین نقطه؛ فوتر باریک است و آیکون GitHub از `params.github` لینک می‌گیرد

</div>

## Stage status

- Stage 1 (Git + Tailwind): done
- Stage 2 (header, footer, 404): done (merged into main through a pull request; tested manually, no automated tests yet)
- Stage 3: not started

<div dir="rtl">

### وضعیت مرحله‌ها

- مرحله ۱ (Git و Tailwind): انجام شده
- مرحله ۲ (header و footer و 404): انجام شده (با pull request در main ادغام شد؛ دستی تست شده و هنوز تست خودکار ندارد)
- مرحله ۳: شروع نشده،

</div>

## Known issues

- WARN: no layout for kind "taxonomy" (resolved when category/tag pages are built)
- Menu links Blog, Categories, Books, About and Connect return 404 until those pages are built
- layouts/\_partials/css.html is no longer called by any template (CSS is processed in head.html); remove it in a cleanup commit
- No automated tests yet; header, theme toggle, mobile menu and 404 page were checked manually
- Stray package.json/node_modules exist one folder above MyBlog and can be deleted

<div dir="rtl">

### مشکلات شناخته‌شده

- هشدار نبودن layout برای نوع taxonomy (با ساخت صفحه‌های دسته‌بندی و تگ برطرف می‌شود)
- لینک‌های منوی Blog و Categories و Books و About و Connect تا ساخته شدن آن صفحه‌ها ۴۰۴ می‌دهند
- فایل layouts/\_partials/css.html دیگر توسط هیچ template صدا زده نمی‌شود (CSS در head.html پردازش می‌شود)؛ در یک commit پاک‌سازی حذف شود
- هنوز تست خودکار وجود ندارد؛ هدر، دکمه تم، منوی موبایل و صفحه ۴۰۴ دستی بررسی شده‌اند
- یک package.json و node_modules اضافه یک پوشه بالاتر از MyBlog مانده که می‌شود پاکش کرد

</div>

## Remaining work

- Stage 3 onward as approved
- Cleanup: remove the unused layouts/\_partials/css.html
- Optional: automated tests (Playwright) for the header, theme toggle and mobile menu
<div dir="rtl">

### کارهای باقی‌مانده

- از مرحله ۳ به بعد، طبق مراحل تأییدشده
- پاک‌سازی: حذف فایل بلااستفاده layouts/\_partials/css.html
- اختیاری: تست خودکار (Playwright) برای هدر و دکمه تم و منوی موبایل
</div>

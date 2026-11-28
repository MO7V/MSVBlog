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

</div>

## Decisions

- css.TailwindCSS reads hugo_stats.json (build stats enabled in hugo.toml)
- security.exec.allow includes tailwindcss in hugo.toml
- hugo_stats.json, node_modules, public, resources/\_gen are git-ignored
- Commits follow Conventional Commits from stage 2 onward

<div dir="rtl">

### تصمیم‌ها

- css.TailwindCSS فایل hugo_stats.json را می‌خواند (buildStats در hugo.toml فعال است)
- در hugo.toml، مقدار security.exec.allow شامل tailwindcss است
- فایل‌های hugo_stats.json و node_modules و public و resources/\_gen در git نادیده گرفته می‌شوند
- از مرحله ۲ به بعد commitها طبق Conventional Commits نوشته می‌شوند

</div>

## Stage status

- Stage 1 (Git + Tailwind): done
- Stage 2 (header, footer, 404): not started

<div dir="rtl">

### وضعیت مرحله‌ها

- مرحله ۱ (Git و Tailwind): انجام شده
- مرحله ۲ (header و footer و 404): شروع نشده

</div>

## Known issues

- WARN: no layout for kind "taxonomy" (resolved when category/tag pages are built)
- baseURL in hugo.toml is still the example.org placeholder
- Stray package.json/node_modules exist one folder above MyBlog and can be deleted

<div dir="rtl">

### مشکلات شناخته‌شده

- هشدار نبودن layout برای نوع taxonomy (با ساخت صفحه‌های دسته‌بندی و تگ برطرف می‌شود)
- baseURL در hugo.toml هنوز مقدار نمونه example.org است
- یک package.json و node_modules اضافه یک پوشه بالاتر از MyBlog مانده که می‌شود پاکش کرد

</div>

## Remaining work

- Stage 2 onward as approved

<div dir="rtl">

### کارهای باقی‌مانده

- از مرحله ۲ به بعد،

</div>

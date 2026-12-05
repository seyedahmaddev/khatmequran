# AGENTS.md — راهنمای توسعه

این پروژه یک وب‌سایت فارسی (RTL) برای سفارش و معرفی ختم قرآن است که با Astro و Tailwind CSS ساخته می‌شود.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

دستورهای اصلی:

```bash
npm install        # نصب وابستگی‌ها
npm run dev        # سرور توسعه
npm run build      # ساخت خروجی استاتیک در dist/
npm run preview    # پیش‌نمایش خروجی build
npm run check      # بررسی تایپ‌ها و خطاهای Astro (astro check)
```

پیش از تحویل هر تغییر، `npm run check` و `npm run build` را اجرا کنید.

## Documentation

Full documentation: https://docs.astro.build

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## ساختار و قواعد

- **Astro نسخه ۷+ و TypeScript strict**: از تایپ‌های دقیق استفاده کنید و از `any` پرهیز کنید.
- **Tailwind CSS v4**: استایل سراسری در `src/styles/global.css` با `@import "tailwindcss"` و `@theme` تعریف شده است. پلاگین در `astro.config.mjs` از طریق `@tailwindcss/vite` فعال است. از افزودن استایل‌های پراکنده و inline خودداری کنید.
- **RTL**: همه صفحات با `dir="rtl"` و `lang="fa"` رندر می‌شوند. از ویژگی‌های منطقی Tailwind (`ms-*`، `me-*`، `ps-*`، `pe-*`، `start-*`، `end-*`) استفاده کنید، نه `ml-*`/`mr-*`.
- **کامپوننت‌ها**: در `src/components/`؛ لایه‌بندی در `src/layouts/BaseLayout.astro`. هر صفحه باید از `BaseLayout` استفاده کند تا متادیتا و ساختار یکسان بماند.
- **تنظیمات سایت**: نام، توضیحات، آدرس و اطلاعات تماس در `src/config/site.ts`. اطلاعات تأییدنشده را خالی بگذارید و در رابط کاربری به‌صورت «در حال تکمیل» نمایش دهید. **هیچ قیمت، آمار، شماره تماس یا نشانی فرضی وارد نکنید.**
- **انواع سفارش و مراحل**: `src/config/order.ts`.
- **وبلاگ**: Content Collection در `src/content.config.ts` با loader از نوع `glob`. فایل‌های محتوا در `src/content/blog/*.md` قرار می‌گیرند. فیلدهای الزامی: `title`، `description`، `pubDate`. برای مخفی‌کردن موقت یک مطلب از `draft: true` استفاده کنید. مسیر مطلب از `id` فایل ساخته می‌شود.
- **فرم‌ها**: در نسخه فعلی فقط اعتبارسنجی سمت کاربر دارند و به سرور ارسال نمی‌شوند. هنگام افزودن بک‌اند، اعتبارسنجی سمت سرور نیز الزامی است. از نمایش داده خام کاربر بدون escape خودداری کنید.
- **سئو**: متادیتای پایه، canonical، Open Graph و JSON-LD در `BaseLayout`؛ Sitemap با `@astrojs/sitemap` و `robots.txt` از طریق `src/pages/robots.txt.ts`. آدرس `site` را در `astro.config.mjs` و `src/config/site.ts` هم‌زمان به‌روز کنید.
- **دسترس‌پذیری**: متن جایگزین مناسب، برچسب برای همه فیلدهای فرم، `aria-describedby` برای پیام خطا، `aria-live` برای پیام‌های وضعیت، و حفظ ترتیب منطقی عنوان‌ها (`h1` یکتا در هر صفحه).
- **امنیت**: هیچ رمز یا کلید محرمانه‌ای در مخزن قرار ندهید. سرصفحه‌های امنیتی در `vercel.json` تعریف شده‌اند.

## توسعه‌های آینده (بدون تغییر معماری فعلی)

- اتصال فرم سفارش و تماس به API امن (Astro Actions یا endpoint سرور).
- مدیریت و پیگیری وضعیت سفارش‌ها.
- درگاه پرداخت و احراز هویت.
- تکمیل اطلاعات تماس و سیاست حریم خصوصی.
- افزودن تست‌های خودکار برای اعتبارسنجی فرم‌ها.

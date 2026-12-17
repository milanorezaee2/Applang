# Milo APKs — build #6 (versionCode 249 / 1.0.249) ✅

> ⚠️ این بیلد با **[build #7 (versionCode 250)](APK-LINKS-7.md)** جایگزین شده است؛ نسخهٔ جدید
> مشکل تأخیرِ باز شدن کارت‌ها را رفع می‌کند.

Release page: https://github.com/milanorezaee2/Applang/releases/tag/milo-requested-6

این بیلد از شاخۀ `arena/f544a973-applang` مخزن `milanorezaee2/Applang` با workflow_dispatch
روی `apk-requested.yml` ساخته شده (**هر ۱۰ شغل سبز** — پس از یک اجرای مجددِ دو شغلِ
ناموفقِ زیرساختی). شمارهٔ نسخهٔ اندروید ادامهٔ سری منتشرشده است (۲۴۸ + ۱)، پس روی گوشی‌هایی
با نسخهٔ بالاتر (مثلاً ۲۴۷) **درجا و بدون نیاز به حذف** نصب می‌شود.

آزمون ارتقای درجا روی شبیه‌ساز اندروید سبز شد: نسخه‌های منتشرشدهٔ قبلی (۲۴۸ و پایه‌های
رسمی ۱۰۳/۱۰۲) → **۲۴۹** بدون uninstall، با حفظ داده‌های درون‌برنامه‌ای و حفظ امضا
(`fac61745…` — همان امضای نسخهٔ ۲۴۷ شما). گزارش کامل در `upgrade-checks.md` روی همان ریلیز.

**تازه‌های این بیلد:** آکادمی «پرسش و پاسخ» بازطراحی شد — برای **هر درسِ هر ۸ زبان**
جلسهٔ اختصاصیِ همان درس (روسی فقط روسی، عربی فقط عربی)، بیش از ۷٬۳۰۰ پرسش منظم،
پیشروی خودکار با پاسخ درست، و **کارنامهٔ پایان جلسه** با مرور اشتباه‌ها و بهترین امتیاز هر درس.

| فایل | زبان‌ها | ورود | حجم | لینک مستقیم |
|---|---|---|---|---|
| `MiloLang.apk` | en, fr, tr, es, de, ar, iq | ندارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-6/MiloLang.apk |
| `MiloLang.3.apk` | en, ru | ندارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-6/MiloLang.3.apk |
| `login.MiloLang.apk` | en, de, fr, tr, es, ar, iq | دارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-6/login.MiloLang.apk |
| `login.MiloLang.3.apk` | en, ru | دارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-6/login.MiloLang.3.apk |
| `english.apk` | en | ندارد | ۲۲٫۸ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-6/english.apk |
| `AdminApp.apk` | en, tr (پنل مدیریت) | — | ۲۰٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-6/AdminApp.apk |
| `AdminApp-web.zip` | پنل مدیریت وب | — | ۲٫۶ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-6/AdminApp-web.zip |

> نکته: رکوردهای به‌روزرسانی درون‌برنامه‌ای (Supabase) چون secret مربوطه در مخزن نیست، خودکار
> ثبت نشدند؛ لینک و شماره‌ساخت **۲۴۹** را در صورت نیاز از **Admin App ← به‌روزرسانی اپ‌ها**
> منتشر کنید.

## SHA-256

مقادیر digest متادیتای assetها از API ریلیز GitHub (فیلد `digest`)؛ فایل‌های `<name>.sha256`
کنار هر asset روی همان ریلیز هستند.

```
AdminApp-web.zip     568f54e0bd1ee97f7d77db769fdd2381b84bf3df7fa4ebc675a91a25b80649b0
AdminApp.apk         fc5111fdf2ee4152aae32cc826a2d8d831d3bcc5cc525ffbb55576c6e151b211
english.apk          908340891dc3ea2f2ccf17ba1fba4f5729e7c2530bf035d1e62367ca3e4db593
login.MiloLang.3.apk f4d3e91e8c6401f166a333d045e8d8515bfd2bb823aefce5e57845d64688c76f
login.MiloLang.apk   7d637558aafc45743c096b9e68f7430c480141706b1194d7c354ff1ade32c809
MiloLang.3.apk       e437a57fd58073cfba913ad79d2510b7c8e477667bdc5728b15d3e8ae4bc53c3
MiloLang.apk         8b254cd232ddc3ccbb136055ba2827c489f442476efdad45441bc9482ef35aa1
```

# Milo APKs — build #2 (versionCode 102 / 1.0.102)

> ⚠️ این بیلد با **[build #3 (versionCode 103)](APK-LINKS-3.md)** جایگزین شده است؛ آن بیلد
> از مسیر رسمی CI ساخته و منتشر شده و آزمون ارتقای درجا را هم پاس کرده است.

Release page: https://github.com/milanorezaee2/Applang/releases/tag/milo-requested-2

این بیلد از شاخۀ `arena/f544a973-applang` در کامیت `8e295a0` مخزن `milanorezaee2/Applang`
با workflow_dispatch روی `apk-requested.yml` ساخته شده است (run 49822811921؛ هر شش APK در
شغل‌های جداگانه و روی runner تمیز ساخته و پس از بررسی بسته/نسخه/ABI/امضا (verify-apk-flavour.py
و verify-scoped-apk.py) با فایل `.sha256` در ریلیز آپلود شده‌اند).

نکتهٔ راه‌اندازی: این نخستین ریلیز رسمی این مخزن است؛ چون بیلد رسمی قبلی‌ای وجود نداشت،
آزمون «ارتقای درجا روی شبیه‌ساز» در همین بیلد قابل اجرا نبود و **این بیلد‌ها خودشان خط مبنای
امضا** برای ریلیزهای بعدی می‌شوند. از بیلد بعدی، آزمون ارتقای درجا (جایگزینی بدون uninstall)
دقیقاً مثل قبل اجرا می‌شود. رکوردهای به‌روزرسانی درون‌برنامه‌ای (Supabase) ثبت نشده‌اند؛
برای فعال‌سازی به‌روزرسانی درون‌برنامه، فایل را از Admin App منتشر کنید.

| فایل | زبان‌ها | ورود | حجم | لینک مستقیم |
|---|---|---|---|---|
| `MiloLang.apk` | en, fr, tr, es, de, ar, iq | ندارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-2/MiloLang.apk |
| `MiloLang.3.apk` | en, ru | ندارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-2/MiloLang.3.apk |
| `login.MiloLang.apk` | en, de, fr, tr, es, ar, iq | دارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-2/login.MiloLang.apk |
| `login.MiloLang.3.apk` | en, ru | دارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-2/login.MiloLang.3.apk |
| `english.apk` | en | ندارد | ۲۲٫۸ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-2/english.apk |
| `AdminApp.apk` | en, tr (پنل مدیریت) | — | ۲۰٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-2/AdminApp.apk |
| `AdminApp-web.zip` | پنل مدیریت وب | — | ۲٫۶ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-2/AdminApp-web.zip |

همراه این ساخت، نسخهٔ کامل وبِ اپ (همهٔ ۸ زبان: en, ru, tr, de, fr, es, ar, iq) هم محلی ساخته
شده و در فایل `AppLang-web-learners.zip` (کنار همین سند) تحویل داده شده است.

## SHA-256

مقادیر digest متادیتای خودِ assetها از API ریلیز GitHub (فیلد `digest`) گرفته شده‌اند.
فایل‌های `<name>.sha256` کنار هر asset روی همان ریلیز هستند.

```
AdminApp-web.zip     eed0ab799a0fd7f48759e4e4ce43aa302a6dae7ff30ab7a6c3b3ea87955fa133
AdminApp.apk         581182f9e385d1f562064cd02d2c652f67f4f6f00fba430f18a73229d0230a8b
english.apk          12e3786f2f4fc32da476f540ba4e2b076cbad40ad15eebf63ca6babe702b7600
login.MiloLang.3.apk 4be9c5078b1424c6f0f131c211b8838e7fb7fbd87b4bbe7024fab2ddc443bc09
login.MiloLang.apk   f86e881b6bea4ae551fb8a634a5f58a0e6ff1f8548ff30cbd784913aae413501
MiloLang.3.apk       1a682f47ad68b01ed4d87753d4d610dc31982bd4bb4074e91f1e4b228fed7952
MiloLang.apk         e65b0861476a81c7f4df2fc3a003c5320fad08b9d3c03ea26c63d847a124c0cf
```

# Milo APKs — build #8 (versionCode 251 / 1.0.251) ✅

**Superseded — see `APK-LINKS-9.md` (build #9 = versionCode 252, Q&A freeze fixed).**
Release page: https://github.com/milanorezaee2/Applang/releases/tag/milo-requested-10

این بیلد از شاخۀ `arena/f544a973-applang` مخزن `milanorezaee2/Applang` با workflow_dispatch
روی `apk-requested.yml` ساخته شده (**هر ۱۰ شغل سبز**). شمارهٔ نسخهٔ اندروید ادامهٔ سری
منتشرشده است (۲۵۰ + ۱)، پس روی گوشی‌هایی با نسخهٔ پایین‌تر (مثلاً ۲۴۷، ۲۴۹ یا ۲۵۰)
**درجا و بدون نیاز به حذف** نصب می‌شود. آزمون ارتقای درجا روی شبیه‌ساز سبز شد؛ گزارش کامل
در `upgrade-checks.md` روی همان ریلیز.

**تازه‌های این بیلد — رفع «قفل ۳۰ ثانیه‌ای کارت‌های آکادمی پرسش‌وپاسخ»:**

1. **مجازی‌سازی فهرست درس‌ها:** پیش‌تر همهٔ ۲۲۶~۳۲۹ کارتِ درس در یک ScrollView و در هر
   ورود ساخته می‌شد و صفحه را ثانیه‌ها قفل می‌کرد؛ اکنون فقط بخشِ دیده‌شده ساخته می‌شود.
2. **آماده‌سازی پرسش‌ها در پس‌زمینه:** هنگام شروع اپ، کاتالوگ پرسش‌های همهٔ زبان‌ها آرام‌آرام
   ساخته می‌شود تا حتی اولین لمسِ «آکادمی پرسش‌وپاسخ» بی‌درنگ محتوا ببیند.
3. **رفع مشکل زیرساخت ساخت (CI):** سقف اندازهٔ آرگومان لینوکس برای برنامهٔ ساخت رد شده بود؛
   با روش انتقال از طریق فایل اصلاح شد تا انتشارها پایدار بماند.

| فایل | زبان‌ها | ورود | حجم | لینک مستقیم |
|---|---|---|---|---|
| `MiloLang.apk` | en, fr, tr, es, de, ar, iq | ندارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-10/MiloLang.apk |
| `MiloLang.3.apk` | en, ru | ندارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-10/MiloLang.3.apk |
| `login.MiloLang.apk` | en, de, fr, tr, es, ar, iq | دارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-10/login.MiloLang.apk |
| `login.MiloLang.3.apk` | en, ru | دارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-10/login.MiloLang.3.apk |
| `english.apk` | en | ندارد | ۲۲٫۸ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-10/english.apk |
| `AdminApp.apk` | en, tr (پنل مدیریت) | — | ۲۱٫۰ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-10/AdminApp.apk |
| `AdminApp-web.zip` | پنل مدیریت وب | — | ۳٫۰ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-10/AdminApp-web.zip |

> نکته: رکوردهای به‌روزرسانی درون‌برنامه‌ای (Supabase) چون secret مربوطه در مخزن نیست، خودکار
> ثبت نشدند؛ لینک و شماره‌ساخت **۲۵۱** را در صورت نیاز از **Admin App ← به‌روزرسانی اپ‌ها**
> منتشر کنید.

## SHA-256

مقادیر digest متادیتای assetها از API ریلیز GitHub (فیلد `digest`)؛ فایل‌های `<name>.sha256`
کنار هر asset روی همان ریلیز هستند.

```
AdminApp-web.zip     0322e789c1b21a2744368b5b8c5e69299cc8d4475388b28d686eafa61d355e3e
AdminApp.apk         c249f947d0df220cf4290eb4a20386ed36579a4d02ddb1f5a2d537826a0d210b
english.apk          30a272e9fc5b2082c181c41395c1a9737cfcfb0c29fdff1257c0a6e2eb3d23d9
login.MiloLang.3.apk 6295b2bfe5a93b054f4fd87e052d8e85aaf3a9babb2e5ba389181a60fa3e8796
login.MiloLang.apk   b6d1f321bf158b58080d458920cc34c45a2bbf4448ddcdb259a93815f40e77ea
MiloLang.3.apk       41a33c69e1ef22a7c61346857a45be89185393c9b578575cd9a41cc9f27b8b04
MiloLang.apk         c594d65e22f7696e424dbcc07d5456c0bd8e69bc930c4c55be303656d0cb699c
```

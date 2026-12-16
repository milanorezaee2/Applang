# Milo APKs — build #3 (versionCode 103 / 1.0.103) ✅

> ⚠️ این بیلد با **[build #5 (versionCode 248)](APK-LINKS-5.md)** جایگزین شده است؛ شمارهٔ
> نسخهٔ جدید از ۲۴۸ ادامه می‌یابد تا روی نسخه‌های بالاتر نصب‌شده (مثلاً ۲۴۷) درجا نصب شود.

Release page: https://github.com/milanorezaee2/Applang/releases/tag/milo-requested-3

این بیلد از شاخۀ `arena/f544a973-applang` مخزن `milanorezaee2/Applang` با workflow_dispatch
روی `apk-requested.yml` ساخته شده است (**run 49830745113 — هر ۱۰ شغل سبز**)؛ هر شش APK در
شغل‌های جداگانه و روی runner تمیز ساخته، پس از بررسی بسته/نسخه/ABI/امضا (verify-apk-flavour.py
و verify-scoped-apk.py) با فایل `.sha256` آپلود و در انتها روی **شبیه‌ساز اندروید API 30**
«ارتقای درجا» آزموده شده‌اند: نصب بیلد ۱۰۲ ← جایگزینی با ۱۰۳ بدون uninstall، با حفظ داده‌های
درون‌برنامه‌ای و **حفظ امضا** (`fac61745…` — همان امضای همهٔ ریلیزهای قبلی). گزارش کامل در
فایل `upgrade-checks.md` روی همان ریلیز و در توضیحات ریلیز آمده است.

| فایل | زبان‌ها | ورود | حجم | لینک مستقیم |
|---|---|---|---|---|
| `MiloLang.apk` | en, fr, tr, es, de, ar, iq | ندارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-3/MiloLang.apk |
| `MiloLang.3.apk` | en, ru | ندارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-3/MiloLang.3.apk |
| `login.MiloLang.apk` | en, de, fr, tr, es, ar, iq | دارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-3/login.MiloLang.apk |
| `login.MiloLang.3.apk` | en, ru | دارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-3/login.MiloLang.3.apk |
| `english.apk` | en | ندارد | ۲۲٫۸ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-3/english.apk |
| `AdminApp.apk` | en, tr (پنل مدیریت) | — | ۲۰٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-3/AdminApp.apk |
| `AdminApp-web.zip` | پنل مدیریت وب | — | ۲٫۶ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-3/AdminApp-web.zip |

همراه این ساخت، نسخهٔ کامل وبِ اپ (همهٔ ۸ زبان: en, ru, tr, de, fr, es, ar, iq) هم محلی ساخته
شده و در فایل `AppLang-web-learners.zip` (کنار همین سند) تحویل داده شده است.

> نکته: رکوردهای **به‌روزرسانی درون‌برنامه‌ای** چون secret مربوطه در مخزن تنظیم نشده، خودکار
> ثبت نشدند (متن ریلیز هم همین را می‌گوید). برای اینکه اپ‌های نصب‌شده به‌روزرسانی را ببینند،
> لینک و شماره‌ساخت (۱۰۳) را از **Admin App → به‌روزرسانی اپ‌ها** منتشر کنید.

## SHA-256

مقادیر digest متادیتای خودِ assetها از API ریلیز GitHub (فیلد `digest`) گرفته شده‌اند.
فایل‌های `<name>.sha256` کنار هر asset روی همان ریلیز هستند.

```
AdminApp-web.zip     19385e4bcf05bfec4ed08674882a4653cc0d14a38b8527087195c50d4ca52e38
AdminApp.apk         c13fea5faa1c046d8d6ef5fd352d81f9d0470b4407d7ee86897b36aa664efef8
english.apk          c66a698bf9d80fb81e5102b61ecb280914fb4bcda4ab63a63f4d3fe273906044
login.MiloLang.3.apk 3c42abc291900e77403d18715d65a33ba83fe345690f900a9693022a6790956a
login.MiloLang.apk   3a3ee15b771672d3ab7e00deada9d39008fa145e780b460dcd11af15f36c6a93
MiloLang.3.apk       9987572b4adbdeab0ea60bb14e9a3a0c2f27a5f1023b6a241a20e92e150c0bac
MiloLang.apk         a2f0f2f7bfe24b13fae5bbb7bcfdde081d9c2f3767f54751b2c674638bef482f
```

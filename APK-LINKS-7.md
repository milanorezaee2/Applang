# Milo APKs — build #7 (versionCode 250 / 1.0.250) ✅

> ⚠️ این بیلد با **[build #8 (versionCode 251)](APK-LINKS-8.md)** جایگزین شده است؛ نسخهٔ جدید
> مشکل قفلِ باز شدنِ کارت‌های «آکادمی پرسش‌وپاسخ» را رفع می‌کند.

Release page: https://github.com/milanorezaee2/Applang/releases/tag/milo-requested-7

این بیلد از شاخۀ `arena/f544a973-applang` مخزن `milanorezaee2/Applang` با workflow_dispatch
روی `apk-requested.yml` ساخته شده (**هر ۱۰ شغل سبز، از بار اول**). شمارهٔ نسخهٔ اندروید
ادامهٔ سری منتشرشده است (۲۴۹ + ۱)، پس روی گوشی‌هایی با نسخهٔ بالاتر (مثلاً ۲۴۷ یا ۲۴۹)
**درجا و بدون نیاز به حذف** نصب می‌شود.

آزمون ارتقای درجا روی شبیه‌ساز اندروید سبز شد (از پایه‌های منتشرشدهٔ قبلی → **۲۵۰** بدون
uninstall، با حفظ داده‌ها و امضا). گزارش کامل در `upgrade-checks.md` روی همان ریلیز.

**تازه‌های این بیلد — رفع «تأخیر ۳۰ ثانیه‌ای باز شدن کارت‌ها»:**

1. **کشِ آمار درس‌ها با مُهر تازگی:** هر صفحه دیگر از صفر ساخته نمی‌شود؛ فقط وقتی دادهٔ
   پیشرفت واقعاً عوض شده باشد بازسازی می‌شود.
2. **گرم‌کردن پس‌زمینه:** بعد از اینترو، آمار زبان‌های فعال آرام‌آرام آماده می‌شود تا اولین
   لمس هم دادهٔ آماده ببیند.
3. **مهلت ۸ ثانیه‌ای برای همهٔ درخواست‌های Supabase:** دیگر اتصالِ معلق (بدون VPN) دقیقه‌ها
   چیزی را نگه نمی‌دارد — بدون اینترنت هم سریع می‌گذرد.
4. **لمسِ فوریِ کارت‌ها:** همهٔ کارت‌های میانبر/سطح‌ها از مسیر `useOpeningNavigation` باز
   می‌شوند (بازخورد لمس + انتقالِ یک‌فریم بعد) — همان «مشکل قدیمیِ کارت‌های بی‌حس».
5. **رفع کرشِ «پرسش و پاسخ»** در نسخه‌های تک‌زبانه (کاتالوگ خالیِ زبان‌های حذف‌شده).

| فایل | زبان‌ها | ورود | حجم | لینک مستقیم |
|---|---|---|---|---|
| `MiloLang.apk` | en, fr, tr, es, de, ar, iq | ندارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-7/MiloLang.apk |
| `MiloLang.3.apk` | en, ru | ندارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-7/MiloLang.3.apk |
| `login.MiloLang.apk` | en, de, fr, tr, es, ar, iq | دارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-7/login.MiloLang.apk |
| `login.MiloLang.3.apk` | en, ru | دارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-7/login.MiloLang.3.apk |
| `english.apk` | en | ندارد | ۲۲٫۸ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-7/english.apk |
| `AdminApp.apk` | en, tr (پنل مدیریت) | — | ۲۱٫۰ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-7/AdminApp.apk |
| `AdminApp-web.zip` | پنل مدیریت وب | — | ۳٫۰ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-7/AdminApp-web.zip |

> نکته: رکوردهای به‌روزرسانی درون‌برنامه‌ای (Supabase) چون secret مربوطه در مخزن نیست، خودکار
> ثبت نشدند؛ لینک و شماره‌ساخت **۲۵۰** را در صورت نیاز از **Admin App ← به‌روزرسانی اپ‌ها**
> منتشر کنید.

## SHA-256

مقادیر digest متادیتای assetها از API ریلیز GitHub (فیلد `digest`)؛ فایل‌های `<name>.sha256`
کنار هر asset روی همان ریلیز هستند.

```
AdminApp-web.zip     79ef2c4d4c797d4dbc41e7183e72ae0be790393a2c77f5057f247b52b7ced7a2
AdminApp.apk         28c7a89a0dd6672c143e6aa1eec2404128c4e2d69a8d1a8a60d1e179a7f5fc56
english.apk          eff1107927429f3929339b3984c362fb8f13626c244e54c2095765c55bc999c3
login.MiloLang.3.apk 0e7f7ed904f1114f9fac92de22982b8e52c7e762b12773426e1c990884dec50d
login.MiloLang.apk   a4a10bee8411276150c85248e774f6dd666ade972e31d29723ce47389e0ecb8b
MiloLang.3.apk       72844ba5d434f4a3c6a6ac85e8073ad0fe3f7c06ab22b2635c26496943e86c6f
MiloLang.apk         3caa1cd35182b62d548af6379e87313fecc770c147cd5778d24cbbcf22472228
```

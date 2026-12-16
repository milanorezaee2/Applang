# Milo APKs — build #5 (versionCode 248 / 1.0.248) ✅

> ⚠️ این بیلد با **[build #6 (versionCode 249)](APK-LINKS-6.md)** جایگزین شده است؛ شمارهٔ
> نسخهٔ جدید از سری منتشرشده ادامه می‌یابد (۲۴۹، ۲۵۰، …) تا روی نسخه‌های بالاتر نصب‌شده
> (مثلاً ۲۴۷) درجا نصب شود.

Release page: https://github.com/milanorezaee2/Applang/releases/tag/milo-requested-5

این بیلد از شاخۀ `arena/f544a973-applang` مخزن `milanorezaee2/Applang` با workflow_dispatch
روی `apk-requested.yml` ساخته شده (**هر ۱۰ شغل سبز**). شمارهٔ نسخهٔ اندروید دیگر `100+run`
نیست: از این پس **ادامهٔ سری منتشرشده** است (بیشترین versionCode منتشرشده + ۱، با کف ۲۴۸)،
پس با نسخه‌های بالاتر نصب‌شده روی گوشی (مثلاً ۲۴۷) هم سازگار است و گوشی این نسخه را
**روی همان برنامهٔ فعلی نصب می‌کند (بدون نیاز به حذف)**.

آزمون ارتقای درجا روی شبیه‌ساز اندروید API 30: **103 → 248** و **102 → 248** بدون uninstall،
با حفظ داده‌های درون‌برنامه‌ای و حفظ امضا (`fac61745…` — همان امضای نسخهٔ ۲۴۷ شما).
گزارش کامل در `upgrade-checks.md` روی همان ریلیز است.

| فایل | زبان‌ها | ورود | حجم | لینک مستقیم |
|---|---|---|---|---|
| `MiloLang.apk` | en, fr, tr, es, de, ar, iq | ندارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-5/MiloLang.apk |
| `MiloLang.3.apk` | en, ru | ندارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-5/MiloLang.3.apk |
| `login.MiloLang.apk` | en, de, fr, tr, es, ar, iq | دارد | ۲۸٫۲ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-5/login.MiloLang.apk |
| `login.MiloLang.3.apk` | en, ru | دارد | ۴۲٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-5/login.MiloLang.3.apk |
| `english.apk` | en | ندارد | ۲۲٫۸ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-5/english.apk |
| `AdminApp.apk` | en, tr (پنل مدیریت) | — | ۲۰٫۵ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-5/AdminApp.apk |
| `AdminApp-web.zip` | پنل مدیریت وب | — | ۲٫۶ MB | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-5/AdminApp-web.zip |

> نکته: رکوردهای به‌روزرسانی درون‌برنامه‌ای (Supabase) چون secret مربوطه در مخزن نیست، خودکار
> ثبت نشدند؛ لینک و شماره‌ساخت **۲۴۸** را در صورت نیاز از **Admin App ← به‌روزرسانی اپ‌ها**
> منتشر کنید.

## SHA-256

مقادیر digest متادیتای assetها از API ریلیز GitHub (فیلد `digest`)؛ فایل‌های `<name>.sha256`
کنار هر asset روی همان ریلیز هستند.

```
AdminApp-web.zip     ad55bf57291ce16d47f91574acbf7e474f849a2bd3a4c3312d4ffab0e0ffa058
AdminApp.apk         cfca06bace06bd6a7a504310f7b4cdaf906e2f216db7ae9006653edba1c73a50
english.apk          92738fcd58cd0922a1589d3dd1031af8be3458f7d5d4d72910ce1a97a6b699d5
login.MiloLang.3.apk f07a2797bffe973bb8b0961d9b7ec3ef2da5b85d0b241b5bf4edb19cb7fda10a
login.MiloLang.apk   03f96823b0d2a1a40116e9569a08120c39f513c22147db423c2b2afc5f13ec60
MiloLang.3.apk       1be33a6aec873108c47d5ddfee07cd87c99eab27781188c05a06b1bfbdb1fbd3
MiloLang.apk         3e5337f4aaa3ae7e5fbf9439efda5fbf98cbd7a9bf4b8f795e25bb8f3d118043
```

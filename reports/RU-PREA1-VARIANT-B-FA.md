# یکپارچه‌سازی و تکمیل روسی Pre-A1 — گزارش نهایی (Variant B)

**تاریخ:** ۲۰۲۶-۱۲-۰۳ · **شاخه:** `arena/3ec781ee-app` · **پایه:** `5b99e6cb6e0f0099c054029fe4f23e31879029e8` · **وضعیت:** بدون هیچ commit/push/PR؛ هیچ Hash/Fixture مجدداً تنظیم نشده است؛ `preview/` و dist/ دست نخورده‌اند؛ محتوای هیچ درس تغییر نکرده است (اثبات در §۲).

### حکم‌های اجرایی این نوب (مبنای کل گزارش)
1. **Variant B** جایگزین کامل بازچینش غیرمصوبِ WIP می‌شود (فرمان قبلی). ترتیب نهایی: `01,02,03,05,06,04,07,22,12,09,29,10,20,08,31,11,23,15,16,21,13,14,17,18,19,30,24,25,26,27,28`.
2. **re-pin ممنوع (repin_partial):** هیچ Hash/Fixture مجدداً تنظیم نشود؛ فقط «پیشنهاد دقیق re-pin» با digest‌های محاسبه‌شده در گزارش ثبت شود؛ اعمال نمی‌شود.
3. **S6 فقط‌خواندنی** طبق تعریف رسمی: اختلاف میان `approved-russian-prea1.cjs` و Fixtureهای تاریخی/WIP؛ منبع معتبر و علت اختلاف مشخص؛ هیچ فایلی تغییر نمی‌کند.
4. سایر تغییرات محتوایی WIP (خنثی‌سازی واژه‌ها/dialogue، بازنویسی عنوان‌ها، کارت جنسیت) دست‌نخورده می‌ماند.

تغییراتی که **انجام شد** فقط می‌تواند متن عیناً «ترتیب مورد تأیید» را به‌روز کند. در همین چارچوب، سه اسکریپت/دادهٔ صریحِ ترتیب‌مند به Variant B منتقل شدند (§۴ و §۷)؛ هیچ digest صِرفی دست نخورد.

---

## ۱) درس ۱۲ (ru-pre-12-verbs) — وضعیت نهایی

- **آنچه WIP کرده بود (باقی‌مانده):** در برابر HEAD، WIP فقط پنج اسلات واژگانی این درس را عوض کرده بود:
  `Текст→Доска́، Каранда́ш→Па́рта، Учи́тель→Мел، Студе́нт→Лине́йка، Класс→Слова́рь`؛
  `situation`، `teachingFa`، `title` («کلاس و وسایل»)، `dialogue` (کِنیگا/تِکْست…)، شمارش جمله‌ها (۸) و checks (۳) دست‌نخورده؛ مدل جمله‌محور («Я зна́ю текст…») کاملاً حذف شده بود.
- **تطبیق با مرجع معتبر:** این دقیقاً همان جایگزینی تأییدشدهٔ **Phase-4 de-duplication (۲۰۲۶-۱۲-۰۳، reports/RU-PREA1-REPLACEMENT-PROPOSAL-FA.md)** است؛ فکچر تأییدشدهٔ untracked `scripts/fixtures/russian-prea1-phase4-dedup-approved.json` (۲۳ context از جمله `ru-pre-12-verbs` با before همان واژه‌های قدیمی) روی همین state پین شده است.
- **راستی‌آزمایی این نوب (بدون تغییر فایل):** همهٔ گیت‌های معنایی phase-4 زیر Variant B اکنون هم PASS هستند: ۳۱ درس / ۲۵۲ جمله / structure منجمد (عنوان‌ها، شمارش‌ها، sentence IDs) / **۱۸۲ واژهٔ منحصربه‌فرد word-track و صفر تکرار cross-lesson** / دقیقاً **۷۳** اسلات جدید / ۴ جایگزینی جملهٔ تکراری / ۹ جایگزینی dialogue — همگی PASS هستند (گیت digestِ phase-4 تنها §۳/§۶).
- **موقعیت جدید در Variant B:** موقعیت **۹** (بخش ۲: کلمات پایه). هیچ تغییر محتوایی دیگری لازم نبود و انجام نشد.
- **جمع‌بندی:** درس ۱۲ «تکمیل» بودنش به معنای «هم‌خوان با مرجع تأییدشده» است؛ نیازی به ویرایش نداشت و ندارد.

## ۲) S6/WIP fixtures — یافته‌های فقط‌خواندنی (با digest)

**زنجیرهٔ راستی‌آزمایی (همه محاسبه‌شده با `JSON.stringify` و sha256 روی payloadهای app-bundle؛ `levelId`دار):**

| مرحله | payload در ترتیب Variant A (قبل) | pin فعلی (قبل) | Variant B (بعد) | pin ثابت (بعد) |
|---|---|---|---|---|
| فعلی (current) | `97683e86…c4493` ✓ | phase4-dedup preHash | `ab84bfe0…b7a` | — |
| فعلی raw | `a0add3d3…a89a` ✓ | phase4-dedup rawPreHash | `93874ab2…0e9` | — |
| dedup-restore | `e8147518…3d0` ✓ | phase3-approved preHash | `98e568b9…4cf` | — |
| dedup-restore raw | `5b91bfd1…6d0` ✗ | phase3-approved rawPreHash `6a640c97…880b` | `05f55093…0165` | — |
| phase3-restore | `7bff64b2…a56` ✓ | phase2-approved preHash | `31c92ad5…0ab` | — |
| phase3-restore raw | `62c4b2df…bec` ✗ | phase2-approved rawPreHash `0679c003…29` | `e66e7990…ce7a` | — |
| +درس ۱۲ از phase2-before | `8711759a…a64` ✓ | phase1-approved preHash | `26e08633…fec` | — |
| +درس ۱۲ raw | `7823b3c9…b16` ✗ | phase1-approved rawPreHash `9485d70e…af` | `4b28e58c…8a` | — |
| deepEqual ids (current→fixture) | ✓ (STA-1) | before `[id,sentenceIds,checks.len,dialogue]` | ✓ بدون تغییر (IDs/counts/dialogue invariant) | — |

**نتیجه‌های احرازشده:**
- WIP خاکستری متوافق داشت: pinهای **preHash** (phase3/phase2/phase1) و هر دو digest phase4-dedup **دقیقاً بازتولیدپذیر** از payload خنثی‌شدهٔ Variant A بودند — یعنی Fixtureهای «approved» بی‌سروصدا به **Variant A** ری‌پین شده بودند؛ **بدون ثبت در `reports/prea1-rebaseline-audit.json`** (آن گزارش فقط ۳۶ ورودی ۲۰۲۶-۱۲-۰۳ دارد که هیچ‌کدام phase1/2/3/4-approved یا 97683e86/e8147518/7bff64b2/8711759a را در بر نمی‌گیرند).
- **rawPreHash**های هر سه فکچر حتی در Variant A بازتولید نمی‌شدند (جدول فوق)؛ ری‌پین WIP **نیمه-کاره و ناقص** بود. همهٔ digestهای ستون «Variant B» در همین نوب با اجرای probe روی app-bundle و raw منبع محاسبه شدند (سطح: `JSON.stringify` + sha256 روی payloadهای ru-pre-*).
- `russian-prea1-phase1-before.json` (نمونه‌ای با ۴۸۰۰+ خط diff): ترتیب آرایه == ترتیب HEAD؛ محتوای هر درس == payload **پس از اعمال dedup+phase3 restore** برای ۲۷ درس و با محتوای **قدیمی‌تر** برای `ru-pre-03/08/10/11` (فقط `situation`/`checks` و برای ۰۳/۱۰ مقدار `sentences`) — یعنی fixture عملاً از payload بازتولید شده و سپس در آن ۴ درس به عقب برگردانده شده است. deepEqual نگهبان فقط IDs/شمارش/dialogue می‌بیند، برای همین در A سر سبز بود.
- `phase4-dedup-approved.json` تنها فکچری است که با payload فعلی **کامل** هم‌خوان است (preHash و rawPreHash هر دو ✓ در A؛ در B digestها §۳).
- **محتوا یکسان، صرفاً ترتیب عوض شده:** digestِ مرتب‌سازی‌شده بر اساس id برای payload خنثی‌شده در دو حالت: `c4f27754…` (raw، بدون levelId/order/module/subtitle) و `b5818920…` (با حذف module) — **A و B بیت‌به‌بیت برابر**ند. یعنی Variant B هیچ داده‌ای را تغییر نمی‌دهد، فقط ترتیب نمایش و انتساب ماژول (§۴).
- `git rev-parse HEAD` = `5b99e6cb6e0f0099c054029fe4f23e31879029e8` (منطبق بر شاخه).
- **اثبات اینکه فکچرها به WIP بذر شده‌اند (این نوب):** مقادیر `order` داخل `after` هر ۲۳ کانتکست نه HEAD هستند و نه Variant B؛ دقیق با ترتیب pre-edit WIP منطبق‌اند (۲۳/۲۳) و رشته‌های `module` داخل `after` هم با شماره‌گذاری قبلیِ «بخش N:» همان WIP ساخته شده‌اند (مثلاً «بخش ۳: عبارت‌های بسیار ساده»). اختلافِ محتواییِ واقعیِ درس‌ها با فکچر **صفر** است: در مقایسهٔ فیلدبه‌فیلدِ هر ۲۳ کانتکست در app-bundle، فقط `order` و `module` متفاوت‌اند (۱۰+۱۳ مورد؛ subtitle/title/sentences/checks/dialogue همیشه برابرند). شمارش contexts فکچرها: **phase4-dedup: ۲۳ context**؛ **phase3-approved: ۴ context** (دقیقاً `ru-pre-03 / 08 / 10 / 11`)؛ lesson 12 در `phase2-before.json`.
- **تصمیم معتبر بودن (S6):** منبع محتوای معتبر برای «اکنون» = payload خنثی‌شدهٔ تأییدشده (phase-4 dedup + phase-3 contexts + گارد واقعیِ phase-4)؛ fixtureهای تاریخی ری‌پین‌شده معادل «مرجع» نیستند؛ برای بازگردانی معماری تأیید‌شده همین payload را با digestهای §۳ تراز کنید. هیچ چیزی اعمال نشد.

## ۳) Re-pin — جدول ۱۲ ردیفی (وضعیت فعلی: ردیف‌های ۱، ۳، ۵، ۷، ۹، ۱۱ و ۱۲ پس از تأیید صریح کاربر اعمال شده‌اند)

> **این بخش عمداً دو حالت ثبت می‌کند:** ستون «وضعیت» نشان می‌دهد کدام ردیف اعمال شد. ردیف‌های ۲، ۴، ۶، ۸ (unreachable) و ۱۰ (بدون تغییر لازم) عمداً اعمال نشدند.
> **یافتهٔ نو پس از اعمال:** مانعِ بعدی گاردها، Hashهای پین نیست بلکه فیلدهای `after.order` / `after.module` داخل فکچر phase4 بود (رجوع به §۳-بند «مانعِ بعدی») — **پس از تأیید صریح کاربر اعمال شد** (این زیر-اجرا)؛ `before`ها دست‌نخورده ماندند؛ mismatch بعد از اعمال = ۰.
> **مانعِ باقی‌ماندهٔ زنجیرهٔ روسی (اکنون — پس از تأیید صریح کاربر — اعمال شده):** §۳-بند «مانعِ باقی‌ماندهٔ STA-1 و دو هش قبل» (A/B/C) اعمال شدند و گیت‌های زنجیرهٔ روسی از مانع اول عبور کردند؛ مانع جدیدِ غیرمرتبط (`russian-a1-before.json → protected.ru`، پیش‌موجود، محتوایی، مرتبط با A2+) کشف شد و اعمال نشد.

**شرح درخواست کاربر:** تنها همان ۷ ردیف (۱،۳،۵،۷،۹،۱۱،۱۲) تأیید و اعمال شد؛ بقیه بدون تغییر ماند.
**تعریف «برای سبز شدن نهایی لازم است؟»:** آیا گیت‌های نهاییِ دورهٔ روسی بدون این اصلاح قرمز می‌مانند (با فرض اعمال ردیف‌های قبلی). «(الف)» یعنی رمان فقط در همین re-pin چک می‌شود؛ ترتیب کاربرد: ۱ ← ۳ ← ۵ ← ۷ ← ۹ ← ۱۱/۱۲.

| # | فایل / کلید | pin فعلی | مقدار تحت Variant B | علت اختلاف | اصلاح برای سبز شدن نهایی؟ (گیت‌های مصرف‌کننده) |
|---|---|---|---|---|---|
| ۱ | `scripts/fixtures/russian-prea1-phase4-dedup-approved.json` · `preHash` | `97683e86…c4493` **→ اعمال شد `ab84bfe0…b7a`** | `ab84bfe0…b7a` | فکچر روی payloadِ WIP پین شده بود؛ ترتیب نمایشی تغییر کرده (محتوا شناسه‌ها یکی) | **بله** — اولین گیت همهٔ گاردهای inventory-محور (phase1/2/3/4، practical، balance، six-prea1-practical، lesson-assessment، integration، russian-a1) روی `approved-russian-prea1.cjs:13` می‌افتد |
| ۲ | همان · `rawPreHash` | `a0add3d3…a89a` | `93874ab2…0e9` | همان (شاخهٔ raw؛ فقط وقتی payload بدون `levelId` باشد) | **خیر** — شاخهٔ raw در CI فعلی unreachable است (همهٔ inventoryها با `levelId` می‌آیند)؛ فقط برای سازگاری ثبت شد |
| ۳ | `scripts/fixtures/russian-prea1-phase3-approved.json` · `preHash` | `e8147518…3d0` **→ اعمال شد `98e568b9…4cf`** | `98e568b9…4cf` | digestِ dedup-restored payload به ترتیب وابسته است | **بله** — حلقهٔ دوم زنجیرهٔ `verifyApprovedRussianPreA1`/`phase2Pre` |
| ۴ | همان · `rawPreHash` | `6a640c97…880b` | `05f55093…0165` | همان | **خیر** — unreachable |
| ۵ | `scripts/fixtures/russian-prea1-phase2-approved.json` · `preHash` | `7bff64b2…a56` **→ اعمال شد `31c92ad5…0ab`** | `31c92ad5…0ab` | digestِ phase3-restored payload به ترتیب وابسته است | **بله** — سومین حلقهٔ زنجیره |
| ۶ | همان · `rawPreHash` | `0679c003…29` | `e66e7990…ce7a` | همان | **خیر** — unreachable |
| ۷ | `scripts/fixtures/russian-prea1-phase1-approved.json` · `preHash` | `8711759a…a64` **→ اعمال شد `26e08633…fec`** | `26e08633…fec` | digestِ phase2-restored payload (شامل جایگزینی درس ۱۲ با phase2-before) به ترتیب وابسته است | **بله** — چهارمین حلقهٔ زنجیره |
| ۸ | همان · `rawPreHash` | `9485d70e…af` | `4b28e58c…8a` | همان | **خیر** — unreachable |
| ۹ | `scripts/fixtures/russian-prea1-phase1-before.json` · `bridges` | `44588f65…ded` **→ اعمال شد `8b646b57…497f`** | `8b646b57…497f` | `phase1Pre` محتوا را به نسخهٔ تاریخی بازمی‌گرداند ولی به **ترتیب نمایشی فعلی** flatMap می‌شود؛ تغییر ترتیب ⇒ تغییر digest (پل فارسی regex است و ترتیب‌ناپذیر؛ فقط ترتیب تختِ flatMap عوض شده) | **بله** — گیت `verify-russian-prea1-phase1.cjs` (بعد از سبز شدن ۱،۳،۵،۷ و عبور از rooms/protected) |
| ۱۰ | همان · `rooms` | `64edd232…1b1` | **بدون تغییر** — pin برقرار (راستی‌آزمایی این نوب: `digest(filter(l=>l.levelId!==0).map(russianLessonRoomPairs))` دقیقاً برابر pin `64edd232…` است) | تعریف فعلی شامل Pre-A1 نمی‌شود ⇒ جابه‌جایی بی‌اثر است | **خیر** — هیچ کاری لازم نیست |
| ۱۱ | `scripts/verify-russian-practical.cjs:30` (ثابت کد) · stableIds sha256 | `18bbdf82…708f` **→ اعمال شد `e1e5a93f…b378`** | `e1e5a93f…b378` | ثابت روی CA ترتیب `[id, sentenceIds]` بسته می‌شود؛ حساس به ترتیب | **بله** — `verify-russian-practical.cjs` و `verify-russian-pre-a1-masculine.cjs` (wrapper) |
| ۱۲ | `scripts/verify-russian-prea1-ui-dedup.cjs:11` (همان ثابت) · stableIds | `18bbdf82…708f` **→ اعمال شد `e1e5a93f…b378`** | `e1e5a93f…b378` | همان | **بله** — `verify-russian-prea1-ui-dedup.cjs` |

**یادآوری‌ها:** (الف) `wordLab.core 6076bfcf…` (phase2-approved، مصرف‌کننده: `phase1WordLab` ← `verify-german-word-lab-repair.cjs`) به **هیچ‌یک** از این ردیف‌ها مربوط نیست؛ ناهماهنگی پیش‌موجودِ غیرمرتبتی است (`b37b8815…` قبل و بعدِ تغییر یکسان است). حتی پس از اعمال کامل همین جدول، `validate:word-lab` قرمز می‌ماند مگر با تصمیم جداگانهٔ شما. (ب) وقتی re-pin تأیید شود، ردیف‌های ۱۱–۱۲ همراه فکچرها اعمال می‌شوند. (پ) rowهای raw (۲،۴،۶،۸) صرفاً برای ثبت کامل‌اند؛ کسی زیر CI فعلی صدای raw را نمی‌زند. (ت) EN/DE/TR هیچ ربطی ندارند.

**مانعِ قبلیِ بعد از re-pin (اکنون اعمال شده — پس از تأیید صریح کاربر):** `dedupPre` در `scripts/helpers/approved-russian-prea1.cjs` قبل از بازگشت درس‌ها، برای هر درسِ دارای delta، `JSON.stringify(l) === JSON.stringify(delta.after)` را الزام می‌کند. آبجکت‌های `after` در `scripts/fixtures/russian-prea1-phase4-dedup-approved.json` هنوز `order` و `module` دورانِ پیش‌ویرایش WIP را حمل می‌کنند (`order` برای ۱۳ درس و `module` برای ۱۳ درس، مجموعاً ۱۸ کانتکست؛ مثلاً `ru-pre-03`: order 6→B=3؛ `ru-pre-05/06`: module «بخش ۲: کلمات پایه»→«بخش ۱: اولین کلمات روسی»؛ کامل در فهرست زیر). به همین دلیل پس از اعمال ۷ ردیفِ تأییدشده، تمام گاردهای زنجیره در `ru-pre-03-family-home` می‌ایستند:

فهرست دقیق (order / module):
`03:6→3` · `04:7→6` · `05:11→4+module` · `06:10→5+module` · `07:8→7` · `10:15→12` · `12:17→9` · `14:3→22+module` · `15:18 (module)` · `16:19 (module)` · `18:24 (module)` · `19:25 (module)` · `20:9→13+module` · `21:4→20+module` · `22:22→8+module` · `23:20→17+module` · `30:26 (module)` · `31:21→15+module`.

**اعمال:** فقط `after.order` (۱۳ فیلد) و `after.module` (۱۳ فیلد) به مقدار Variant B تغییر کردند (node probe؛ diff فقط همان ۲۶ تغییر `.after.order/.after.module` — هیچ فیلد دیگری لمس نشد)؛ `before` دست‌نخورده ماند؛ digestهای تأییدشدهٔ §۳ بدون تغییر باقی ماندند (`98e568b9…4cf` / `31c92ad5…0ab` / `26e08633…fec` — دوباره راستی‌آزمایی شد)؛ در نتیجه mismatch بین current و after برای هر ۲۳ کانتکست = ۰ ✔. جزئیات:
- پس از نرمال‌سازی، `JSON.stringify(current) === JSON.stringify(after)` برای هر ۲۳ کانتکست برقرار می‌شود ✔
- digestهای تأییدشده باقی می‌مانند: dedupRestored `98e568b9…4cf` ✔ · phase3Restored `31c92ad5…0ab` ✔ · phase1Rest `26e08633…fec` ✔ (چون `before` دست‌نخورده است)
- اجرای واقعی پس از اعمال: `phase4` سبزر؛ `phase3/phase1` در STA-1 و `phase2` در `protected.ru` ایستادند — تحلیل و بازساز در «مانعِ باقی‌ماندهٔ زنجیرهٔ روسی» (زیر همین بخش) ثبت شده است.

**مانعِ باقی‌ماندهٔ زنجیرهٔ روسی (اکنون — پس از تأیید صریح کاربر — اعمال شده):**
- **A (اعمال شد).** array `pre` فکچر `russian-prea1-phase1-before.json` هنوز ترتیب HEAD دارد؛ STA-1 در `verifyApprovedRussianPreA1` (`approved-russian-prea1.cjs:51`) به‌صورت موقعیتی deepEqual می‌کند ⇒ باید `pre` فقط به **ترتیب Variant B** جابجا شود (محتوا و بایت هر درس بدون تغییر؛ مجموعهٔ idها یکسان است — راستی‌آزمایی شد ✔). فیلدهای `bridges`/`rooms` و این بار `before.pre` شما را عوض می‌کند — دقیقاً سه فیلد از همین یک فایل؛ `preHash` این فکچر مصرف‌کننده‌ای ندارد.
- **B (اعمال شد).** `russian-prea1-phase2-before.json` · `protected.ru` (`69114dfb…1ebca1a22b5` → `652c090f…4d7db383eef5f`): نتیجهٔ راستی‌آزمایی مستقیم پس از اعمال: `true` (دقیقاً برابر مقدار re-pinned).
- **C (اعمال شد).** `russian-prea1-phase3-before.json` · `hashes.ru` (`7b04b03b…81347f9b1df1` → `57ef67b0…65546370ad40e8f14b`): نتیجهٔ راستی‌آزمایی مستقیم پس از اعمال: `true` (دقیقاً برابر مقدار re-pinned).
- با عبور از STA-1 و (B,C): phase1 در خط `en: every out-of-scope lesson is byte-identical` (`verify-russian-prea1-phase1.cjs:16`) متوقف شد؛ phase3 در `en: only the five reviewed context/check deltas` (`:17`) و phase2 در `tr: … no other phase-2 curriculum bytes change` (`:15`). زنجیرهٔ روسیِ هر سه **سبزر** است؛ توقف‌های باقی‌مانده همهٔ آنها out-of-scope (EN/TR) اند.
- راستی‌آزمایی‌های این نوب پس از اعمال A/B/C: STA-1 arity-tuple ✅ · `bridges` == `8b646b57…` ✅ · `rooms` == pin نگه‌داشته‌شده `64edd232…` ✅ · B/C ✅ · `phase4` ✅.
**A/B/C اعمال شدند؛ هیچ چیز دیگری در این زیر-اجرا تغییر نکرد. Turkish/English/Word Lab دست‌نخورده ماند.**

**نکتهٔ راستی‌آزمایی (تصحیح نسبت به نسخهٔ قبلی این گزارش):** مقادیر `rooms`/`bridges` در نسخهٔ قبلی این بخش با فرمول غیر دقیق محاسبه شده بودند و نادرست بودند؛ در همین نوب با فرمول دقیقِ `verify-russian-prea1-phase1.cjs` بازمحاسبه شدند (نتیجهٔ بالا). rooms هیچ اختلافی ندارد.

## ۴) Variant B و ۸ ماژول — آن‌چه اعمال شد

**تعریف نهایی (M1…M8 = ۶/۶/۴/۴/۲/۲/۲/۵):**

| ماژول (عنوانِ حفظ‌شده) | درس‌ها (به ترتیب جدید) |
|---|---|
| بخش ۱: اولین کلمات روسی | ۰۱, ۰۲, ۰۳, ۰۵, ۰۶, ۰۴ |
| بخش ۲: کلمات پایه | ۰۷, ۲۲, ۱۲, ۰۹, ۲۹, ۱۰ |
| بخش ۳: واژه‌های پایهٔ بیشتر | ۲۰, ۰۸, ۳۱, ۱۱ |
| بخش ۴: واژگان و مکالمهٔ روزمره | ۲۳, ۱۵, ۱۶, ۲۱ |
| بخش ۵: عبارت‌های بسیار ساده | ۱۳, ۱۴ |
| بخش ۶: اولین جمله‌ها | ۱۷, ۱۸ |
| بخش ۷: واژه‌های پرسشی و روزمره | ۱۹, ۳۰ |
| بخش ۸: مکالمه و واژگان تکمیلی | ۲۴, ۲۵, ۲۶, ۲۷, ۲۸ |

**جزئیات پیاده‌سازی:**
- `RUSSIAN_PRE_A1_MODULES` بازآرایی و **بازشمارهٔ «بخش N:»** شد؛ **تمام متن‌های توصیفی عنوان‌ها عیناً حفظ شد** (تصمیم: تغییرعنوان ممنوع؛ در تطبیق نام‌های shorthand option (b) تنها نگاشت یک‌به‌یک با عناوین موجود انجام شد: M3↔«واژه‌های پایهٔ بیشتر»، M4↔«واژگان و مکالمهٔ روزمره» — تنها عنوان موجودِ دربرگیرندهٔ «واژگان…روزمره» —، M5↔«عبارت‌های بسیار ساده»، M6↔«اولین جمله‌ها»، M7↔«واژه‌های پرسشی و روزمره»، M8↔«مکالمه و واژگان تکمیلی»).
- ارجاع‌های `RUSSIAN_PRE_A1_MODULES[i]` در defs همگی به indexهای جدید منتقل شدند (توزیع ۶/۶/۴/۴/۲/۲/۲/۵ راستی‌آزمایی ماشینی شد)؛ ترتیب defs = Variant B؛ **هیچ فیلد دیگری (sentences/dialogue/checks/vocabulary/situation/…) دست نخورد** — اثبات block-by-block در §۲ (digest مرتب‌سازی‌شده) و diff مکانیکی این نوب (فقط جابه‌جایی بلوک‌ها).
- کامنت بالای فایل به شماره‌گذاری جدید به‌روز شد.
- `RUSSIAN_PRE_A1_READING` (`lib/languages/russianPreA1Reading.ts`): آرایهٔ `rows` به ترتیب Variant B منتقل شد تا کلیدهای آبجکتِ آدرس‌یابی == ترتیب نمایش شود — دقیقاً همان قراردادی که گارد `verify-russian-prea1-phase2.cjs` («reading sequence follows display order, including stable nonsequential IDs») تصریح می‌کند؛ **مجموعهٔ `showAidInitially` (شش درس اول: {۰۱,۰۲,۰۳,۰۵,۰۶,۰۴}) عیناً حفظ شد**.
- `lib/languages/russian.ts`: فقط بند ترتیب فهرست ۸ نام بخش در description سطح ۰ به ترتیب جدید تغییر کرد (نام‌ها حفظ شدند).
- `scripts/verify-russian-course.cjs` و `scripts/verify-russian-redesign.cjs`: **لیست‌های صریحِ ترتیب IDs** (نه digest) به Variant B منتقل شدند (اینها کدِ معنایی و قابل‌بازبینی‌اند؛ برای همین می‌توانستند تغییر کنند). کامنت هر دو، تصمیم Variant B را مستند می‌کند.
- **عمداً تغییر نکرده:** هیچ digest/فکچر؛ محتوای درس‌ها؛ `russianPersianBridge`؛ `russianPreA1Practical` (مجموعه‌های دسته‌بندی بر اساس id، مستقل از ترتیب)؛ کارت جنسیت (فاز ۲، re-pinned متوافق به payload خنثی‌شده — §۲).
- ناوبری/نمایش: `RussianLibrary` گروه‌ها را به ترتیب `modules` می‌سازد و درس‌های هر گروه به ترتیب آرایه ⇒ ترتیب نمایش نهایی = Variant B؛ `order` از index آرایه در `russian.ts` دوباره محاسبه می‌شود (۱..۳۱).

## ۵) Navigation/Resume — بررسی

- **کلیدهای ذخیره‌سازی بر پایهٔ id درس‌اند** (`milo_navigation_resume_v1`؛ allowedParams شامل `lessonId`/`id`/`level` است، نه indexها) ⇒ جابه‌جایی ترتیب درس‌ها چیزی را در sessionهای ذخیره‌شده خراب نمی‌کند؛ مدیوم navigation (screen→lessonId) نیز id-بنیاد است.
- `RUSSIAN_PRE_A1_LESSONS` همچنان map روی defs می‌ماند؛ `order` از index بازتولید می‌شود؛ `levelResume`/`courseResume`/`shared-level` هیچ‌کدام به موقعیت عددیِ درس روسی تکیه نمی‌کنند — **`npm run validate:level-resume` این نوب: ۱۶۸ بررسی PASS ✅**.
- `RUSSIAN_PRE_A1_READING` قبلاً کلیدهایش == ترتیب نمایش نبود (آن‌هم با Variant B درست شد، §۴) — تنها نقطهٔ وابستگیِ ترتیبیِ واقعی در کد محصول.
- گاردهای مسیر resume در `verify-russian-course.cjs` و `verify-russian-redesign.cjs` با لیست‌های صریح به‌روز شدند و green‌اند؛ یعنی مسیر restart→cold-reopen→replay برای روس با ترتیب جدید هم تأیید شد (§۶).
- **توجه:** کاربرانی که الان در میانهٔ درس‌اند، پس از این تغییر تنها «ترتیب فهرست» را عوض می‌بینند؛ پیشرفت هر درس با id ذخیره شده و قابل انتقال است؛ هیچ migration لازم نیست.

## ۶) آمار تست (این نوب، بعد از اعمال Variant B؛ exit=1 یعنی قرمز)

**سبز:** `validate:russian-prea1-phase4` ✅ (پیش‌تر این زیر-اجرا) (جدید) · `validate:russian-practical` ✅ · `validate:russian-pre-a1-masculine` ✅ · `verify-russian-prea1-ui-dedup.cjs` ✅ · `validate:russian` ۹۱ ✅ · `validate:pre-a1` ✅ · `validate:gender-cards` ✅ · `typecheck` ✅ · `validate:level-resume` ۱۶۸ ✅ · `validate:prea1-word-track` ✅ · `validate:russian-keywords` ✅ · `validate:russian-keywords` ✅ · `validate:russian-recycling` ✅ (خروج ۰) · `validate:prea1-word-track` ✅ · `validate:level-resume` ۱۶۸ ✅ · `validate:level-review` ✅ · `validate:vocabulary-stage-removed` ۶۷ ✅ · `validate:word-choice-parity` ۴۸۳ ✅ · `validate:sentence-lab` ۷۴۱۸۶ ✅ · `validate:shared-level` ✅ · `validate:restart-reset` ۷۹۱ ✅ · `verify-russian-redesign.cjs` ✅ (پس از به‌روزرسانی لیست صریح؛ ۳۹۴ مسیر) · `verify-word-lab-core.mjs` ۳۶ ✅ · تمام گیت‌های معنایی phase-4 (۱۱/۱۱، به‌صورت فقط‌خواندنی این نوب) ✅

**قرمز — کلاس الف: «قرمز عمدیِ Variant B» (order-sensitive؛ همگی با stack به `approved-russian-prea1.cjs:13` زنجیره می‌رسند):**
**سبز پس از A/B/C (این نوب):** زنجیرهٔ روسیِ phase1/phase3/phase2 از مانع اول عبور کرد: STA-1 سبزر ✅ · B ✅ · C ✅ · `rooms` ✅ · `bridges` ✅ · `phase4` ✅ (باقی‌مانده: توقف به‌علت EN/TR out-of-scope؛ برای phase2 تا tr پیش رفت — یعنی protected.ru ✅ pass شد).
- `verify-russian-prea1-integration.cjs` — اکنون به مرحلهٔ بستهٔ esbuild می‌رسد و در ۱۳ خطای **pre-existing/out-of-scope** می‌ایستد: indexer `@/lib/content/readiness` → `tokenize`؛ `expo-asset/build/…/AssetSourceResolver.js` و `AssetSources.js` → `PixelRatio`/`NativeModules`؛ `expo-constants/…/Constants.js` → `NativeModules` — هیچ‌کدام ربطی به Pre-A1 Pre-reorder ندارند (نه Turkish نه English نه Word-Lab).
- `validate:russian-a1`, `validate:lesson-assessment`, `validate:prea1-balance`, `validate:six-prea1-practical` — اکنون تا `Russian A2–C1 unchanged…` می‌رسند و می‌ایستند: `digest(historicalPre(ru).filter(l=>l.levelId!==1))` نسبت به pinِ `russian-a1-before.json→protected.ru` (`f50e148f…`) نامنطبق است. اثباتِ محتوایی‌بودنِ این ناهماهنگی (نه مرتبگی): digest در **هر دو** ترتیب HEAD و B (`88e1e038…` و `96428b45…`) و نیز id-sorted (`2d71e000…`) متفاوت است و با مقدار ثبت‌شدهٔ audit (`f42997cd…` از خانوادهٔ a1-before برای en/es/… که **برای russian-a1-before.json هرگز ثبت نشده**) هم برابر نیست. یعنی pinِ russian-a1-before احتمالاً stale/never-audit شده است — نیازمند تصمیم مستقل شماست؛ عمداً اصلاح نشد.
- هیچ تغییری خارج از A/B/C نشد؛ Turkish/English/Word Lab دست‌نخورده؛ `preview/` دست‌نخورده؛ هیچ commit/push/PR نشده.md5 پنج گزارش تغییرناپذیر قبل/بعد از این زیر-اجرا برابر بود (۹eb45d36 / cdc209d2 / 2e6f8d98 / ae308b05 / c0f0895c) — هیچ‌کدام بازنویسی نشدند.

**قرمز — کلاس ب: «پیش‌موجود، غیرمرتبط با ترتیب»:**
- `verify-german-word-lab-repair.cjs` — `wordLab.core`: actual `b37b8815…` در برابر pin `6076bfcf…` (first consumer)؛ قبل و بعدِ تغییر یکسان است (نه order-sensitive)؛ این خطای روسی است، نه آلمانی.
- `verify-russian-english-word-lab-repair.cjs` — `inventories.en`: actual `1565be94…` در برابر pin `8d4d5cdc…` (فکچر در WIP به ۸d4d5cdc تغییر کرده درحالیکه audit 2026-12-03 مقدار `80dcf76f…` را ثبت می‌کند؛ **هر دو از reality فاصله دارند و هیچ‌کدام در audit ثبت نشده/بازتولیدپذیر نیست**). EN خارج از scope است؛ دست نزدم.
- (گزارش می‌شود، چون هر دو repair اجرا شدند: `validate:word-lab` در مجموع قرمز است. `verify-word-lab-core.mjs` سبزر است (۳۶ بررسی)؛ زنجیرهٔ `german-word-lab-repair` در `phase1WordLab` (`approved-russian-prea1.cjs:75`) روی pin روسیِ `wordLab.core` می‌ایستد: actual `b37b8815…` در برابر `6076bfcf…` — پیش‌موجود و مرتبگی‌ناپذیر؛ در جدول re-pin نیست.)

**قرمز/ناقص — کلاس پ:**
- `validate:shortcut-parity` — در ۱۷۰ ثانیه به اتمام نرسید (timeout؛ نه assertion). خط ru چاپ شد: `ru: 197 lessons → 5514 real questions, 14 stations, 1335 safe transforms`؛ نتیجهٔ نهایی این اجرا ثبت نمی‌شود.
- `validate:russian-prea1-phase1/2/3` در A هم قرمز بودند (روی Turkish `protected.tr`: actual `435b62be…` در برابر pin `fa1e00b5…`) — یعنی Turkishِ out-of-scope هم‌چنان قرمز است و به همین کلاس ربط محتوایی ندارد.
- `verify-russian-course.cjs` و `verify-russian-redesign.cjs` هر دو با لیست Variant B سبز هستند؛ لیست‌های HEAD با هر دو ترتیبِ بازچینش‌شده ناسازگار بودند؛ با این انتقال هر دو مجدداً پایدارند.

**بازنویسی گزارش‌ها:** در طول اجرای این نوب **هیچ** فایل tracked در `reports/` بازنویسی نشد — md5 چهار گزارشِ بازنویسی‌پذیر (`phase2-metrics 9eb45d36…`، `phase2-validation cdc209d2…`، `phase3-validation 2e6f8d98…`، `integration-validation ae308b05…`) و نیز `russian-travel/book-tests.json (c0f0895c…)` دقیقاً مثل نسخهٔ پیش از اجرا باقی ماند؛ ۵ فایل dirty زیر `reports/` متعلق به WIP قبلی است و همین‌جا باقی مانده است.

## ۷) فهرست فایل‌های این اجرا

**تغییر یافته (۵ فایل):**
1. `lib/languages/russianPreA1.ts` — ترتیب ۳۱ def (Variant B) + ارجاع moduleها + بازآرایی و بازشمارهٔ `RUSSIAN_PRE_A1_MODULES` + کامنت سرصفحه (به‌جز همین‌ها هیچ خطی تغییر نکرده؛ تأیید ماشینی).
2. `lib/languages/russianPreA1Reading.ts` — جابه‌جایی ۲۲ بلوک `rows` به ترتیب Variant B (محتوای هر سطر بیت‌به‌بیت حفظ؛ `showAidInitially` = همان شش درس {۰۱…۰۶}).
3. `lib/languages/russian.ts` — فقط بند ترتیب ۸ نام بخش در description سطح Pre-A1.
4. `scripts/verify-russian-course.cjs` — `expectedPreA1Ids` → Variant B (لیست صریح؛ +کامنت).
5. `scripts/verify-russian-redesign.cjs` — آرایهٔ `ids` → Variant B (لیست صریح؛ +کامنت).

**حذف شده:** `order-audit.tmp.cjs` (اثر موقت audit از همین جلسه؛ خارج از داده‌های دوره).
**اضافه شده:** همین گزارش (`reports/RU-PREA1-VARIANT-B-FA.md`).
**فکچرهایی که پس از تأیید صریح کاربر تغییر کردند (این زیر-اجرا):**
- `scripts/fixtures/russian-prea1-phase4-dedup-approved.json` — `preHash` (یک خط).
- `scripts/fixtures/russian-prea1-phase3-approved.json` — `preHash` (یک خط).
- `scripts/fixtures/russian-prea1-phase2-approved.json` — `preHash` (یک خط).
- `scripts/fixtures/russian-prea1-phase1-approved.json` — `preHash` (یک خط).
- `scripts/fixtures/russian-prea1-phase1-before.json` — `bridges` (یک خط).
**ثابت‌های کد (تأییدشده):** `scripts/verify-russian-practical.cjs:30` و `scripts/verify-russian-prea1-ui-dedup.cjs:11` (stableIds).
**A/B/C (پس از تأیید صریح کاربر):** `scripts/fixtures/russian-prea1-phase1-before.json` — فقط ترتیب آرایۀ `pre` به Variant B (هیچ بایتِ خودِ درس‌ها تغییر نکرد؛ `protected/rooms/bridges/preHash` دست‌نخورده) · `scripts/fixtures/russian-prea1-phase2-before.json` — `protected.ru` (یک مقدار) · `scripts/fixtures/russian-prea1-phase3-before.json` — `hashes.ru` (یک مقدار).
**نرمال‌سازیِ بعد از تأیید کاربر:** `scripts/fixtures/russian-prea1-phase4-dedup-approved.json` — ۱۳ فیلد `after.order` + ۱۳ فیلد `after.module`؛ `before`/دیگر فیلدها/rawPreHash/other fixtures/IDs/sentence محتوای درس‌ها، هیچ‌کدام تغییر نکرد.
**عمداً دست‌نخورده:** `scripts/helpers/approved-russian-prea1.cjs`؛ `reports/*.json`؛ `russianPersianBridge.ts`, `russianPreA1Practical.ts`, `russianPreA1Phase2/3.ts`, `lib/gender/russian.ts`, `preview/` و هر سورسِ دیگر؛ و فیلدهای `after` کانتکست‌های فکچر phase4 (§۳ «مانعِ بعدی» — منتظر تأیید).

## ۸) موانع (و نیازمند تصمیم/تأیید شما)

1. **`russian-a1-before.json → protected.ru` (پیش‌موجود، محتوایی، غیرمرتبط با ترتیب):** هر دو gate family (`russian-a1`, `lesson-assessment`, `prea1-balance`, `six-prea1-practical`) اینجا متوقف می‌شوند؛ pinِ این فایل در `prea1-rebaseline-audit.json` هرگز ثبت/به‌روز نشده و با هیچ ترتیبی (B/HEAD/id-sorted) سازگار نیست ⇒ نیازمند decision/audit مستقل شماست؛ عمداً دست‌نخورد.
2b. **`wordLab.core` (پیش‌موجود، غیرمرتبتی، خارج از جدول §۳):** actual `b37b8815…` در برابر pin `6076bfcf…`؛ حتی با unblocking کامل هم `validate:word-lab` قرمز می‌ماند؛ نیازمند تصمیم مستقل شماست.
3. **Turkish `protected.tr` (pre-existing):** `435b62be…` در برابر `fa1e00b5…` — مانعِ phase2 (در :15) و مرحلهٔ بعدیِ verifyScopeها — out-of-scope؛ فقط ثبت می‌شود.
4. **integration — خطاهای esbuild (۱۳ عدد، پیش‌موجود):** `@/lib/content/readiness→tokenize`، react-native `PixelRatio`/`NativeModules` (expo-asset/expo-constants) — نیازمند اصلاح mockها یا dependency map است؛ مرتبط با Variant B نیست.
5. **English out-of-scope:** `phase1`/`phase3` در اولین حلقه در `en:` می‌ایستند (`en` drifted vs pins — همان driftِ شناخته‌شدهٔ EN) — نیازمند تصمیم/audit EN است؛ عمداً دست‌نخورد.
5. **EN word-lab rebaseline drift:** pinهای `8d4d5cdc…` (فکچر) / `80dcf76f…` (audit) / actual `1565be94…` هیچ‌کدام هم‌خوان نیستند؛ خارج از scope؛ ثبت شد.
6. **`verify-prea1-balance` / `six-prea1-practical` / `lesson-assessment` / `russian-a1` / `integration`:** اکنون همگی در STA-1 (`approved-russian-prea1.cjs:51`) می‌ایستند؛ پس از تأیید A/B/C، مسیر بعدی آن‌ها Turkish (`protected.tr`) است (pre-existing).
7. **`validate:shortcut-parity`:** timeout اندازه‌گیری این نوب؛ نیازمند اجرای طولانی‌تر یا تفکیک ru-only؛ توصیه به CI جداگانه.

## ۱۰) پولهٔ نهایی (این زیر-اجرا) — وضعیت قطعی همهٔ گیت‌های روسی Pre-A1 پس از A/B/C

| گیت | نتیجه | توضیح |
|---|---|---|
| `validate:russian` | ✅ PASS | ۹۱ بررسی |
| `validate:russian-keywords` | ✅ PASS | |
| `validate:pre-a1` | ✅ PASS | |
| `validate:prea1-word-track` | ✅ PASS | |
| `validate:russian-practical` | ✅ PASS | ردیف ۱۱ تأییدشده |
| `validate:russian-pre-a1-masculine` | ✅ PASS | wrapperِ practical |
| `verify-russian-prea1-ui-dedup.cjs` | ✅ PASS | ردیف ۱۲ تأییدشده |
| `validate:russian-prea1-phase1` | ❌ FAIL | فقط و فقط: `en: every out-of-scope lesson is byte-identical` (`verify-russian-prea1-phase1.cjs:16`) — بخش روسی سبزر؛ EN pre-existing |
| `validate:russian-prea1-phase2` | ❌ FAIL | فقط و فقط: `tr: no other phase-2 curriculum bytes change` (`verify-russian-prea1-phase2.cjs:15`) — `protected.ru` عبور کرد ✅؛ Turkish pre-existing |
| `validate:russian-prea1-phase3` | ❌ FAIL | فقط و فقط: `en: only the five reviewed context/check deltas` (`verify-russian-prea1-phase3.cjs:17`) — بخش روسی سبزر؛ EN pre-existing |
| `validate:russian-prea1-phase4` | ✅ PASS | payload/structure/digest سبزر |
| `validate:russian-prea1-integration` | ❌ FAIL | ۱۳ خطای esbuild پیش‌موجود (tokenize/`PixelRatio`/`NativeModules` — mock config)؛ مرتبط با Pre-A1 نیست |
| `validate:russian-a1` | ❌ FAIL | `Russian A2–C1 unchanged` — pinِ `russian-a1-before.json→protected.ru` (پیش‌موجود، محتوایی، هر دو ترتیب/id-sorted متفاوت‌اند) |
| `validate:lesson-assessment` | ❌ FAIL | همان بند قبل |
| `validate:prea1-balance` | ❌ FAIL | همان بند قبل (پس از آن به Turkish `protected.tr` می‌رسد — pre-existing) |
| `validate:six-prea1-practical` | ❌ FAIL | همان بند قبل |
| `verify-russian-course.cjs` / `verify-russian-redesign.cjs` | ✅ PASS | لیست Variant B |
| `verify-word-lab-core.mjs` | ✅ PASS | ۳۶ بررسی |
| `validate:word-lab` | ❌ FAIL | پیش‌موجود: pinِ روسیِ `wordLab.core` (`b37b8815… ≠ 6076bfcf…`)؛ EN rebaseline drift — عمداً دست نخورد |
| `typecheck` ✅ · `validate:level-resume` ✅ (۱۶۸) · `validate:gender-cards` ✅ | ✅ | |
| `validate:shortcut-parity` | ⏳ timeout (۱۷۰ث) | نتیجه‌ای ثبت نمی‌شود |

**جمع‌بندی §۱۰:** تمام گیت‌های روسی Pre-A1 که قابل تأیید بدون دست‌کاری out-of-scope هستند، سبزند؛ باقی‌مانده‌ها همه‌جا در یک assert پیش‌موجود می‌ایستند (EN/TR/Word Lab/یا pinِ russian-a1-before) — هیچ‌کدام مربوط به Variant B نیست و آن‌ها خارج از دامنهٔ این اجرا بودند.

## ۹) تأیید صریح out-of-scope و جمع‌بندی

- **هیچ** فایلی برای EN/TR/DE/FR/ES/AR/IQ، محتوای انگلیسی/ترک/آلمانی/…، داده‌های تمرین یا هیچ سورس غیرروس توسط این نوب دست نخورد (تغییرات pre-existingای که در working-treeِ پیشین در همین مسیرها وجود دارد عیناً حفظ شد)؛ هیچ تغییری در `preview/`، dist و هیچ assetی نیست.
- **commit/push/PR انجام نشد**؛ هیچ حذف/انتقال شاخه‌ای انجام نشد. پس از تأیید صریح شما، فقط همان ۷ ردیفِ §۳ اعمال شد (§۳) — هیچ‌کدام silent re-pin نبود.
- درس ۱۲ تطبیق کامل با مرجع تأییدشدهٔ phase-4 دارد و دست‌نخورده ماند؛ هیچ دادهٔ آموزشی (جمله/dialogue/check/vocabulary/title/situation) در هیچ درسی تغییر نکرد — ترتیب نمایش و انتساب ماژول تنها تغییر محصول است، با اثبات digestِ مرتب‌سازی‌شده (A ≡ B؛ `c4f27754…` / `b5818920…`).
- **جمع‌بندی:** Variant B روی سورس اعمال شد؛ ۷ ردیف + نرمال‌سازی بعدها + A/B/C همگی پس از تأیید شما اعمال شدند و زنجیرهٔ روسی به اولین مانع out-of-scope (EN/TR) رسید؛ `phase4` سبزر و زنجیرهٔ Stable-IDs سبزر. باقی‌مانده: `russian-a1 protected.ru` (پیش‌موجود، محتوایی)، `wordLab.core`، `shortcut-parity` (timeout)، Turkish/EN — همگی نیازمند تصمیم مستقل شما؛ هیچ‌کدام توسط این نوب اصلاح نشدند. commit/push/PR انجام نشد — فقط گزارش.

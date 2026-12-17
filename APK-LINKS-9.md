# APK links — Build #9 (build #9 = freeze fix — Q&A catalogues ship prebuilt)

**Superseded — see `APK-LINKS-10.md` (build #10 = versionCode 253, «واژگان در عمل» added).**
**Superseded — see `APK-LINKS-10.md`.**

- Release: https://github.com/milanorezaee2/Applang/releases/tag/milo-requested-12
- versionCode **252** · version name `1.0.252` (use in Admin App → به‌روزرسانی اپ‌ها)
- Trigger: `workflow_dispatch` (learner_login=true, publish_release=true) on `arena/f544a973-applang` → run **50135223687** (all 10 jobs green, ~21 min; runner `ubuntu-24.04`).
- Signer: `fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c` — identical to 251/250/249/248/247 → **in-place upgrade works, no uninstall** (API-30 emulator checked by `verify-upgrades`).
- Fix inside: the Q&A catalogues are generated at build time (`lib/lessonQaData/*.ts`, 1380 lessons / 7343 items) and load in 5–16 ms; the startup warmup from 251 (which froze the whole app) is removed.

| File | URL | Size | SHA-256 |
|---|---|---|---|
| `AdminApp.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-12/AdminApp.apk | 22,020,820 | `902cc15d590c159be582eef4d6097508eda2ca82fb2361d5c7bda1202c3caad8` |
| `AdminApp-web.zip` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-12/AdminApp-web.zip | 3,111,375 | `caa52898223fdd9155ed1959a3eddc7365c64bb5c76e9dd154f9da16de073929` |
| `login.MiloLang.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-12/login.MiloLang.apk | 30,334,194 | `b0cd7e9fee9ec82a5b312bbc1af677a6621c0fd197b0e04be1a47b2a4678c6b0` |
| `login.MiloLang.3.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-12/login.MiloLang.3.apk | 44,834,572 | `a76937c7e4776bd58759f0411c15a79f0cf24c440f54c714044588dd74623d51` |
| `MiloLang.3.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-12/MiloLang.3.apk | 44,834,576 | `f2d341c80a6abe3b8ddfd75ad55150eee92659c9c91506c6d18b011566725788` |
| `MiloLang.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-12/MiloLang.apk | 30,334,182 | `182e82b193381d01e36693f02118e0194ba09842a71ffc033601afb74b8b91ca` |
| `english.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-12/english.apk | 24,093,506 | `aaf2fe1ba1ca3f8ec9b74178a06f84c770ba9591417b804adc49669863e7105c` |

All seven downloads verified reachable (HTTP 302 → storage). Digests are also kept per-file in the `*.sha256` sidecar assets of the release.
